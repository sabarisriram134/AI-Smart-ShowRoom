@echo off
setlocal enabledelayedexpansion

echo.
echo ===============================================
echo SmartShowroom - Complete Setup & Start Services
echo ===============================================
echo.

REM Check for required tools and install if missing
echo [INFO] Checking for required software...
echo.

REM Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] Node.js not found. Installing...
    winget install OpenJS.NodeJS -e --accept-source-agreements --accept-package-agreements
    if !errorlevel! neq 0 (
        echo [ERROR] Failed to install Node.js
        echo Please install Node.js manually from https://nodejs.org/
        pause
        exit /b 1
    )
    setx PATH "%PATH%;C:\Program Files\nodejs"
)

echo [SUCCESS] Node.js found: 
node --version

REM Check Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] Python not found. Installing...
    winget install Python.Python.3.11 -e --accept-source-agreements --accept-package-agreements
    if !errorlevel! neq 0 (
        echo [ERROR] Failed to install Python
        echo Please install Python manually from https://www.python.org/
        pause
        exit /b 1
    )
)

echo [SUCCESS] Python found:
python --version

echo.
echo ===============================================
echo Installing Backend Dependencies
echo ===============================================
echo.

cd /d "%~dp0backend"
echo [INFO] Installing backend packages...
call npm install
if %errorlevel% neq 0 (
    echo [WARNING] Backend installation had issues, continuing...
)

echo.
echo ===============================================
echo Installing Frontend Dependencies
echo ===============================================
echo.

cd /d "%~dp0frontend"
echo [INFO] Installing frontend packages...
call npm install
if %errorlevel% neq 0 (
    echo [WARNING] Frontend installation had issues, continuing...
)

echo.
echo ===============================================
echo Installing AI-Engine Dependencies
echo ===============================================
echo.

cd /d "%~dp0AI-Engine"
echo [INFO] Installing Python packages...
python -m pip install --upgrade pip
python -m pip install -r Requirements.txt
if %errorlevel% neq 0 (
    echo [WARNING] AI-Engine installation had issues, continuing...
)

echo [INFO] Training models...
python training/train_all.py

echo.
echo ===============================================
echo ✅ All services ready to start
echo ===============================================
echo.

cd /d "%~dp0"

echo [INFO] Starting services...
echo.
echo Choose how to start:
echo   1 - Start all services manually (3 terminals)
echo   2 - View manual start commands
echo   0 - Exit
echo.
set /p choice="Enter choice (0-2): "

if "%choice%"=="1" (
    echo.
    echo [INFO] Starting Backend on Terminal 1...
    start "Backend" cmd /k "cd backend && npm start"
    timeout /t 2 /nobreak
    
    echo [INFO] Starting Frontend on Terminal 2...
    start "Frontend" cmd /k "cd frontend && npm start"
    timeout /t 2 /nobreak
    
    echo [INFO] Starting AI-Engine on Terminal 3...
    start "AI-Engine" cmd /k "cd AI-Engine && python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000"
    
    echo.
    echo ✅ All services started!
    echo.
    echo Frontend:  http://localhost:3000
    echo Backend:   http://localhost:5000
    echo AI-Engine: http://localhost:8000
    echo.
) else if "%choice%"=="2" (
    echo.
    echo ===== Manual Start Commands =====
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
)

echo.
pause
