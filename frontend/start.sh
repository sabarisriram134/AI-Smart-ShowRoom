#!/bin/bash

# MVP Trans-Logistics Frontend - Quick Start Script

echo ""
echo "================================"
echo "MVP Trans-Logistics Frontend"
echo "Quick Start Guide"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js is installed"
node --version
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm is not installed!"
    exit 1
fi

echo "✓ npm is installed"
npm --version
echo ""

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠ .env file not found!"
    echo "Creating .env from .env.example..."
    cp ".env.example" ".env"
    echo "✓ Created .env file (update with your configuration)"
    echo ""
fi

# Install dependencies
echo "Installing dependencies..."
echo ""
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies!"
    exit 1
fi

echo ""
echo "✓ Dependencies installed successfully"
echo ""
echo "================================"
echo "Starting Development Server"
echo "================================"
echo ""
echo "The application will open at: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the development server
npm start
