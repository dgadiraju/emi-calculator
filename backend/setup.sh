#!/bin/bash

# EMI Calculator Backend Setup Script

echo "🚀 Setting up EMI Calculator Backend..."
echo ""

# Check Python version
PYTHON_VERSION=$(python3 --version 2>&1 | grep -o '[0-9]\+\.[0-9]\+')
echo "📦 Python version: $(python3 --version)"

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
else
    echo "✅ Virtual environment already exists"
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Upgrade pip
echo "⬆️  Upgrading pip..."
pip install --upgrade pip -q

# Install dependencies
echo "📥 Installing dependencies (this may take a minute)..."
pip install -r requirements.txt

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Backend setup complete!"
    echo ""
    echo "To start the backend server, run:"
    echo "  ./run.sh"
    echo ""
else
    echo ""
    echo "❌ Setup failed! Check the error messages above."
    echo ""
    exit 1
fi

