@echo off
title Opening AI Teacher in Chrome...
echo Starting server...
set PATH=%PATH%;C:\Program Files\nodejs;C:\Users\%USERNAME%\AppData\Roaming\npm

:: Kill any old server
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)

:: Start server in background
start "Server" /min cmd /c "cd /d "%~dp0" && npm run dev"

timeout /t 8 /nobreak >nul

:: Open Chrome with microphone allowed for localhost
start "" "chrome.exe" "--allow-file-access-from-files" "--use-fake-ui-for-media-stream" "http://localhost:3000"

echo.
echo App is running! Keep this window open.
echo Press any key to stop...
pause >nul
