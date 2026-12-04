@echo off
title PLAYERS Website
echo Installing project dependencies (first run may take a few minutes)...
call npm install
if errorlevel 1 (
  echo Dependency installation failed. Check your internet connection and Node.js/npm installation.
  pause
  exit /b 1
)
echo Starting PLAYERS website...
call npm run dev
pause
