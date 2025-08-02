@echo off
echo Starting WealthFlow Pro Server...
echo.
echo Server will be available at: http://localhost:8000
echo Press Ctrl+C to stop the server
echo.
py -m http.server 8000
pause 