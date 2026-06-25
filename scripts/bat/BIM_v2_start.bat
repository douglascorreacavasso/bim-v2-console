@echo off
REM ============================================================
REM  BIM v2  ::  Start everything (Podman + Ollama + Open WebUI)
REM  - Validates each dependency before using it
REM  - Waits for Ollama to be ready before launching Open WebUI
REM ============================================================

setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title BIM v2 - Console
cd /d %~dp0

color 0B
echo.
echo  ============================================================
echo   BIM v2  ::  bringing the JARVIS up ...
echo  ============================================================
echo.

set ERR=0

REM ---------- Locate executables ----------
echo [1/6] Locating dependencies...
where podman >nul 2>&1
if errorlevel 1 (
    echo [X] podman NOT FOUND. Run BIM_v2_install.bat first.
    set ERR=1
    goto :err
)
echo       podman OK

where ollama >nul 2>&1
if errorlevel 1 (
    echo [X] ollama NOT FOUND. Run BIM_v2_install.bat first.
    set ERR=1
    goto :err
)
echo       ollama OK

REM ---------- Start Podman machine ----------
echo.
echo [2/6] Starting Podman machine...
podman machine list 2>nul | findstr /C:"Currently running" >nul
if errorlevel 1 (
    podman machine start bim-vm
    if errorlevel 1 (
        echo [X] Failed to start Podman machine.
        set ERR=1
        goto :err
    )
) else (
    echo       Podman machine already running.
)

REM ---------- Start Ollama ----------
echo.
echo [3/6] Starting Ollama server...
tasklist /FI "IMAGENAME eq ollama.exe" 2>nul | findstr /I "ollama.exe" >nul
if errorlevel 1 (
    echo       launching ollama in background...
    if not exist "%USERPROFILE%\.ollama" mkdir "%USERPROFILE%\.ollama"
    start "ollama" /min cmd /c "set OLLAMA_HOST=127.0.0.1:11434 && ollama serve"
) else (
    echo       Ollama already running.
)

REM ---------- Wait for Ollama to answer on :11434 ----------
echo.
echo [4/6] Waiting for Ollama (http://127.0.0.1:11434)...
set TRIES=0
:wait_ollama
set /a TRIES+=1
if !TRIES! GTR 60 (
    echo [X] Ollama did not respond after 60s.
    echo     Try: ollama serve  (in a separate terminal)
    set ERR=1
    goto :err
)
powershell -NoProfile -Command ^
    "try { (Invoke-WebRequest -Uri 'http://127.0.0.1:11434/' -UseBasicParsing -TimeoutSec 2).StatusCode } catch { 0 }" >temp_ollama.txt 2>nul
set /p HEALTH=<temp_ollama.txt
del temp_ollama.txt 2>nul
if not "%HEALTH%"=="200" (
    if !TRIES! EQU 1 echo       waiting...
    timeout /t 1 >nul
    goto :wait_ollama
)
echo       Ollama is up.

REM ---------- Pull required models ----------
echo.
echo [5/6] Pulling required models (this can take a while)...
call "%~dp0BIM_pull_models.bat"
if errorlevel 1 (
    echo [X] Model pull failed.
    set ERR=1
    goto :err
)

REM ---------- Start Open WebUI ----------
echo.
echo [6/6] Starting Open WebUI in Podman...
podman container exists open-webui >nul 2>&1
if not errorlevel 1 (
    echo       open-webui container exists. Removing old instance...
    podman rm -f open-webui >nul 2>&1
)

podman run -d --rm --name open-webui ^
    --network=host ^
    -e OLLAMA_BASE_URL=http://127.0.0.1:11434 ^
    -v open-webui-data:/app/backend/data ^
    --restart unless-stopped ^
    ghcr.io/open-webui/open-webui:main
if errorlevel 1 (
    echo [!] GPU passthrough failed. Retrying CPU-only...
    podman run -d --rm --name open-webui ^
        --network=host ^
        -e OLLAMA_BASE_URL=http://127.0.0.1:11434 ^
        -v open-webui-data:/app/backend/data ^
        --restart unless-stopped ^
        ghcr.io/open-webui/open-webui:main
    if errorlevel 1 (
        echo [X] Failed to start Open WebUI container.
        set ERR=1
        goto :err
    )
)

REM ---------- Wait for Open WebUI to answer on :3000 ----------
echo.
echo       waiting for Open WebUI on http://localhost:3000 ...
set TRIES=0
:wait_webui
set /a TRIES+=1
if !TRIES! GTR 60 (
    echo [!] Open WebUI did not respond after 60s. Check with: podman logs open-webui
    goto :open_browser
)
powershell -NoProfile -Command ^
    "try { (Invoke-WebRequest -Uri 'http://localhost:3000/' -UseBasicParsing -TimeoutSec 2).StatusCode } catch { 0 }" >temp_webui.txt 2>nul
set /p WHEALTH=<temp_webui.txt
del temp_webui.txt 2>nul
if not "%WHEALTH%"=="200" (
    timeout /t 1 >nul
    goto :wait_webui
)

:open_browser
echo.
echo  ============================================================
echo   BIM v2 is online.
echo   Open WebUI: http://localhost:3000
echo   Ollama:    http://127.0.0.1:11434
echo  ============================================================
echo.
start "" "http://localhost:3000"
echo   This window will close in 15s. Use BIM_v2_stop.bat to shut down.
timeout /t 15 >nul
exit /b 0

:err
echo.
echo  ============================================================
echo   [X] BIM v2 failed to start. Code: !ERR!
echo  ============================================================
echo   Common fixes:
echo     1. Run BIM_v2_install.bat as Administrator first.
echo     2. Check Windows Firewall isn't blocking port 11434 or 3000.
echo     3. If Podman keeps failing, open Podman Desktop once and accept
echo        the WSL2 / Hyper-V prompt, then re-run this script.
echo.
pause
exit /b !ERR!