@echo off
setlocal
title BIM v2 - Stop WebUI
where podman >nul 2>&1 || exit /b 1
podman --connection bim-vm container exists open-webui
if errorlevel 2 exit /b 1
if errorlevel 1 (
    echo Open WebUI container not found.
    exit /b 0
)
podman --connection bim-vm stop open-webui
if errorlevel 1 exit /b 1
echo Open WebUI stopped. Ollama and the VM were preserved to avoid interrupting other projects.
exit /b 0
