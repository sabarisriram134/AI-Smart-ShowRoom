#!/usr/bin/env pwsh
# SmartShowroom - Quick Start Script
# Automatically installs dependencies and starts all services

param(
    [switch]$SkipInstall = $false,
    [switch]$ManualMode = $false
)

$ErrorActionPreference = "Continue"

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║       SmartShowroom AI - Project Quick Start              ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot

# ==================== DEPENDENCY INSTALLATION ====================

if (-not $SkipInstall) {
    Write-Host "Step 1: Checking Dependencies" -ForegroundColor Magenta
    Write-Host "─────────────────────────────────────────────────────" -ForegroundColor Gray
    Write-Host ""
    
    # Check Node.js
    $nodeInstalled = $false
    try {
        $nodeVersion = & node --version 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
            $nodeInstalled = $true
        }
    }
    catch {
        Write-Host "⚠️  Node.js not found" -ForegroundColor Yellow
    }
    
    # If Node.js not installed, prompt for installation
    if (-not $nodeInstalled) {
        Write-Host ""
        Write-Host "Node.js is required to run this project." -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Install Node.js now?" -ForegroundColor Cyan
        Write-Host "  Y - Download and install (recommended)" -ForegroundColor White
        Write-Host "  N - Skip (manual installation required)" -ForegroundColor White
        $response = Read-Host "Choose (Y/N)"
        
        if ($response -eq "Y" -or $response -eq "y") {
            Write-Host ""
            Write-Host "Downloading Node.js 18 LTS..." -ForegroundColor Yellow
            $nodeUrl = "https://nodejs.org/dist/v18.19.0/node-v18.19.0-x64.msi"
            $installerPath = "$env:TEMP\nodejs-installer.msi"
            
            try {
                $ProgressPreference = 'SilentlyContinue'
                Invoke-WebRequest -Uri $nodeUrl -OutFile $installerPath -ErrorAction Stop
                Write-Host "✅ Downloaded successfully" -ForegroundColor Green
                
                Write-Host ""
                Write-Host "Starting installer..." -ForegroundColor Yellow
                Start-Process -FilePath $installerPath -ArgumentList "/quiet /norestart" -Wait -ErrorAction SilentlyContinue
                
                Write-Host "⏳ Waiting for installation to complete..." -ForegroundColor Yellow
                Start-Sleep -Seconds 20
                
                # Refresh PATH
                $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
                
                if (& node --version 2>&1) {
                    Write-Host "✅ Node.js installed successfully" -ForegroundColor Green
                    $nodeInstalled = $true
                }
            }
            catch {
                Write-Host "❌ Installation failed. Please install Node.js manually." -ForegroundColor Red
                Write-Host "   Download from: https://nodejs.org/" -ForegroundColor Yellow
                Write-Host ""
                Read-Host "Press Enter to exit"
                exit 1
            }
        }
        else {
            Write-Host ""
            Write-Host "Please install Node.js manually from: https://nodejs.org/" -ForegroundColor Yellow
            Read-Host "Press Enter to exit"
            exit 1
        }
    }
    
    Write-Host ""
    Write-Host "Step 2: Installing Backend Dependencies" -ForegroundColor Magenta
    Write-Host "─────────────────────────────────────────────────────" -ForegroundColor Gray
    Write-Host ""
    
    Set-Location (Join-Path $projectRoot "backend")
    Write-Host "Running: npm install" -ForegroundColor Cyan
    npm install --legacy-peer-deps
    
    Write-Host ""
    Write-Host "Step 3: Installing Frontend Dependencies" -ForegroundColor Magenta
    Write-Host "─────────────────────────────────────────────────────" -ForegroundColor Gray
    Write-Host ""
    
    Set-Location (Join-Path $projectRoot "frontend")
    Write-Host "Running: npm install" -ForegroundColor Cyan
    npm install --legacy-peer-deps
    
    Write-Host ""
}

Set-Location $projectRoot

# ==================== START SERVICES ====================

Write-Host ""
Write-Host "Step 4: Starting Services" -ForegroundColor Magenta
Write-Host "─────────────────────────────────────────────────────" -ForegroundColor Gray
Write-Host ""

if ($ManualMode) {
    Write-Host "📝 Manual Start Mode" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Open three separate PowerShell terminals and run:" -ForegroundColor Yellow
    Write-Host ""
    
    Write-Host "Terminal 1 - Backend (Port 5000):" -ForegroundColor Cyan
    Write-Host "  cd $projectRoot\backend" -ForegroundColor White
    Write-Host "  npm start" -ForegroundColor White
    Write-Host ""
    
    Write-Host "Terminal 2 - Frontend (Port 3000):" -ForegroundColor Cyan
    Write-Host "  cd $projectRoot\frontend" -ForegroundColor White
    Write-Host "  npm start" -ForegroundColor White
    Write-Host ""
    
    Write-Host "Terminal 3 - AI-Engine (Port 8000):" -ForegroundColor Cyan
    Write-Host "  cd $projectRoot\AI-Engine" -ForegroundColor White
    Write-Host "  python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000" -ForegroundColor White
    Write-Host ""
}
else {
    Write-Host "🚀 Starting all services in new windows..." -ForegroundColor Green
    Write-Host ""
    
    Write-Host "  ▶ Backend (Express.js) on port 5000..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectRoot\backend'; npm start`""
    Start-Sleep -Seconds 3
    
    Write-Host "  ▶ Frontend (React) on port 3000..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectRoot\frontend'; npm start`""
    Start-Sleep -Seconds 3
    
    Write-Host "  ▶ AI-Engine (FastAPI) on port 8000..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectRoot\AI-Engine'; python -m uvicorn API:app --reload --host 0.0.0.0 --port 8000`""
    
    Write-Host ""
    Write-Host "✅ All services started!" -ForegroundColor Green
}

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                    Service URLs                            ║" -ForegroundColor Green
Write-Host "╠════════════════════════════════════════════════════════════╣" -ForegroundColor Green
Write-Host "║  🎨 Frontend:      http://localhost:3000                   ║" -ForegroundColor Green
Write-Host "║  🔌 Backend API:   http://localhost:5000                   ║" -ForegroundColor Green
Write-Host "║  🤖 AI-Engine:     http://localhost:8000                   ║" -ForegroundColor Green
Write-Host "║  📚 API Docs:      http://localhost:8000/docs              ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "Login Credentials:" -ForegroundColor Cyan
Write-Host "  Email: test@example.com" -ForegroundColor White
Write-Host "  Password: password123" -ForegroundColor White
Write-Host ""
Write-Host "⏹️  Press Ctrl+C in each terminal to stop services" -ForegroundColor Yellow
Write-Host ""
