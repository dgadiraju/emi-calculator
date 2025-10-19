# Quick Start Guide

## 🚀 Super Quick Start (1 command!)

**On macOS/Linux:**
```bash
./start.sh
```

**On Windows:**
```bash
start.bat
```

That's it! This will:
- ✅ Set up everything automatically
- ✅ Start both backend and frontend
- ✅ Open in separate terminal windows

Then just open your browser to: **http://localhost:5173**

---

## Alternative: Manual Setup (5 minutes)

If the automatic script doesn't work for you:

### Step 1: Start Backend (Terminal 1)

**Using script (easier):**
```bash
cd backend
./setup.sh    # First time only
./run.sh
```

**Manual commands:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

✅ Backend running at: http://localhost:8000  
📚 API Docs at: http://localhost:8000/docs

### Step 2: Start Frontend (Terminal 2)

**Using script (easier):**
```bash
cd frontend
./setup.sh    # First time only
./run.sh
```

**Manual commands:**
```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running at: http://localhost:5173

### Step 3: Open Browser

Navigate to: **http://localhost:5173**

---

## Test the Application

### Test 1: Basic EMI Calculator (Home Page)

1. Keep default values or enter:
   - Loan Amount: `1000000` (₹10 lakhs)
   - Interest Rate: `8.5` (8.5% per annum)
   - Tenure: `240` (20 years)
2. Click **Calculate EMI**
3. ✅ You should see:
   - Monthly EMI: ₹8,678
   - Total Interest: ₹10,82,720
   - Amortization table with 240 rows
   - 3 interactive charts

### Test 2: Prepayment Calculator

1. Go to **Prepayment** page (top navigation)
2. Use default values or enter:
   - Loan Amount: `1000000`
   - Interest Rate: `8.5`
   - Tenure: `240`
   - Prepayment Amount: `50000`
   - Frequency: `Yearly`
   - Start Month: `12`
3. Click **Calculate Prepayment Impact**
4. ✅ You should see:
   - Interest saved
   - Tenure reduction
   - Side-by-side comparison

### Test 3: Loan Comparison

1. Go to **Comparison** page
2. Edit the two default scenarios or add more
3. Click **Compare Loans**
4. ✅ You should see:
   - Best options highlighted
   - Comparison table
   - Multiple comparison charts

---

## Common Commands

### Backend

```bash
# Activate virtual environment
source venv/bin/activate

# Run server
uvicorn main:app --reload

# Run on different port
uvicorn main:app --reload --port 8001

# Deactivate virtual environment
deactivate
```

### Frontend

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Troubleshooting

### Backend not starting?
- Make sure Python 3.8+ is installed: `python3 --version`
- Virtual environment activated? Look for `(venv)` in terminal
- Port 8000 busy? Use: `uvicorn main:app --reload --port 8001`

### Frontend not loading?
- Make sure Node.js 16+ is installed: `node --version`
- Dependencies installed? Run `npm install` again
- Backend running? Frontend needs backend API

### API calls failing?
- Check backend is running at http://localhost:8000
- Check browser console for errors (F12)
- Verify CORS settings in `backend/main.py`

---

## Project Structure

```
emi-calculator-1/
├── backend/                 # FastAPI backend
│   ├── main.py             # API routes
│   ├── models.py           # Pydantic models
│   ├── calculations.py     # EMI calculation logic
│   └── requirements.txt    # Python dependencies
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── pages/         # HomePage, PrepaymentPage, ComparisonPage
│   │   ├── components/    # Reusable React components
│   │   ├── services/      # API service
│   │   └── utils/         # Helper functions
│   └── package.json       # Node dependencies
│
└── README.md              # Full documentation
```

---

## Next Steps

- ✅ Application is running successfully
- 📖 Read full documentation in [README.md](README.md)
- 🔧 Customize the application for your needs
- 🚀 Deploy to production when ready

---

**Need Help?** Check the [Troubleshooting section](README.md#troubleshooting) in README.md

