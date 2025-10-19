from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import (
    EMIRequest, EMIResponse,
    AmortizationRequest, AmortizationResponse, PaymentDetail,
    PrepaymentRequest, PrepaymentComparison,
    LoanComparisonRequest, LoanComparisonResponse, LoanComparisonResult
)
from calculations import (
    calculate_emi,
    generate_amortization_schedule,
    calculate_with_prepayment,
    compare_loans
)

app = FastAPI(
    title="EMI Calculator API",
    description="API for calculating EMI, amortization schedules, and loan comparisons",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "EMI Calculator API",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.post("/api/calculate-emi", response_model=EMIResponse)
def calculate_emi_endpoint(request: EMIRequest):
    """
    Calculate monthly EMI for a loan
    """
    try:
        emi = calculate_emi(request.principal, request.annual_rate, request.tenure_months, request.calculation_method)
        total_payment = emi * request.tenure_months
        total_interest = total_payment - request.principal
        
        return EMIResponse(
            monthly_emi=round(emi, 2),
            total_payment=round(total_payment, 2),
            total_interest=round(total_interest, 2),
            principal=request.principal,
            annual_rate=request.annual_rate,
            tenure_months=request.tenure_months
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/amortization-schedule", response_model=AmortizationResponse)
def amortization_schedule_endpoint(request: AmortizationRequest):
    """
    Generate detailed amortization schedule
    """
    try:
        schedule = generate_amortization_schedule(
            request.principal,
            request.annual_rate,
            request.tenure_months,
            request.start_date,
            request.calculation_method
        )
        
        emi = calculate_emi(request.principal, request.annual_rate, request.tenure_months, request.calculation_method)
        total_payment = sum(payment["payment"] for payment in schedule)
        total_interest = total_payment - request.principal
        
        return AmortizationResponse(
            schedule=[PaymentDetail(**payment) for payment in schedule],
            monthly_emi=round(emi, 2),
            total_payment=round(total_payment, 2),
            total_interest=round(total_interest, 2)
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/calculate-with-prepayment", response_model=PrepaymentComparison)
def calculate_with_prepayment_endpoint(request: PrepaymentRequest):
    """
    Calculate loan schedule with prepayment scenarios
    """
    try:
        # Calculate without prepayment
        schedule_without = generate_amortization_schedule(
            request.principal,
            request.annual_rate,
            request.tenure_months,
            None,
            request.calculation_method
        )
        
        emi_without = calculate_emi(request.principal, request.annual_rate, request.tenure_months, request.calculation_method)
        total_payment_without = sum(p["payment"] for p in schedule_without)
        total_interest_without = total_payment_without - request.principal
        
        # Calculate with prepayment
        schedule_with, actual_tenure, total_prepayment = calculate_with_prepayment(
            request.principal,
            request.annual_rate,
            request.tenure_months,
            request.prepayment_amount,
            request.prepayment_frequency,
            request.prepayment_start_month,
            request.calculation_method
        )
        
        total_payment_with = sum(p["payment"] for p in schedule_with)
        total_interest_with = total_payment_with - request.principal - total_prepayment
        
        interest_saved = total_interest_without - total_interest_with
        tenure_reduced = request.tenure_months - actual_tenure
        
        return PrepaymentComparison(
            without_prepayment=AmortizationResponse(
                schedule=[PaymentDetail(**p) for p in schedule_without],
                monthly_emi=round(emi_without, 2),
                total_payment=round(total_payment_without, 2),
                total_interest=round(total_interest_without, 2)
            ),
            with_prepayment=AmortizationResponse(
                schedule=[PaymentDetail(**p) for p in schedule_with],
                monthly_emi=round(emi_without, 2),  # EMI remains same, prepayment is additional
                total_payment=round(total_payment_with, 2),
                total_interest=round(total_interest_with, 2)
            ),
            interest_saved=round(interest_saved, 2),
            tenure_reduced_months=tenure_reduced,
            total_prepayment=round(total_prepayment, 2)
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/compare-loans", response_model=LoanComparisonResponse)
def compare_loans_endpoint(request: LoanComparisonRequest):
    """
    Compare multiple loan scenarios
    """
    try:
        scenarios = [scenario.model_dump() for scenario in request.scenarios]
        results = compare_loans(scenarios)
        
        # Find best options
        comparisons = [LoanComparisonResult(**result) for result in results]
        best_by_emi = min(comparisons, key=lambda x: x.monthly_emi).name
        best_by_total = min(comparisons, key=lambda x: x.total_payment).name
        
        return LoanComparisonResponse(
            comparisons=comparisons,
            best_by_emi=best_by_emi,
            best_by_total_payment=best_by_total
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

