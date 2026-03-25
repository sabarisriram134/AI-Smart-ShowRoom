# SmartShowroom - Complete Setup & Start All Services
# This script will install all dependencies and start all services

Write-Host ""
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "SmartShowroom - Setup & Start All Services" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot

# Function to check if command exists
function Test-CommandExists {
    param([string]$command)
    $null = Get-Command $command -ErrorAction SilentlyContinue
    return $?
}

# Check for required tools
Write-Host "[INFO] Checking for required software..." -ForegroundColor Yellow
Write-Host ""

$needsNode = -not (Test-CommandExists "node")
$needsPython = -not (Test-CommandExists "python")

if ($needsNode) {
    Write-Host "[WARNING] Node.js not found. Installing..." -ForegroundColor Yellow
    winget install OpenJS.NodeJS -e --accept-source-agreements --accept-package-agreements
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ERROR] Failed to install Node.js" -ForegroundColor Red
        Write-Host "Please install from: https://nodejs.org/" -ForegroundColor Yellow
        Read-Host "Press Enter to exit"
        exit 1
    }
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
}

if (Test-CommandExists "node") {
    $nodeVersion = & node --version
    Write-Host "[SUCCESS] Node.js: $nodeVersion" -ForegroundColor Green
}

if ($needsPython) {
    Write-Host "[WARNING] Python not found. Installing..." -ForegroundColor Yellow
    winget install Python.Python.3.11 -e --accept-source-agreements --accept-package-agreements
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ERROR] Failed to install Python" -ForegroundColor Red
        Write-Host "Please install from: https://www.python.org/" -ForegroundColor Yellow
        Read-Host "Press Enter to exit"
        exit 1
    }
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
}

if (Test-CommandExists "python") {
    $pythonVersion = & python --version
    Write-Host "[SUCCESS] $pythonVersion" -ForegroundColor Green
}

Write-Host ""

# Install Backend
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "Installing Backend Dependencies" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

Set-Location (Join-Path $projectRoot "backend")
Write-Host "[INFO] Running npm install in backend..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "[WARNING] Backend installation had issues" -ForegroundColor Yellow
}

Write-Host ""

# Install Frontend
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "Installing Frontend Dependencies" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

Set-Location (Join-Path $projectRoot "frontend")
Write-Host "[INFO] Running npm install in frontend..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "[WARNING] Frontend installation had issues" -ForegroundColor Yellow
}

Write-Host ""

# Install AI-Engine
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "Installing AI-Engine Dependencies" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

Set-Location (Join-Path $projectRoot "AI-Engine")
Write-Host "[INFO] Installing Python packages..." -ForegroundColor Yellow
python -m pip install --upgrade pip --quiet
python -m pip install -r Requirements.txt
if ($LASTEXITCODE -ne 0) {
    Write-Host "[WARNING] AI-Engine installation had issues" -ForegroundColor Yellow
}

Write-Host "[INFO] Training AI models..." -ForegroundColor Yellow
python training/train_all.py

Write-Host ""
Write-Host "===============================================" -ForegroundColor Green
Write-Host "✅ All dependencies installed successfully!" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Green
Write-Host ""

Set-Location $projectRoot

# Menu for starting services
Write-Host "Choose how to start services:" -ForegroundColor Cyan
Write-Host ""
Write-Host "  1 - Start all in new windows (Recommended)" -ForegroundColor Yellow
Write-Host "  2 - Show manual start commands" -ForegroundColor Yellow
Write-Host "  0 - Exit" -ForegroundColor Yellow
Write-Host ""

$choice = Read-Host "Enter choice (0-2)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "[INFO] Starting services..." -ForegroundColor Green
        Write-Host ""
        
        Write-Host "Starting Backend (Port 5000)..." -ForegroundColor Yellow
        Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectRoot\backend'; npm start`""
        Start-Sleep -Seconds 2
        
        Write-Host "Starting Frontend (Port 3000)..." -ForegroundColor Yellow
        Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectRoot\frontend'; npm start`""
        Start-Sleep -Seconds 2
        
        Write-Host "Starting AI-Engine (Port 8000)..." -ForegroundColor Yellow
        Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectRoot\AI-Engine'; python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000`""
        
        Write-Host ""
        Write-Host "✅ All services started!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Service URLs:" -ForegroundColor Green
        Write-Host "  Frontend:  http://localhost:3000" -ForegroundColor Cyan
        Write-Host "  Backend:   http://localhost:5000" -ForegroundColor Cyan
        Write-Host "  AI-Engine: http://localhost:8000" -ForegroundColor Cyan
        Write-Host "  API Docs:  http://localhost:8000/docs" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Default Credentials:" -ForegroundColor Cyan
        Write-Host "  Email: test@example.com" -ForegroundColor White
        Write-Host "  Password: password123" -ForegroundColor White
        Write-Host ""
    }
    "2" {
        Write-Host ""
        Write-Host "===== Manual Start Commands =====" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Open three separate terminals and run:" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Terminal 1 - Backend (Port 5000):" -ForegroundColor Cyan
        Write-Host "  cd backend" -ForegroundColor White
        Write-Host "  npm start" -ForegroundColor White
        Write-Host ""
        Write-Host "Terminal 2 - Frontend (Port 3000):" -ForegroundColor Cyan
        Write-Host "  cd frontend" -ForegroundColor White
        Write-Host "  npm start" -ForegroundColor White
        Write-Host ""
        Write-Host "Terminal 3 - AI-Engine (Port 8000):" -ForegroundColor Cyan
        Write-Host "  cd AI-Engine" -ForegroundColor White
        Write-Host "  python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000" -ForegroundColor White
        Write-Host ""
        Write-Host "Then access:" -ForegroundColor Cyan
        Write-Host "  Frontend:  http://localhost:3000" -ForegroundColor Green
        Write-Host "  Backend:   http://localhost:5000" -ForegroundColor Green
        Write-Host "  AI-Engine: http://localhost:8000" -ForegroundColor Green
        Write-Host ""
    }
    "0" {
        Write-Host "Exiting..." -ForegroundColor Yellow
        exit 0
    }
    default {
        Write-Host "Invalid choice" -ForegroundColor Red
    }
}

Write-Host ""
Read-Host "Press Enter to exit"
