@echo off
REM ============================================================
REM  BIM v2  ::  Install / Verify all prerequisites (Windows 10+)
REM  - Runs as Administrator (auto-elevates)
REM  - Checks PowerShell, Ollama, Podman, NVIDIA driver
REM  - Installs whatever is missing (winget preferred)
REM  - Calls BIM_v2_start.bat at the end
REM ============================================================

setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title BIM v2 - Installer

set BIM_HOME=%~dp0
if "%BIM_HOME:~-1%"=="\" set BIM_HOME=%BIM_HOME:~0,-1%

color 0B
echo.
echo  ============================================================
echo   BIM v2  ::  Install + Verify (Windows 10 / 11)
echo  ============================================================
echo.
echo  This script will check and install everything you need.
echo  It may download several GB of files and take a while.
echo.
echo  Press any key to continue, or close this window to cancel.
pause >nul

REM ---------- 0. Self-elevate to Administrator ----------
net session >nul 2>&1
if errorlevel 1 (
    echo [i] Requesting Administrator privileges...
    powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)
echo [OK] Running as Administrator.

REM ---------- 1. winget ----------
echo.
echo [1/6] Checking winget...
where winget >nul 2>&1
if errorlevel 1 (
    echo [!] winget not found. Installing App Installer from Microsoft Store...
    powershell -NoProfile -Command "Start-Process ms-windows-store://pdp/?ProductId=9NBLGGH4NNS1"
    echo [!] Please install App Installer and re-run this script.
    pause
    exit /b 1
)
echo [OK] winget found.

REM ---------- 2. Ollama ----------
echo.
echo [2/6] Checking Ollama...
where ollama >nul 2>&1
if errorlevel 1 (
    echo [i] Ollama not found. Installing via winget...
    winget install --id Ollama.Ollama -e --accept-source-agreements --accept-package-agreements
    if errorlevel 1 (
        echo [!] Ollama install failed. Trying direct download...
        powershell -NoProfile -Command ^
            "$p='%LOCALAPPDATA%\BIM\ollama-setup.exe'; ^
             (New-Object Net.WebClient).DownloadFile('https://ollama.com/download/OllamaSetup.exe',$p); ^
             Start-Process $p -ArgumentList '/SILENT' -Wait"
        if errorlevel 1 (
            echo [X] Ollama install failed. Please install manually from https://ollama.com.
            pause
            exit /b 1
        )
    )
    REM Refresh PATH for this session
    set "PATH=%LOCALAPPDATA%\Programs\Ollama;%PATH%"
)
where ollama >nul 2>&1
if errorlevel 1 (
    echo [X] Ollama still not in PATH after install. Try restarting your PC.
    pause
    exit /b 1
)
echo [OK] Ollama found.

REM ---------- 3. Podman ----------
echo.
echo [3/6] Checking Podman Desktop...
where podman >nul 2>&1
if errorlevel 1 (
    echo [i] Podman not found. Installing Podman Desktop via winget...
    winget install --id RedHat.Podman-Desktop -e --accept-source-agreements --accept-package-agreements
    if errorlevel 1 (
        echo [!] Podman Desktop install failed. Trying direct download...
        powershell -NoProfile -Command ^
            "$p='%LOCALAPPDATA%\BIM\podman-setup.exe'; ^
             (New-Object Net.WebClient).DownloadFile('https://github.com/containers/podman-desktop/releases/latest/download/podman-desktop-installer.exe',$p); ^
             Start-Process $p -ArgumentList '/S' -Wait"
        if errorlevel 1 (
            echo [X] Podman install failed. Please install manually from https://podman-desktop.io.
            pause
            exit /b 1
        )
    )
    REM Refresh PATH
    set "PATH=%LOCALAPPDATA%\Programs\Podman Desktop\;%PATH%"
)
where podman >nul 2>&1
if errorlevel 1 (
    echo [X] Podman still not in PATH. Try restarting your PC.
    pause
    exit /b 1
)
echo [OK] Podman found.

REM ---------- 4. NVIDIA driver + CDI ----------
echo.
echo [4/6] Checking NVIDIA driver and CDI...
set HAS_GPU=0
nvidia-smi >nul 2>&1
if errorlevel 1 (
    echo [!] nvidia-smi not found. NVIDIA driver missing or not installed.
    echo     Open GeForce Experience / NVIDIA App to install the latest driver.
    echo     If you do NOT have an NVIDIA GPU, BIM v2 will run on CPU only.
) else (
    echo [OK] NVIDIA driver found.
    set HAS_GPU=1
    nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader
)

REM ---------- 5. Initialize Podman machine (with CDI for NVIDIA) ----------
echo.
echo [5/6] Preparing Podman machine...
podman machine list 2>nul | findstr /C:"bim-vm" >nul
if errorlevel 1 (
    echo [i] Creating Podman machine 'bim-vm' (4 cpus, 8 GB ram)...
    if "%HAS_GPU%"=="1" (
        podman machine init --cpus 4 --memory 8192 --disk-size 50 --now bim-vm
    ) else (
        podman machine init --cpus 4 --memory 8192 --disk-size 50 --now bim-vm
    )
    if errorlevel 1 (
        echo [X] Failed to create Podman machine.
        pause
        exit /b 1
    )
) else (
    echo [OK] Podman machine 'bim-vm' already exists.
    podman machine start bim-vm
)

REM CDI for GPU passthrough
if "%HAS_GPU%"=="1" (
    echo [i] Generating NVIDIA CDI spec...
    podman run --rm --device nvidia.com/gpu=all --security-opt=label=disable ubuntu nvidia-smi >nul 2>&1
    if errorlevel 1 (
        echo [!] CDI generation failed. Open WebUI will run CPU-only.
    ) else (
        echo [OK] NVIDIA CDI ready.
    )
)

REM ---------- 6. Launch ----------
echo.
echo [6/6] All checks complete. Starting BIM v2...
echo.
cd /d "%BIM_HOME%"
call BIM_v2_start.bat
exit /b %errorlevel%