@echo off
REM EMI Calculator Frontend Run Script (Windows)

echo 🚀 Starting EMI Calculator Frontend...

REM Check if node_modules exists
if not exist "node_modules" (
    echo ❌ Dependencies not installed!
    echo Please run setup.bat first
    pause
    exit /b 1
)

REM Start the development server
echo 🌐 Starting development server on http://localhost:5173
echo ⚡ Vite will automatically open your browser
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev

