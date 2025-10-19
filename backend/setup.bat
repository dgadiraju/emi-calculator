@echo off
REM EMI Calculator Backend Setup Script (Windows)

echo 🚀 Setting up EMI Calculator Backend...

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
) else (
    echo ✅ Virtual environment already exists
)

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo 📥 Installing dependencies...
pip install -r requirements.txt

echo.
echo ✅ Backend setup complete!
echo.
echo To start the backend server, run:
echo   run.bat
echo.
pause

