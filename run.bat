@echo off
REM SmartShowroom - Quick Start Script
REM This script starts all services for the SmartShowroom project

setlocal enabledelayedexpansion

cd /d "%~dp0"

echo.
echo ============================================================
echo   SmartShowroom AI - Project Quick Start
echo ============================================================
echo.

REM Check for Node.js
echo [INFO] Checking for Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Make sure to check "Add to PATH" during installation
    echo.
    pause
    exit /b 1
)

node --version
call npm --version

echo.
echo [INFO] Installing dependencies...
echo.

REM Install backend
echo [INFO] Installing backend packages...
cd backend
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo [WARNING] Backend installation had issues
)

cd ..

REM Install frontend
echo.
echo [INFO] Installing frontend packages...
cd frontend
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo [WARNING] Frontend installation had issues
)

cd ..

echo.
echo ============================================================
echo   Starting Services
echo ============================================================
echo.

echo [INFO] Choose startup mode:
echo   1 - Automatic (start all in new windows)
echo   2 - Manual (show commands to run)
echo   0 - Exit
echo.

set /p choice="Enter choice (0-2): "

if "%choice%"=="1" (
    echo.
    echo [INFO] Starting services in new windows...
    echo.
    
    echo Starting Backend on port 5000...
    start "SmartShowroom Backend" cmd /k "cd backend && npm start"
    timeout /t 2 /nobreak
    
    echo Starting Frontend on port 3000...
    start "SmartShowroom Frontend" cmd /k "cd frontend && npm start"
    timeout /t 2 /nobreak
    
    echo Starting AI-Engine on port 8000...
    start "SmartShowroom AI-Engine" cmd /k "cd AI-Engine && python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000"
    
    echo.
    echo ============================================================
    echo   Services Started Successfully!
    echo ============================================================
    echo.
    echo Frontend:      http://localhost:3000
    echo Backend API:   http://localhost:5000
    echo AI-Engine:     http://localhost:8000
    echo API Docs:      http://localhost:8000/docs
    echo.
    echo Login with:
    echo   Email: test@example.com
    echo   Password: password123
    echo.
    echo Close the terminal windows to stop services
    echo.
) else if "%choice%"=="2" (
    echo.
    echo ===== Manual Start Commands =====
    echo.
    echo Open 3 separate terminals and run:
    echo.
    echo Terminal 1 - Backend:
    echo   cd backend
    echo   npm start
    echo.
    echo Terminal 2 - Frontend:
    echo   cd frontend
    echo   npm start
    echo.
    echo Terminal 3 - AI-Engine:
    echo   cd AI-Engine
    echo   python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000
    echo.
    echo Then access:
    echo   Frontend:  http://localhost:3000
    echo   Backend:   http://localhost:5000
    echo   AI-Engine: http://localhost:8000
    echo.
) else if "%choice%"=="0" (
    echo Exiting...
    exit /b 0
) else (
    echo Invalid choice
)

pause
