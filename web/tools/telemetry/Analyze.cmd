@echo off
setlocal
chcp 65001 >nul
set PYTHONUTF8=1
set "CSV=%~1"
if not defined CSV set "CSV=%~dp0acfl13.csv"
if exist "%~dp0..\..\work\telemetry-env\Scripts\python.exe" (
  "%~dp0..\..\work\telemetry-env\Scripts\python.exe" "%~dp0analyze.py" "%CSV%"
) else (
  python "%~dp0analyze.py" "%CSV%"
)
if errorlevel 1 (echo Please check Python and requirements.txt) else (echo Report saved next to the CSV.)
pause
