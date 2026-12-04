@echo off
REM Double-click to build Unfollow Radar and open its copy page.
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org and run this again. & pause & exit /b 1)
call npm start
if errorlevel 1 pause
