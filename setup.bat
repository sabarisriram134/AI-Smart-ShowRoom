@echo off
REM Smart Showroom AI - Setup and Startup Script for Windows

echo ======================================
echo SmartShowroom AI - Setup Script
echo ======================================
echo.

REM Check for Node.js
echo Checking for Node.js...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please download from: https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found

REM Check for Python
echo Checking for Python...
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Python is not installed!
    echo AI-Engine features will be limited.
    echo Download from: https://www.python.org/
) else (
    echo [OK] Python found
)

REM Install Backend Dependencies
echo.
echo Installing Backend Dependencies...
cd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install backend dependencies
    exit /b 1
)
cd ..
echo [OK] Backend dependencies installed

REM Install Frontend Dependencies
echo.
echo Installing Frontend Dependencies...
cd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install frontend dependencies
    exit /b 1
)
cd ..
echo [OK] Frontend dependencies installed

REM Install Python dependencies if Python is available
echo.
echo Checking if Python AI-Engine setup is needed...
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Installing AI-Engine Dependencies...
    cd AI-Engine
    python -m pip install -r Requirements.txt
    if %ERRORLEVEL% NEQ 0 (
        echo [WARNING] Failed to install AI-Engine dependencies
    ) else (
        echo Training AI models...
        python training/train_all.py
        echo [OK] AI-Engine dependencies installed
    )
    cd ..
) else (
    echo [SKIP] Python not found, skipping AI-Engine setup
)

echo.
echo ======================================
echo Setup Complete!
echo ======================================
echo.
echo Services are ready to start. Run 'start_services.bat' to start all services.
echo.
pause
