@echo off
REM MVP Trans-Logistics Frontend - Quick Start Script

echo.
echo ================================
echo MVP Trans-Logistics Frontend
echo Quick Start Guide
echo ================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js is installed
node --version
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)

echo ✓ npm is installed
npm --version
echo.

REM Check if .env exists
if not exist ".env" (
    echo ⚠ .env file not found!
    echo Creating .env from .env.example...
    copy ".env.example" ".env"
    echo ✓ Created .env file (update with your configuration)
    echo.
)

REM Install dependencies
echo Installing dependencies...
echo.
call npm install --legacy-peer-deps

if errorlevel 1 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo ✓ Dependencies installed successfully
echo.
echo ================================
echo Starting Development Server
echo ================================
echo.
echo The application will open at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the development server
call npm start

pause
