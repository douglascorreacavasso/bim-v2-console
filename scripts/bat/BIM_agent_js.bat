@echo off
REM ============================================================
REM  BIM v2  ::  Agent launcher — JS / TS Builder (qwen2.5-coder:32b)
REM  Validates Ollama and Open WebUI before opening browser.
REM  Windows 10+ compatible.
REM ============================================================

setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title BIM v2 - Agent: JS/TS Builder
cd /d %~dp0

color 0B
echo.
echo  ============================================================
echo   BIM v2  ::  JS / TS Builder agent
echo  ============================================================
echo.

call :check_ollama
if errorlevel 1 goto :err

call :check_webui
if errorlevel 1 goto :err

echo [i] Opening JS / TS Builder in Open WebUI...
start "" "http://localhost:3000"
echo [OK] JS / TS Builder agent ready.
timeout /t 3 >nul
exit /b 0

:err
echo [X] JS / TS Builder agent could not start.
echo     Run BIM_v2_install.bat, then BIM_v2_start.bat first.
pause
exit /b 1

:check_ollama
powershell -NoProfile -Command "try { (Invoke-WebRequest -Uri 'http://127.0.0.1:11434/' -UseBasicParsing -TimeoutSec 3).StatusCode } catch { 0 }" >temp_ollama.txt 2>nul
set /p HEALTH=<temp_ollama.txt
del temp_ollama.txt 2>nul
if not "%HEALTH%"=="200" (
    echo [X] Ollama is not running on http://127.0.0.1:11434
    exit /b 1
)
echo [OK] Ollama is running.
exit /b 0

:check_webui
powershell -NoProfile -Command "try { (Invoke-WebRequest -Uri 'http://localhost:3000/' -UseBasicParsing -TimeoutSec 3).StatusCode } catch { 0 }" >temp_webui.txt 2>nul
set /p WHEALTH=<temp_webui.txt
del temp_webui.txt 2>nul
if not "%WHEALTH%"=="200" (
    echo [X] Open WebUI is not running on http://localhost:3000
    exit /b 1
)
echo [OK] Open WebUI is running.
exit /b 0