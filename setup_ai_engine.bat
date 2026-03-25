@echo off
setlocal enabledelayedexpansion

echo ===============================================
echo SmartShowroom AI-Engine Setup
echo ===============================================
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in PATH
    echo.
    echo Please install Python 3.9+ from:
    echo https://www.python.org/downloads/
    echo.
    echo Make sure to check "Add Python to PATH" during installation
    echo.
    pause
    exit /b 1
)

echo [SUCCESS] Python found:
python --version
echo.

REM Navigate to AI-Engine directory
cd /d "%~dp0AI-Engine"
if %errorlevel% neq 0 (
    echo [ERROR] Could not navigate to AI-Engine directory
    pause
    exit /b 1
)

echo [INFO] Current directory: %cd%
echo.

REM Install dependencies
echo [INFO] Installing Python dependencies...
echo.
python -m pip install --upgrade pip
if %errorlevel% neq 0 (
    echo [ERROR] Failed to upgrade pip
    pause
    exit /b 1
)

python -m pip install -r Requirements.txt
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies from Requirements.txt
    echo Please check the file exists: %cd%\Requirements.txt
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Dependencies installed
echo.

REM Train models
echo [INFO] Training AI models...
echo.
python training/train_all.py
if %errorlevel% neq 0 (
    echo [WARNING] Model training completed with warnings
)

echo.
echo [INFO] Training completed
echo.

REM Start AI Engine
echo [INFO] Starting AI Engine...
echo [INFO] Server will be available at: http://localhost:8000
echo [INFO] API Documentation at: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server
echo.

python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000

pause
