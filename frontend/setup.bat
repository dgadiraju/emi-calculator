@echo off
REM EMI Calculator Frontend Setup Script (Windows)

echo 🚀 Setting up EMI Calculator Frontend...

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js 16 or higher from https://nodejs.org
    pause
    exit /b 1
)

echo 📦 Node.js version:
node --version
echo 📦 npm version:
npm --version
echo.

REM Install dependencies
echo 📥 Installing dependencies...
npm install

echo.
echo ✅ Frontend setup complete!
echo.
echo To start the frontend development server, run:
echo   run.bat
echo.
pause

