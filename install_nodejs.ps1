# SmartShowroom - Node.js Installation Script
# This script attempts to install Node.js using multiple methods

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   SmartShowroom - Node.js Installation" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is already installed
if (Test-Path -Path "C:\Program Files\nodejs\node.exe") {
    Write-Host "[SUCCESS] Node.js is already installed!" -ForegroundColor Green
    & node --version
    & npm --version
    Write-Host ""
    Read-Host "Press Enter to continue"
    exit 0
}

Write-Host "[INFO] Node.js not found. Starting installation..." -ForegroundColor Yellow
Write-Host ""

# Method 1: Try winget
Write-Host "[INFO] Attempting installation via Windows Package Manager..." -ForegroundColor Yellow
$result = & winget install OpenJS.NodeJS -e --accept-source-agreements --accept-package-agreements 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "[SUCCESS] Installation may have started..." -ForegroundColor Green
    Write-Host "[INFO] Waiting for installation to complete..." -ForegroundColor Yellow
    Start-Sleep -Seconds 30
    
    # Refresh PATH
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    
    if (Test-CommandExists "node") {
        Write-Host "[SUCCESS] Node.js installed successfully!" -ForegroundColor Green
        & node --version
        & npm --version
        Write-Host ""
        Read-Host "Press Enter to continue"
        exit 0
    }
}

# Method 2: Direct download and install
Write-Host ""
Write-Host "[INFO] Attempting direct download from nodejs.org..." -ForegroundColor Yellow

$tempDir = "C:\Temp\nodejs-setup"
$installerPath = Join-Path $tempDir "node-installer.msi"

New-Item -ItemType Directory -Path $tempDir -Force -ErrorAction SilentlyContinue | Out-Null

try {
    Write-Host "[INFO] Downloading Node.js 18 LTS..." -ForegroundColor Yellow
    $nodeUrl = "https://nodejs.org/dist/v18.19.0/node-v18.19.0-x64.msi"
    $ProgressPreference = 'SilentlyContinue'
    Invoke-WebRequest -Uri $nodeUrl -OutFile $installerPath -ErrorAction Stop
    Write-Host "[SUCCESS] Download complete!" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "[INFO] Starting installation (may require administrator approval)..." -ForegroundColor Yellow
    Start-Process -FilePath $installerPath -ArgumentList "/quiet /norestart" -Wait
    
    Write-Host "[INFO] Installation started. Waiting for completion..." -ForegroundColor Yellow
    Start-Sleep -Seconds 15
    
    # Refresh PATH
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    
    # Verify
    if (Test-CommandExists "node") {
        Write-Host ""
        Write-Host "[SUCCESS] Node.js installed successfully!" -ForegroundColor Green
        Write-Host ""
        & node --version
        & npm --version
        Write-Host ""
        Read-Host "Press Enter to continue"
        exit 0
    } else {
        Write-Host ""
        Write-Host "[WARNING] Installation completed but Node.js not found in PATH" -ForegroundColor Yellow
        Write-Host "[INFO] Trying to add to PATH manually..." -ForegroundColor Yellow
        
        # Try to find and add to PATH
        $possiblePaths = @(
            "C:\Program Files\nodejs",
            "C:\Program Files (x86)\nodejs",
            "C:\Users\$env:USERNAME\AppData\Local\Programs\nodejs"
        )
        
        foreach ($path in $possiblePaths) {
            if (Test-Path (Join-Path $path "node.exe")) {
                $env:Path += ";$path"
                Write-Host "[SUCCESS] Found Node.js at: $path" -ForegroundColor Green
                & "$path\node" --version
                & "$path\npm" --version
                Write-Host ""
                Write-Host "Note: You may need to restart PowerShell for PATH changes to take effect" -ForegroundColor Yellow
                Write-Host ""
                Read-Host "Press Enter to continue"
                exit 0
            }
        }
        
        throw "Node.js not found after installation"
    }
}
catch {
    Write-Host ""
    Write-Host "[ERROR] Installation failed: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Node.js manually:" -ForegroundColor Yellow
    Write-Host "  1. Visit: https://nodejs.org/" -ForegroundColor White
    Write-Host "  2. Download Node.js 18 LTS (or latest)" -ForegroundColor White
    Write-Host "  3. Run the installer" -ForegroundColor White
    Write-Host "  4. CHECK 'Add to PATH' during installation" -ForegroundColor Magenta
    Write-Host "  5. Restart this terminal" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

# Helper function to test if command exists
function Test-CommandExists {
    param([string]$command)
    $null = Get-Command $command -ErrorAction SilentlyContinue
    return $?
}
