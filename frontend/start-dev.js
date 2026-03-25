#!/usr/bin/env node

/**
 * MVP Trans-Logistics Frontend - Development Server Startup
 * This script helps you start the development environment
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

console.log('\n================================');
console.log('MVP Trans-Logistics Frontend');
console.log('Development Server Startup');
console.log('================================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

if (!fs.existsSync(envPath)) {
  console.log('⚠️  .env file not found!');
  console.log('Creating .env from .env.example...\n');
  
  try {
    const envExample = fs.readFileSync(envExamplePath, 'utf8');
    fs.writeFileSync(envPath, envExample);
    console.log('✓ Created .env file\n');
    console.log('IMPORTANT: Update your .env file with correct API URLs');
    console.log('- REACT_APP_API_URL: Backend API URL (default: http://localhost:5000/api)');
    console.log('- REACT_APP_AI_ENGINE_URL: AI Engine URL (default: http://localhost:8000)\n');
  } catch (error) {
    console.error('ERROR: Failed to create .env file', error.message);
    process.exit(1);
  }
}

// Check if node_modules exists
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('⚠️  node_modules not found!');
  console.log('Running: npm install\n');
  
  const install = spawn('npm', ['install', '--legacy-peer-deps'], {
    cwd: __dirname,
    stdio: 'inherit'
  });

  install.on('close', (code) => {
    if (code !== 0) {
      console.error('ERROR: Failed to install dependencies');
      process.exit(1);
    }
    startDevelopmentServer();
  });
} else {
  startDevelopmentServer();
}

function startDevelopmentServer() {
  console.log('\n================================');
  console.log('Starting Development Server');
  console.log('================================\n');
  console.log('📍 Application: http://localhost:3000');
  console.log('🛠️  Backend API: http://localhost:5000/api');
  console.log('🤖 AI Engine: http://localhost:8000\n');
  console.log('Press Ctrl+C to stop the server\n');

  const server = spawn('npm', ['start'], {
    cwd: __dirname,
    stdio: 'inherit'
  });

  server.on('close', (code) => {
    if (code !== 0) {
      console.error('\nServer exited with code:', code);
    }
    process.exit(code);
  });

  // Handle Ctrl+C gracefully
  process.on('SIGINT', () => {
    console.log('\n\nStopping development server...');
    server.kill();
    process.exit(0);
  });
}
