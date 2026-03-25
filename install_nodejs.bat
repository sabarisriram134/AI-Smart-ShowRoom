@echo off
REM SmartShowroom - Node.js Installation Script for Windows
REM This script attempts to install Node.js using multiple methods

setlocal enabledelayedexpansion

cls
color 0A
echo.
echo ============================================================
echo   SmartShowroom - Node.js Installation
echo ============================================================
echo.

REM Method 1: Check if already installed
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [SUCCESS] Node.js is already installed
    node --version
    npm --version
    echo.
    pause
    exit /b 0
)

echo [INFO] Node.js not found. Attempting installation...
echo.

REM Method 2: Try winget
echo [INFO] Attempting installation via Windows Package Manager...
winget install OpenJS.NodeJS -e --accept-source-agreements --accept-package-agreements
if %errorlevel% equ 0 (
    echo [SUCCESS] Node.js installed successfully
    goto verify_installation
)

REM Method 3: Try Chocolatey
where choco >nul 2>&1
if %errorlevel% equ 0 (
    echo [INFO] Attempting installation via Chocolatey...
    choco install nodejs -y
    if !errorlevel! equ 0 (
        echo [SUCCESS] Node.js installed via Chocolatey
        goto verify_installation
    )
)

REM Method 4: Direct download
echo [INFO] Attempting direct download from nodejs.org...
echo [INFO] Downloading Node.js 18 LTS...

REM Create temp directory
if not exist "%TEMP%\nodejs-setup" mkdir "%TEMP%\nodejs-setup"

REM Download using PowerShell
powershell -Command ^
  "$ProgressPreference = 'SilentlyContinue'; ^
   $url = 'https://nodejs.org/dist/v18.19.0/node-v18.19.0-x64.msi'; ^
   $dest = '%TEMP%\nodejs-setup\node-installer.msi'; ^
   try { ^
     Invoke-WebRequest -Uri $url -OutFile $dest; ^
     Write-Host '[SUCCESS] Downloaded' -ForegroundColor Green; ^
     exit 0 ^
   } catch { ^
     Write-Host '[ERROR] Download failed' -ForegroundColor Red; ^
     exit 1 ^
   }"

if %errorlevel% equ 0 (
    echo [INFO] Installation may require administrator privileges...
    echo [INFO] Starting installer...
    "%TEMP%\nodejs-setup\node-installer.msi" /quiet /norestart
    timeout /t 10 /nobreak
    goto verify_installation
) else (
    echo [ERROR] Download failed
    echo.
    echo Please download Node.js manually from:
    echo   https://nodejs.org/
    echo.
    echo Then run the installer with "Add to PATH" option enabled
    echo.
    pause
    exit /b 1
)

:verify_installation
echo.
echo [INFO] Verifying installation...
timeout /t 5 /nobreak

REM Refresh PATH
for /f "tokens=2*" %%a in ('reg query HKCU\Environment /v PATH') do set "user_path=%%b"
for /f "tokens=2*" %%a in ('reg query HKLM\SYSTEM\CurrentControlSet\Control\Session" Manager\Environment /v PATH') do set "system_path=%%b"
set PATH=%system_path%;%user_path%

node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo.
    echo [SUCCESS] Node.js installation verified!
    echo.
    node --version
    npm --version
    echo.
    pause
    exit /b 0
) else (
    echo.
    echo [ERROR] Node.js still not found after installation
    echo.
    echo Possible solutions:
    echo   1. Close and reopen this terminal
    echo   2. Restart your computer
    echo   3. Install Node.js manually from https://nodejs.org/
    echo.
    pause
    exit /b 1
)
