@echo off
echo Starting DashGen Application...
echo.

echo Starting Backend (.NET 9)...
start "Backend Server" cmd /k "cd /d c:\Users\user1\Desktop\DashGen\WebApi\WebApiShop\WebApiShop && dotnet run"

timeout /t 5 /nobreak >nul

echo Starting Frontend (Angular)...
start "Frontend Server" cmd /k "cd /d c:\Users\user1\Desktop\DashGen\client && ng serve -o"

echo.
echo Both servers are starting...
echo Backend: https://localhost:5034
echo Frontend: http://localhost:4200
echo.
pause
