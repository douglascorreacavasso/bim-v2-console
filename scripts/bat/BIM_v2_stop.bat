@echo off
REM ============================================================
REM  BIM v2  ::  Stop everything cleanly
REM ============================================================

setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title BIM v2 - Shutdown
cd /d %~dp0

color 0B
echo.
echo  ============================================================
echo   BIM v2  ::  shutting down ...
echo  ============================================================
echo.

set ERR=0

REM ----- Open WebUI -----
echo [1/4] Stopping Open WebUI...
where podman >nul 2>&1
if not errorlevel 1 (
    podman container exists open-webui >nul 2>&1
    if not errorlevel 1 (
        podman stop open-webui
        if errorlevel 1 set ERR=1
    ) else (
        echo       open-webui not running.
    )
) else (
    echo       podman not found, skipping.
)

REM ----- Ollama -----
echo.
echo [2/4] Stopping Ollama...
taskkill /IM ollama.exe /F >nul 2>&1
if errorlevel 1 (
    echo       Ollama was not running.
) else (
    echo       Ollama stopped.
)

REM ----- Podman machine -----
echo.
echo [3/4] Stopping Podman machine...
podman machine stop bim-vm 2>nul
if errorlevel 1 (
    echo       Podman machine was not running.
) else (
    echo       Podman machine stopped.
)

echo.
if "%ERR%"=="1" (
    echo [!] Some steps had errors. Check the messages above.
) else (
    echo  ============================================================
    echo   BIM v2 is offline. Safe to close.
    echo  ============================================================
)
echo.
timeout /t 3 >nul
exit /b %ERR%