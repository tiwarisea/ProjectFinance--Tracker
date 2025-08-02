@echo off
echo Starting WealthFlow Pro Server (Node.js alternative)...
echo.

REM Check if Node.js is available
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Node.js found. Starting server...
    echo Server will be available at: http://localhost:8000
    echo Press Ctrl+C to stop the server
    echo.
    npx http-server -p 8000 -o
) else (
    echo Node.js not found. Trying Python...
    py --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo Python found. Starting server...
        echo Server will be available at: http://localhost:8000
        echo Press Ctrl+C to stop the server
        echo.
        py -m http.server 8000
    ) else (
        echo Neither Node.js nor Python found.
        echo Please install Python from https://python.org
        echo Or install Node.js from https://nodejs.org
        pause
    )
) 