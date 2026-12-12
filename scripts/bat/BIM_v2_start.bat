@echo off
setlocal EnableExtensions
title BIM v2 - Console
cd /d "%~dp0"
where podman >nul 2>&1 || goto :missing
where ollama >nul 2>&1 || goto :missing
podman machine inspect bim-vm >nul 2>&1 || goto :missing
podman machine inspect bim-vm --format "{{.State}}" | findstr /I /X "running" >nul
if errorlevel 1 (
    podman machine start bim-vm || goto :err
)
call :health_ollama
if errorlevel 1 (
    set "OLLAMA_HOST=127.0.0.1:11434"
    start "BIM Ollama" /min ollama serve
)
for /L %%I in (1,1,30) do (
    call :health_ollama
    if not errorlevel 1 goto :ollama_ready
    timeout /t 2 /nobreak >nul
)
echo [X] Ollama did not respond.
goto :err
:ollama_ready
echo [OK] Ollama responded. Existing models are preserved.
echo Download additional models separately with BIM_pull_models.bat.
podman --connection bim-vm container exists open-webui
if errorlevel 2 goto :err
if errorlevel 1 (
    podman --connection bim-vm run -d --name open-webui ^
      -p 127.0.0.1:3000:8080 ^
      -e OLLAMA_BASE_URL=http://host.containers.internal:11434 ^
      -v open-webui-data:/app/backend/data ^
      --restart unless-stopped ^
      ghcr.io/open-webui/open-webui:main || goto :err
) else (
    podman --connection bim-vm start open-webui || goto :err
)
for /L %%I in (1,1,45) do (
    call :health_webui
    if not errorlevel 1 goto :webui_ready
    timeout /t 2 /nobreak >nul
)
echo [X] Open WebUI did not respond on localhost:3000.
echo Existing containers were not removed. Inspect: podman --connection bim-vm logs open-webui
goto :err
:webui_ready
echo [OK] WebUI HTTP endpoint responded. Verify model connection in settings.
echo Ollama connectivity FROM the VM is not yet verified.
start "" "http://127.0.0.1:3000"
exit /b 0
:health_ollama
powershell -NoProfile -Command "try { $r=Invoke-WebRequest -Uri 'http://127.0.0.1:11434/api/tags' -UseBasicParsing -TimeoutSec 2; if($r.StatusCode -eq 200){exit 0} } catch {}; exit 1" >nul 2>&1
exit /b %errorlevel%
:health_webui
powershell -NoProfile -Command "try { $r=Invoke-WebRequest -Uri 'http://127.0.0.1:3000/health' -UseBasicParsing -TimeoutSec 2; if($r.StatusCode -eq 200){exit 0} } catch {}; exit 1" >nul 2>&1
exit /b %errorlevel%
:missing
echo [X] Missing dependency or bim-vm. Run install.bat from the complete package.
:err
echo [X] Startup failed. No existing container was deleted.
pause
exit /b 1
