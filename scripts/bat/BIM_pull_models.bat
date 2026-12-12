@echo off
setlocal EnableExtensions
title BIM v2 - Model selection
where ollama >nul 2>&1 || exit /b 1
ollama list || exit /b 1
if /I "%~1"=="--all" goto :all
if "%~1"=="" (
    call :pull llama3.1:8b
    exit /b
)
:next
if "%~1"=="" exit /b 0
call :pull "%~1" || exit /b 1
shift
goto :next
:all
echo Large models can exceed available RAM, VRAM and disk space.
choice /C SN /N /M "Download all four original models? [S/N] "
if errorlevel 2 exit /b 1
for %%M in (llama3.1:8b llama3.1:70b codellama:34b qwen2.5-coder:32b) do (
    call :pull %%M || exit /b 1
)
exit /b 0
:pull
for /L %%I in (1,1,3) do (
    ollama pull "%~1"
    if not errorlevel 1 exit /b 0
    timeout /t 5 /nobreak >nul
)
exit /b 1
