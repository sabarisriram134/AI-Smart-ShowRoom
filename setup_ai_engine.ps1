# SmartShowroom AI-Engine Setup Script
# This script sets up and runs the AI-Engine service

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "SmartShowroom AI-Engine Setup" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

# Check if Python is installed
Write-Host "[INFO] Checking for Python installation..." -ForegroundColor Yellow
$pythonCheck = & python --version 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Python is not installed or not in PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "To install Python:" -ForegroundColor Yellow
    Write-Host "  1. Download from https://www.python.org/downloads/" -ForegroundColor White
    Write-Host "  2. Run the installer" -ForegroundColor White
    Write-Host "  3. CHECK 'Add Python to PATH'" -ForegroundColor Magenta
    Write-Host "  4. Restart PowerShell" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "[SUCCESS] $pythonCheck" -ForegroundColor Green
Write-Host ""

# Navigate to AI-Engine directory
$aiEngineDir = Join-Path $PSScriptRoot "AI-Engine"
if (-not (Test-Path $aiEngineDir)) {
    Write-Host "[ERROR] AI-Engine directory not found at: $aiEngineDir" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Set-Location $aiEngineDir
Write-Host "[INFO] Working directory: $(Get-Location)" -ForegroundColor Yellow
Write-Host ""

# Install/upgrade pip
Write-Host "[INFO] Upgrading pip..." -ForegroundColor Yellow
python -m pip install --upgrade pip
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Failed to upgrade pip" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host ""

# Install dependencies
Write-Host "[INFO] Installing Python dependencies..." -ForegroundColor Yellow
$requirementsFile = Join-Path $aiEngineDir "Requirements.txt"
if (-not (Test-Path $requirementsFile)) {
    Write-Host "[ERROR] Requirements.txt not found at: $requirementsFile" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

python -m pip install -r Requirements.txt
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Failed to install dependencies" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "[SUCCESS] Dependencies installed" -ForegroundColor Green
Write-Host ""

# Train models
Write-Host "[INFO] Training AI models..." -ForegroundColor Yellow
$trainScript = Join-Path $aiEngineDir "training/train_all.py"
if (Test-Path $trainScript) {
    python $trainScript
    Write-Host "[SUCCESS] Models trained" -ForegroundColor Green
} else {
    Write-Host "[WARNING] training/train_all.py not found, skipping model training" -ForegroundColor Yellow
}
Write-Host ""

# Start AI Engine
Write-Host "===============================================" -ForegroundColor Green
Write-Host "Starting AI-Engine..." -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Green
Write-Host ""
Write-Host "✅ Server URL: http://localhost:8000" -ForegroundColor Green
Write-Host "📚 API Docs: http://localhost:8000/docs" -ForegroundColor Green
Write-Host ""
Write-Host "Available Endpoints:" -ForegroundColor Cyan
Write-Host "  POST /predict/priority - Predict service priority" -ForegroundColor White
Write-Host "  POST /predict/risk     - Predict sales risk" -ForegroundColor White
Write-Host "  GET  /                 - Health check" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000

Read-Host "Press Enter to exit"
