#!/bin/bash

# EMI Calculator Frontend Run Script

echo "🚀 Starting EMI Calculator Frontend..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "❌ Dependencies not installed!"
    echo "Please run ./setup.sh first"
    exit 1
fi

# Start the development server
echo "🌐 Starting development server on http://localhost:5173"
echo "⚡ Vite will automatically open your browser"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev

