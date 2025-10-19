import math
from datetime import datetime, timedelta
from dateutil.relativedelta import relativedelta
from typing import List, Tuple, Optional


def calculate_emi_flat_rate(principal: float, annual_rate: float, tenure_months: int) -> float:
    """
    Calculate EMI using flat rate method.
    Interest is calculated on original principal for all months.
    
    Formula:
    Total Interest = (Principal × Annual Rate × Tenure in months) / (12 × 100)
    EMI = (Principal + Total Interest) / Tenure
    """
    total_interest = (principal * annual_rate * tenure_months) / (12 * 100)
    total_payment = principal + total_interest
    return round(total_payment / tenure_months, 2)


def calculate_emi(principal: float, annual_rate: float, tenure_months: int, calculation_method: str = "reducing") -> float:
    """
    Calculate EMI using either reducing balance or flat rate method.
    
    Reducing Balance Formula:
    EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
    where:
    P = Principal loan amount
    r = Monthly interest rate (annual_rate / 12 / 100)
    n = Number of months
    
    Flat Rate Formula:
    EMI = (Principal + Total Interest) / Tenure
    """
    if calculation_method == "flat":
        return calculate_emi_flat_rate(principal, annual_rate, tenure_months)
    
    # Reducing balance method (default)
    if annual_rate == 0:
        return principal / tenure_months
    
    monthly_rate = annual_rate / 12 / 100
    emi = principal * monthly_rate * math.pow(1 + monthly_rate, tenure_months) / \
          (math.pow(1 + monthly_rate, tenure_months) - 1)
    
    return round(emi, 2)


def generate_amortization_schedule(
    principal: float,
    annual_rate: float,
    tenure_months: int,
    start_date: Optional[str] = None,
    calculation_method: str = "reducing"
) -> List[dict]:
    """
    Generate a detailed amortization schedule showing month-by-month breakdown
    """
    monthly_emi = calculate_emi(principal, annual_rate, tenure_months, calculation_method)
    
    # Parse start date if provided
    if start_date:
        current_date = datetime.strptime(start_date, "%Y-%m-%d")
    else:
        current_date = datetime.now()
    
    schedule = []
    
    if calculation_method == "flat":
        # Flat rate: Interest is same each month based on original principal
        total_interest = (principal * annual_rate * tenure_months) / (12 * 100)
        monthly_interest = total_interest / tenure_months
        monthly_principal = principal / tenure_months
        remaining_balance = principal
        
        for month in range(1, tenure_months + 1):
            interest_payment = monthly_interest
            principal_payment = monthly_principal
            
            # Adjust last payment to account for rounding
            if month == tenure_months:
                principal_payment = remaining_balance
            
            monthly_payment = principal_payment + interest_payment
            remaining_balance -= principal_payment
            
            # Ensure remaining balance doesn't go negative due to rounding
            if remaining_balance < 0:
                remaining_balance = 0
            
            payment_date = current_date + relativedelta(months=month-1)
            
            schedule.append({
                "month": month,
                "date": payment_date.strftime("%Y-%m-%d"),
                "payment": round(monthly_payment, 2),
                "principal_payment": round(principal_payment, 2),
                "interest_payment": round(interest_payment, 2),
                "remaining_balance": round(remaining_balance, 2)
            })
    else:
        # Reducing balance method (default)
        monthly_rate = annual_rate / 12 / 100
        remaining_balance = principal
        
        for month in range(1, tenure_months + 1):
            interest_payment = remaining_balance * monthly_rate
            principal_payment = monthly_emi - interest_payment
            
            # Adjust last payment to account for rounding
            if month == tenure_months:
                principal_payment = remaining_balance
                monthly_payment = principal_payment + interest_payment
            else:
                monthly_payment = monthly_emi
            
            remaining_balance -= principal_payment
            
            # Ensure remaining balance doesn't go negative due to rounding
            if remaining_balance < 0:
                remaining_balance = 0
            
            payment_date = current_date + relativedelta(months=month-1)
            
            schedule.append({
                "month": month,
                "date": payment_date.strftime("%Y-%m-%d"),
                "payment": round(monthly_payment, 2),
                "principal_payment": round(principal_payment, 2),
                "interest_payment": round(interest_payment, 2),
                "remaining_balance": round(remaining_balance, 2)
            })
    
    return schedule


