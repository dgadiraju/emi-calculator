from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import date


class EMIRequest(BaseModel):
    principal: float = Field(..., gt=0, description="Principal loan amount")
    annual_rate: float = Field(..., gt=0, le=100, description="Annual interest rate in percentage")
    tenure_months: int = Field(..., gt=0, description="Loan tenure in months")
    calculation_method: str = Field(default="reducing", description="reducing or flat")


class EMIResponse(BaseModel):
    monthly_emi: float
    total_payment: float
    total_interest: float
    principal: float
    annual_rate: float
    tenure_months: int


class AmortizationRequest(BaseModel):
    principal: float = Field(..., gt=0)
    annual_rate: float = Field(..., gt=0, le=100)
    tenure_months: int = Field(..., gt=0)
    start_date: Optional[str] = None
    calculation_method: str = Field(default="reducing", description="reducing or flat")


class PaymentDetail(BaseModel):
    month: int
    date: Optional[str]
    payment: float
    principal_payment: float
    interest_payment: float
    remaining_balance: float


class AmortizationResponse(BaseModel):
    schedule: List[PaymentDetail]
    monthly_emi: float
    total_payment: float
    total_interest: float


class PrepaymentRequest(BaseModel):
    principal: float = Field(..., gt=0)
    annual_rate: float = Field(..., gt=0, le=100)
    tenure_months: int = Field(..., gt=0)
    prepayment_amount: float = Field(..., ge=0)
    prepayment_frequency: str = Field(..., description="yearly, monthly, or one-time")
    prepayment_start_month: int = Field(..., gt=0)
    calculation_method: str = Field(default="reducing", description="reducing or flat")


class PrepaymentComparison(BaseModel):
    without_prepayment: AmortizationResponse
    with_prepayment: AmortizationResponse
    interest_saved: float
    tenure_reduced_months: int
    total_prepayment: float


class LoanScenario(BaseModel):
    name: str = Field(..., description="Name for this loan scenario")
    principal: float = Field(..., gt=0)
    annual_rate: float = Field(..., gt=0, le=100)
    tenure_months: int = Field(..., gt=0)
    calculation_method: str = Field(default="reducing", description="reducing or flat")


class LoanComparisonRequest(BaseModel):
    scenarios: List[LoanScenario] = Field(..., min_length=2, max_length=5)


class LoanComparisonResult(BaseModel):
    name: str
    monthly_emi: float
    total_payment: float
    total_interest: float
    principal: float
    annual_rate: float
    tenure_months: int


class LoanComparisonResponse(BaseModel):
    comparisons: List[LoanComparisonResult]
    best_by_emi: str
    best_by_total_payment: str

