#!/bin/bash

# EMI Calculator - Start Both Backend and Frontend

echo "🚀 EMI Calculator Startup Script"
echo "=================================="
echo ""

# Function to check if a command exists
command_exists() {
    command -v "$1" &> /dev/null
}

# Check prerequisites
echo "Checking prerequisites..."

if ! command_exists python3; then
    echo "❌ Python 3 is not installed!"
    echo "Please install Python 3.8 or higher"
    exit 1
fi

if ! command_exists node; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js 16 or higher"
    exit 1
fi

echo "✅ Python 3 found: $(python3 --version)"
echo "✅ Node.js found: $(node --version)"
echo ""

# Setup backend if needed
if [ ! -d "backend/venv" ]; then
    echo "📦 Setting up backend for the first time..."
    cd backend && ./setup.sh && cd ..
    echo ""
fi

# Setup frontend if needed
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Setting up frontend for the first time..."
    cd frontend && ./setup.sh && cd ..
    echo ""
fi

echo "=================================="
echo "🎯 Starting EMI Calculator Application"
echo "=================================="
echo ""
echo "This will open TWO terminal windows:"
echo "  1️⃣  Backend API (http://localhost:8000)"
echo "  2️⃣  Frontend App (http://localhost:5173)"
echo ""
echo "Press Ctrl+C in each window to stop the servers"
echo ""
echo "Starting in 3 seconds..."
sleep 3

# Detect terminal and open new windows
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS - use Terminal or iTerm2
    if command_exists osascript; then
        # Backend in new Terminal window
        osascript -e 'tell application "Terminal" to do script "cd '"$(pwd)"'/backend && ./run.sh"'
        
        # Wait a bit for backend to start
        sleep 2
        
        # Frontend in new Terminal window
        osascript -e 'tell application "Terminal" to do script "cd '"$(pwd)"'/frontend && ./run.sh"'
        
        echo ""
        echo "✅ Backend and Frontend started in separate Terminal windows!"
        echo ""
        echo "📚 Backend API: http://localhost:8000"
        echo "📚 API Docs: http://localhost:8000/docs"
        echo "🌐 Frontend: http://localhost:5173"
        echo ""
    else
        echo "⚠️  Could not open new terminal windows automatically."
        echo ""
        echo "Please open two terminal windows and run:"
        echo ""
        echo "Terminal 1:"
        echo "  cd backend && ./run.sh"
        echo ""
        echo "Terminal 2:"
        echo "  cd frontend && ./run.sh"
    fi
else
    # Linux or other Unix
    echo "⚠️  Automatic terminal opening is not configured for your OS."
    echo ""
    echo "Please open two terminal windows and run:"
    echo ""
    echo "Terminal 1:"
    echo "  cd backend && ./run.sh"
    echo ""
    echo "Terminal 2:"
    echo "  cd frontend && ./run.sh"
fi

