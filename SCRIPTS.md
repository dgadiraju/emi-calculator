# Available Scripts Guide

This document lists all the scripts available to run the EMI Calculator application.

## 📌 Quick Reference

### Run Everything (Easiest)
```bash
./start.sh          # macOS/Linux - Starts both services automatically
start.bat           # Windows - Starts both services automatically
./start-manual.sh   # Shows manual instructions if automatic doesn't work
```

### Backend Only
```bash
cd backend
./setup.sh          # macOS/Linux - Setup (first time)
./run.sh            # macOS/Linux - Run server
setup.bat           # Windows - Setup (first time)
run.bat             # Windows - Run server
```

### Frontend Only
```bash
cd frontend
./setup.sh          # macOS/Linux - Setup (first time)
./run.sh            # macOS/Linux - Run dev server
setup.bat           # Windows - Setup (first time)
run.bat             # Windows - Run dev server
```

---

## Root Level Scripts

### `start.sh` / `start.bat` ⭐ RECOMMENDED
**Purpose:** Start both backend and frontend with one command

**What it does:**
1. Checks if Python and Node.js are installed
2. Sets up backend (creates venv, installs dependencies) - first time only
3. Sets up frontend (installs npm packages) - first time only
4. Opens two terminal windows
5. Starts backend in first window
6. Starts frontend in second window

**Usage:**
```bash
# macOS/Linux
./start.sh

# Windows
start.bat
```

**When to use:** This is the easiest way to start the application, especially for the first time.

---

### `start-manual.sh`
**Purpose:** Show manual startup instructions

**What it does:**
- Displays step-by-step commands to run backend and frontend manually
- Useful when automatic script doesn't work on your system

**Usage:**
```bash
./start-manual.sh
```

**When to use:** When `start.sh` doesn't work or you prefer to start services manually.

---

## Backend Scripts

### `backend/setup.sh` / `backend/setup.bat`
**Purpose:** Set up the backend environment

**What it does:**
1. Creates Python virtual environment (if doesn't exist)
2. Activates virtual environment
3. Installs all Python dependencies from `requirements.txt`

**Usage:**
```bash
# macOS/Linux
cd backend
./setup.sh

# Windows
cd backend
setup.bat
```

**When to use:** 
- First time setup
- After cloning the repository
- After pulling new changes that modify `requirements.txt`

---

### `backend/run.sh` / `backend/run.bat`
**Purpose:** Run the FastAPI backend server

**What it does:**
1. Checks if virtual environment exists
2. Activates virtual environment
3. Starts uvicorn server with auto-reload

**Usage:**
```bash
# macOS/Linux
cd backend
./run.sh

# Windows
cd backend
run.bat
```

**Output:**
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

**When to use:**
- After running setup.sh
- Every time you want to start the backend
- During development (supports hot reload)

---

## Frontend Scripts

### `frontend/setup.sh` / `frontend/setup.bat`
**Purpose:** Set up the frontend environment

**What it does:**
1. Checks if Node.js is installed
2. Displays Node.js and npm versions
3. Installs all npm dependencies from `package.json`

**Usage:**
```bash
# macOS/Linux
cd frontend
./setup.sh

# Windows
cd frontend
setup.bat
```

**When to use:**
- First time setup
- After cloning the repository
- After pulling new changes that modify `package.json`
- If you delete `node_modules` folder

---

### `frontend/run.sh` / `frontend/run.bat`
**Purpose:** Run the Vite development server

**What it does:**
1. Checks if node_modules exists
2. Starts Vite dev server with hot module replacement

**Usage:**
```bash
# macOS/Linux
cd frontend
./run.sh

# Windows
cd frontend
run.bat
```

**Output:**
- Frontend App: http://localhost:5173
- Hot reload enabled for development

**When to use:**
- After running setup.sh
- Every time you want to start the frontend
- During development (supports hot reload)

---

## Typical Workflows

### 🆕 First Time Setup
```bash
# Option 1: Automatic (easiest)
./start.sh

# Option 2: Manual
cd backend && ./setup.sh && cd ..
cd frontend && ./setup.sh && cd ..
# Then use start.sh or run services separately
```

### 🔄 Daily Development
```bash
# Option 1: Both services
./start.sh

# Option 2: Separate terminals
# Terminal 1:
cd backend && ./run.sh

# Terminal 2:
cd frontend && ./run.sh
```

### 🔧 After Pulling Changes
```bash
# If backend dependencies changed
cd backend && ./setup.sh

# If frontend dependencies changed
cd frontend && ./setup.sh
```

### 🧪 Testing Backend Only
```bash
cd backend
./run.sh
# Visit http://localhost:8000/docs to test API
```

### 🎨 Frontend Development Only
```bash
# Make sure backend is running first!
cd frontend
./run.sh
```

---

## Script Permissions

On macOS/Linux, if you get "Permission denied" errors:

```bash
chmod +x start.sh
chmod +x start-manual.sh
chmod +x backend/setup.sh
chmod +x backend/run.sh
chmod +x frontend/setup.sh
chmod +x frontend/run.sh
```

On Windows, scripts should work without additional permissions.

---

## Stopping the Services

### If started with `start.sh` / `start.bat`:
- Press `Ctrl+C` in each terminal window
- Or close the terminal windows

### If started manually:
- Press `Ctrl+C` in the terminal where the service is running

---

## Troubleshooting Scripts

### Script won't run (macOS/Linux)
```bash
# Make scripts executable
chmod +x script-name.sh

# Try running with bash explicitly
bash script-name.sh
```

### Virtual environment issues (Backend)
```bash
# Delete and recreate
cd backend
rm -rf venv
./setup.sh
```

### Node modules issues (Frontend)
```bash
# Delete and reinstall
cd frontend
rm -rf node_modules package-lock.json
./setup.sh
```

### Port already in use
```bash
# Backend (port 8000)
lsof -ti:8000 | xargs kill -9

# Frontend (port 5173)
lsof -ti:5173 | xargs kill -9

# On Windows, use Task Manager to kill processes
```

---

## Manual Commands (No Scripts)

If scripts don't work on your system:

**Backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## Need Help?

- Check [QUICKSTART.md](QUICKSTART.md) for quick setup guide
- Check [README.md](README.md) for full documentation
- Check [Troubleshooting](README.md#troubleshooting) in README

