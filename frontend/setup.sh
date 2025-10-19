#!/bin/bash

# EMI Calculator Frontend Setup Script

echo "🚀 Setting up EMI Calculator Frontend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js 16 or higher from https://nodejs.org"
    exit 1
fi

echo "📦 Node.js version: $(node --version)"
echo "📦 npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📥 Installing dependencies..."
npm install

echo ""
echo "✅ Frontend setup complete!"
echo ""
echo "To start the frontend development server, run:"
echo "  ./run.sh"
echo ""

