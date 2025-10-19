import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const calculateEMI = async (principal, annualRate, tenureMonths, calculationMethod = 'reducing') => {
  const response = await api.post('/api/calculate-emi', {
    principal,
    annual_rate: annualRate,
    tenure_months: tenureMonths,
    calculation_method: calculationMethod,
  });
  return response.data;
};

export const getAmortizationSchedule = async (principal, annualRate, tenureMonths, calculationMethod = 'reducing', startDate = null) => {
  const response = await api.post('/api/amortization-schedule', {
    principal,
    annual_rate: annualRate,
    tenure_months: tenureMonths,
    calculation_method: calculationMethod,
    start_date: startDate,
  });
  return response.data;
};

export const calculateWithPrepayment = async (
  principal,
  annualRate,
  tenureMonths,
  prepaymentAmount,
  prepaymentFrequency,
  prepaymentStartMonth,
  calculationMethod = 'reducing'
) => {
  const response = await api.post('/api/calculate-with-prepayment', {
    principal,
    annual_rate: annualRate,
    tenure_months: tenureMonths,
    prepayment_amount: prepaymentAmount,
    prepayment_frequency: prepaymentFrequency,
    prepayment_start_month: prepaymentStartMonth,
    calculation_method: calculationMethod,
  });
  return response.data;
};

export const compareLoans = async (scenarios) => {
  const response = await api.post('/api/compare-loans', {
    scenarios: scenarios.map(s => ({
      name: s.name,
      principal: s.principal,
      annual_rate: s.annualRate,
      tenure_months: s.tenureMonths,
      calculation_method: s.calculationMethod || 'reducing',
    })),
  });
  return response.data;
};

export default api;

