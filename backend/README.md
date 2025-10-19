# EMI Calculator - Backend

FastAPI backend for the EMI Calculator application.

## Quick Start

### Setup (First Time)
```bash
./setup.sh
```

### Run Server
```bash
./run.sh
```

The server will be available at:
- **API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs (Interactive Swagger UI)

## Manual Setup

If the scripts don't work:

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install --upgrade pip
pip install -r requirements.txt

# Run server
uvicorn main:app --reload
```

## Requirements

- Python 3.8 or higher (Python 3.13+ supported)
- pip

## API Endpoints

1. **POST /api/calculate-emi**
   - Calculate monthly EMI
   - Input: `principal`, `annual_rate`, `tenure_months`

2. **POST /api/amortization-schedule**
   - Generate payment schedule
   - Input: `principal`, `annual_rate`, `tenure_months`, `start_date` (optional)

3. **POST /api/calculate-with-prepayment**
   - Calculate with prepayment
   - Input: loan details + prepayment options

4. **POST /api/compare-loans**
   - Compare multiple loans
   - Input: Array of loan scenarios

## Testing

Visit http://localhost:8000/docs for interactive API documentation where you can test all endpoints.

## Troubleshooting

### Port 8000 already in use
```bash
# Find and kill process
lsof -ti:8000 | xargs kill -9

# Or run on different port
uvicorn main:app --reload --port 8001
```

### Dependencies won't install
```bash
# Delete venv and start fresh
rm -rf venv
./setup.sh
```

### Python 3.13 compatibility
The requirements.txt has been updated to support Python 3.13. If you're using an older Python version and face issues, you may need older package versions.

