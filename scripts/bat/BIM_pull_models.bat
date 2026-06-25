@echo off
REM ============================================================
REM  BIM v2  ::  Pull all required Ollama models
REM  - Validates Ollama is responding before each pull
REM  - Retries up to 3 times per model
REM ============================================================

setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title BIM v2 - Pull models

color 0B
echo.
echo  ============================================================
echo   BIM v2  ::  Pulling models
echo  ============================================================
echo.
echo  This downloads ~30 GB on first run. Be patient.
echo.

REM ----- Sanity check -----
where ollama >nul 2>&1
if errorlevel 1 (
    echo [X] Ollama not found in PATH. Run BIM_v2_install.bat first.
    exit /b 1
)

REM Wait for Ollama to respond
set TRIES=0
:wait
set /a TRIES+=1
if !TRIES! GTR 60 (
    echo [X] Ollama not responding on http://127.0.0.1:11434
    exit /b 1
)
powershell -NoProfile -Command "try { (Invoke-WebRequest -Uri 'http://127.0.0.1:11434/' -UseBasicParsing -TimeoutSec 2).StatusCode } catch { 0 }" >temp_ollama.txt 2>nul
set /p HEALTH=<temp_ollama.txt
del temp_ollama.txt 2>nul
if not "%HEALTH%"=="200" (
    if !TRIES! EQU 1 echo       waiting for Ollama...
    timeout /t 1 >nul
    goto :wait
)

REM ----- Pull with retry -----
set MODELS=llama3.1:8b llama3.1:70b codellama:34b qwen2.5-coder:32b
set OK=1
for %%M in (%MODELS%) do (
    echo.
    echo [i] Pulling %%M ...
    set ATTEMPT=0
    :retry_pull
    set /a ATTEMPT+=1
    ollama pull %%M
    if errorlevel 1 (
        if !ATTEMPT! LSS 3 (
            echo [!] Attempt !ATTEMPT! failed. Retrying in 5s...
            timeout /t 5 >nul
            goto :retry_pull
        )
        echo [X] Failed to pull %%M after 3 attempts.
        set OK=0
    ) else (
        echo [OK] %%M ready.
    )
)

echo.
if "%OK%"=="1" (
    echo  All models ready.
    exit /b 0
) else (
    echo [!] Some models failed. Re-run this script to retry.
    exit /b 1
)