def calculate_with_prepayment(
    principal: float,
    annual_rate: float,
    tenure_months: int,
    prepayment_amount: float,
    prepayment_frequency: str,
    prepayment_start_month: int,
    calculation_method: str = "reducing"
) -> Tuple[List[dict], int, float]:
    """
    Calculate amortization schedule with prepayments
    Returns: (schedule, actual_tenure, total_prepayment)
    """
    monthly_emi = calculate_emi(principal, annual_rate, tenure_months, calculation_method)
    
    remaining_balance = principal
    schedule = []
    month = 0
    total_prepayment = 0
    
    if calculation_method == "flat":
        # Flat rate with prepayment: interest is still on original principal, prepayment reduces tenure
        total_interest = (principal * annual_rate * tenure_months) / (12 * 100)
        monthly_interest = total_interest / tenure_months
        monthly_principal = principal / tenure_months
        
        while remaining_balance > 0 and month < tenure_months * 2:  # Safety limit
            month += 1
            
            interest_payment = monthly_interest
            principal_payment = monthly_principal
            
            # Handle prepayment
            prepayment = 0
            if month >= prepayment_start_month:
                if prepayment_frequency == "monthly":
                    prepayment = prepayment_amount
                elif prepayment_frequency == "yearly" and (month - prepayment_start_month) % 12 == 0:
                    prepayment = prepayment_amount
                elif prepayment_frequency == "one-time" and month == prepayment_start_month:
                    prepayment = prepayment_amount
            
            # Apply prepayment to principal
            principal_payment += prepayment
            total_prepayment += prepayment
            
            # Check if this is the last payment
            if principal_payment >= remaining_balance:
                principal_payment = remaining_balance
                monthly_payment = principal_payment + interest_payment
                remaining_balance = 0
            else:
                monthly_payment = principal_payment + interest_payment
                remaining_balance -= principal_payment
            
            schedule.append({
                "month": month,
                "date": None,
                "payment": round(monthly_payment, 2),
                "principal_payment": round(principal_payment, 2),
                "interest_payment": round(interest_payment, 2),
                "remaining_balance": round(remaining_balance, 2)
            })
            
            if remaining_balance <= 0:
                break
    else:
        # Reducing balance method
        monthly_rate = annual_rate / 12 / 100
        
        while remaining_balance > 0 and month < tenure_months * 2:  # Safety limit
            month += 1
            
            interest_payment = remaining_balance * monthly_rate
            principal_payment = monthly_emi - interest_payment
            
            # Handle prepayment
            prepayment = 0
            if month >= prepayment_start_month:
                if prepayment_frequency == "monthly":
                    prepayment = prepayment_amount
                elif prepayment_frequency == "yearly" and (month - prepayment_start_month) % 12 == 0:
                    prepayment = prepayment_amount
                elif prepayment_frequency == "one-time" and month == prepayment_start_month:
                    prepayment = prepayment_amount
            
            # Apply prepayment to principal
            principal_payment += prepayment
            total_prepayment += prepayment
            
            # Check if this is the last payment
            if principal_payment >= remaining_balance:
                principal_payment = remaining_balance
                monthly_payment = principal_payment + interest_payment
                remaining_balance = 0
            else:
                monthly_payment = monthly_emi + prepayment
                remaining_balance -= principal_payment
            
            schedule.append({
                "month": month,
                "date": None,
                "payment": round(monthly_payment, 2),
                "principal_payment": round(principal_payment, 2),
                "interest_payment": round(interest_payment, 2),
                "remaining_balance": round(remaining_balance, 2)
            })
            
            if remaining_balance <= 0:
                break
    
    return schedule, len(schedule), total_prepayment


def compare_loans(scenarios: List[dict]) -> List[dict]:
    """
    Compare multiple loan scenarios
    """
    results = []
    
    for scenario in scenarios:
        calculation_method = scenario.get("calculation_method", "reducing")
        emi = calculate_emi(
            scenario["principal"],
            scenario["annual_rate"],
            scenario["tenure_months"],
            calculation_method
        )
        
        total_payment = emi * scenario["tenure_months"]
        total_interest = total_payment - scenario["principal"]
        
        results.append({
            "name": scenario["name"],
            "monthly_emi": round(emi, 2),
            "total_payment": round(total_payment, 2),
            "total_interest": round(total_interest, 2),
            "principal": scenario["principal"],
            "annual_rate": scenario["annual_rate"],
            "tenure_months": scenario["tenure_months"]
        })
    
    return results

