@echo off
title ANIME CHASSIS LAB
cd /d "%~dp0"
echo Starting ANIME CHASSIS LAB (Offline Mode)...
echo Keep this window open while drawing. Close it to stop the app.
echo.
node "%~dp0server.mjs"
pause
