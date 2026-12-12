@echo off
setlocal
where py >nul 2>&1
if not errorlevel 1 (
  py -3 "%~dp0..\..\runtime\bim.py" %*
  exit /b
)
where python >nul 2>&1
if errorlevel 1 (
  echo Python 3.10 or newer is required. Install it from python.org.
  exit /b 1
)
python "%~dp0..\..\runtime\bim.py" %*
exit /b
