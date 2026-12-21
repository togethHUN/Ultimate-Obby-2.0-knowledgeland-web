@echo off
chcp 65001 >nul
setlocal

set "TARGET=%~1"
if "%TARGET%"=="" set "TARGET=%~dp0."

dir /s /b "%TARGET%" | findstr /v /i /c:"\node_modules\\" /c:"\Ultimate_Obby_levels_screenshots\\" /c:"\.git\\"