@echo off
echo Starting WealthFlow Pro...
echo.

REM Start the server in the background
start /B py -m http.server 8000

REM Wait a moment for server to start
timeout /t 2 /nobreak >nul

REM Open the app in default browser
start http://localhost:8000

echo.
echo WealthFlow Pro should now open in your browser!
echo.
echo If it doesn't open automatically:
echo 1. Open your browser manually
echo 2. Go to: http://localhost:8000
echo.
echo Keep this window open to keep the server running.
echo Press any key to stop the server...
pause

REM Stop the server
taskkill /f /im python.exe >nul 2>&1 