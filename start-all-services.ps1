#!/usr/bin/env pwsh

# MVP Trans-Logistics - Complete System Startup
# Starts all three services: Backend, Frontend, and AI Engine

Write-Host ""
Write-Host "╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  MVP Trans-Logistics System Startup    ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Colors for output
$Success = "Green"
$Warning = "Yellow"
$Error = "Red"
$Info = "Cyan"

# Function to check if port is in use
function Test-Port {
    param($Port)
    try {
        $Socket = New-Object System.Net.Sockets.TcpClient
        $Socket.Connect("localhost", $Port)
        $Socket.Close()
        return $true
    } catch {
        return $false
    }
}

# Function to start service in new window
function Start-Service {
    param(
        $Name,
        $Path,
        $Command,
        $Port
    )
    
    Write-Host "Starting $Name..." -ForegroundColor $Info
    
    if (Test-Port -Port $Port) {
        Write-Host "⚠ Port $Port is already in use!" -ForegroundColor $Warning
        Write-Host "Kill existing process and try again." -ForegroundColor $Warning
        return $false
    }
    
    Start-Process PowerShell -ArgumentList "-NoExit", "-Command", "cd '$Path'; $Command" -NoNewWindow
    Start-Sleep -Seconds 2
    
    Write-Host "✓ $Name started on port $Port" -ForegroundColor $Success
    return $true
}

# Verify prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor $Info
Write-Host ""

# Check Node.js
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "✗ Node.js not found! Please install from https://nodejs.org/" -ForegroundColor $Error
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Node.js: $(node --version)" -ForegroundColor $Success

# Check Python
if (!(Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Host "✗ Python not found! Please install from https://www.python.org/" -ForegroundColor $Error
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Python: $(python --version)" -ForegroundColor $Success
Write-Host ""

# Start Backend
Write-Host "════════════════════════════════════════" -ForegroundColor $Info
Write-Host "Starting Backend Server..." -ForegroundColor $Info
Write-Host "════════════════════════════════════════" -ForegroundColor $Info
Write-Host ""

if (Test-Port -Port 5000) {
    Write-Host "⚠ Port 5000 already in use! Skipping backend startup." -ForegroundColor $Warning
} else {
    Start-Process PowerShell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; npm start"
    Write-Host "✓ Backend server starting on port 5000" -ForegroundColor $Success
}
Write-Host ""

# Start Frontend
Write-Host "════════════════════════════════════════" -ForegroundColor $Info
Write-Host "Starting Frontend Server..." -ForegroundColor $Info
Write-Host "════════════════════════════════════════" -ForegroundColor $Info
Write-Host ""

if (Test-Port -Port 3000) {
    Write-Host "⚠ Port 3000 already in use! Skipping frontend startup." -ForegroundColor $Warning
} else {
    Start-Process PowerShell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm start"
    Write-Host "✓ Frontend server starting on port 3000" -ForegroundColor $Success
}
Write-Host ""

# Start AI Engine
Write-Host "════════════════════════════════════════" -ForegroundColor $Info
Write-Host "Starting AI Engine..." -ForegroundColor $Info
Write-Host "════════════════════════════════════════" -ForegroundColor $Info
Write-Host ""

if (Test-Port -Port 8000) {
    Write-Host "⚠ Port 8000 already in use! Skipping AI engine startup." -ForegroundColor $Warning
} else {
    Start-Process PowerShell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\AI-Engine'; & '$PSScriptRoot\.venv\Scripts\python.exe' API.py"
    Write-Host "✓ AI Engine starting on port 8000" -ForegroundColor $Success
}
Write-Host ""

# Display access information
Write-Host "════════════════════════════════════════" -ForegroundColor $Success
Write-Host "System Startup Complete!" -ForegroundColor $Success
Write-Host "════════════════════════════════════════" -ForegroundColor $Success
Write-Host ""
Write-Host "Access URLs:" -ForegroundColor $Info
Write-Host "  📱 Frontend:  http://localhost:3000" -ForegroundColor $Success
Write-Host "  🔌 Backend:   http://localhost:5000" -ForegroundColor $Success
Write-Host "  🤖 AI Engine: http://localhost:8000" -ForegroundColor $Success
Write-Host ""
Write-Host "Configuration:" -ForegroundColor $Info
Write-Host "  Backend API:     http://localhost:5000/api" -ForegroundColor $Success
Write-Host "  MongoDB:         Check .env file" -ForegroundColor $Success
Write-Host ""
Write-Host "Tips:" -ForegroundColor $Info
Write-Host "  • Check browser console for frontend errors" -ForegroundColor "Gray"
Write-Host "  • Monitor backend logs in terminal" -ForegroundColor "Gray"
Write-Host "  • Verify .env files are properly configured" -ForegroundColor "Gray"
Write-Host "  • Use Ctrl+C to stop individual services" -ForegroundColor "Gray"
Write-Host ""
Write-Host "Documentation:" -ForegroundColor $Info
Write-Host "  Frontend:  frontend/README.md and frontend/SETUP.md" -ForegroundColor $Success
Write-Host "  Backend:   backend/README.md (if exists)" -ForegroundColor $Success
Write-Host "  AI Engine: AI-Engine/README.md (if exists)" -ForegroundColor $Success
Write-Host ""

Read-Host "Press Enter to exit"
