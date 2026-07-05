@echo off
title AI English Teacher - Loading...
color 0A
echo.
echo  ================================================
echo    AI ENGLISH TEACHER PRO - STARTING...
echo  ================================================
echo.
echo  Please wait... (یہ 10-15 سیکنڈ لے گا)
echo.

:: Refresh PATH so npm/node work
set PATH=%PATH%;C:\Program Files\nodejs;C:\Users\%USERNAME%\AppData\Roaming\npm

:: Kill any old server on port 3000
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)

:: Start the Next.js server in background
start "NextJS Server" /min cmd /c "cd /d "%~dp0" && npm run dev"

:: Wait for server to start
echo  Starting server... please wait...
timeout /t 8 /nobreak >nul

:: Open in Chrome or default browser
echo  Opening in browser...
start "" "http://localhost:3000"

echo.
echo  ================================================
echo    APP IS RUNNING at http://localhost:3000
echo    
echo    To STOP: Close this black window
echo  ================================================
echo.
echo  Press any key to STOP the application...
pause >nul

:: Kill the server when user presses a key
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo  Application stopped. Goodbye!
timeout /t 2 /nobreak >nul
