@echo off
REM ============================================================
REM  BIM v2  ::  Agent launcher — Video Studio (llama3.1:70b)
REM  Validates Ollama, ComfyUI and Open WebUI before opening.
REM  Windows 10+ compatible.
REM ============================================================

setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title BIM v2 - Agent: Video Studio
cd /d %~dp0

color 0B
echo.
echo  ============================================================
echo   BIM v2  ::  Video Studio agent
echo  ============================================================
echo.

call :check_ollama
if errorlevel 1 goto :err

call :check_webui
if errorlevel 1 goto :err

REM Check ComfyUI
echo [i] Checking ComfyUI on http://localhost:8188...
powershell -NoProfile -Command "try { (Invoke-WebRequest -Uri 'http://localhost:8188/' -UseBasicParsing -TimeoutSec 3).StatusCode } catch { 0 }" >temp_comfy.txt 2>nul
set /p CHEALTH=<temp_comfy.txt
del temp_comfy.txt 2>nul
if not "%CHEALTH%"=="200" (
    echo [!] ComfyUI is NOT running on http://localhost:8188
    echo     Video Studio works best WITH ComfyUI for video generation.
    echo     Open it now anyway (chat-only)?
    echo.
    choice /C YN /M "Continue without ComfyUI"
    if errorlevel 2 exit /b 1
) else (
    echo [OK] ComfyUI is running.
)

echo [i] Opening Video Studio in Open WebUI...
start "" "http://localhost:3000"
echo [OK] Video Studio agent ready.
timeout /t 3 >nul
exit /b 0

:err
echo [X] Video Studio could not start.
echo     Run BIM_v2_install.bat, then BIM_v2_start.bat first.
pause
exit /b 1

:check_ollama
powershell -NoProfile -Command "try { (Invoke-WebRequest -Uri 'http://127.0.0.1:11434/' -UseBasicParsing -TimeoutSec 3).StatusCode } catch { 0 }" >temp_ollama.txt 2>nul
set /p HEALTH=<temp_ollama.txt
del temp_ollama.txt 2>nul
if not "%HEALTH%"=="200" (
    echo [X] Ollama is not running.
    exit /b 1
)
echo [OK] Ollama is running.
exit /b 0

:check_webui
powershell -NoProfile -Command "try { (Invoke-WebRequest -Uri 'http://localhost:3000/' -UseBasicParsing -TimeoutSec 3).StatusCode } catch { 0 }" >temp_webui.txt 2>nul
set /p WHEALTH=<temp_webui.txt
del temp_webui.txt 2>nul
if not "%WHEALTH%"=="200" (
    echo [X] Open WebUI is not running.
    exit /b 1
)
echo [OK] Open WebUI is running.
exit /b 0