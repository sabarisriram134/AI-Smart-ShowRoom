@echo off
REM Smart Showroom AI - Start All Services Script for Windows

echo ======================================
echo SmartShowroom AI - Starting Services
echo ======================================
echo.

setlocal enabledelayedexpansion

REM Start MongoDB (optional - can be installed separately)
echo Would you like to start MongoDB? (Y/N)
set /p mongodb_choice=
if /i "%mongodb_choice%"=="Y" (
    echo Attempting to start MongoDB...
    net start MongoDB >nul 2>nul
    if !ERRORLEVEL! EQU 0 (
        echo [OK] MongoDB started
    ) else (
        echo [WARNING] Could not start MongoDB. Make sure it's installed: https://www.mongodb.com/
    )
) else (
    echo [SKIP] MongoDB not started
)

echo.
echo Starting Backend Server (Port 5000)...
start "SmartShowroom Backend" cmd /k "cd backend && npm start"

echo Waiting 3 seconds before starting AI-Engine...
timeout /t 3 /nobreak

echo.
echo Checking for Python AI-Engine...
where python >nul 2>nul
if !ERRORLEVEL! EQU 0 (
    echo Starting AI-Engine (Port 8000)...
    start "SmartShowroom AI-Engine" cmd /k "cd AI-Engine && python -m uvicorn API:app --host 0.0.0.0 --port 8000 --reload"
    echo Waiting 3 seconds before starting Frontend...
    timeout /t 3 /nobreak
) else (
    echo [WARNING] Python not found, AI-Engine will not start
    echo Backend API will still work but AI predictions will be unavailable
)

echo.
echo Starting Frontend (Port 3000)...
start "SmartShowroom Frontend" cmd /k "cd frontend && npm start"

echo.
echo ======================================
echo Services Starting!
echo ======================================
echo.
echo MongoDB:   http://localhost:27017
echo Backend:   http://localhost:5000
echo AI Engine: http://localhost:8000
echo Frontend:  http://localhost:3000
echo.
echo Press any key to view logs...
pause

cls
echo SmartShowroom AI Services are running!
echo.
echo Default Login:
echo   Email: test@example.com
echo   Password: password123
echo.
echo Frontend URL: http://localhost:3000
echo Backend API:  http://localhost:5000/api
echo AI Engine:    http://localhost:8000
echo.
