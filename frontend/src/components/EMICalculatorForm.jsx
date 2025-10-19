import React, { useState } from 'react';

const EMICalculatorForm = ({ onCalculate, loading }) => {
  const [formData, setFormData] = useState({
    principal: '1000000',
    annualRate: '8.5',
    tenureMonths: '240',
    calculationMethod: 'reducing',
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.principal || parseFloat(formData.principal) <= 0) {
      newErrors.principal = 'Loan amount must be greater than 0';
    }
    
    if (!formData.annualRate || parseFloat(formData.annualRate) <= 0 || parseFloat(formData.annualRate) > 100) {
      newErrors.annualRate = 'Interest rate must be between 0 and 100';
    }
    
    if (!formData.tenureMonths || parseInt(formData.tenureMonths) <= 0) {
      newErrors.tenureMonths = 'Tenure must be greater than 0';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onCalculate({
        principal: parseFloat(formData.principal),
        annualRate: parseFloat(formData.annualRate),
        tenureMonths: parseInt(formData.tenureMonths),
        calculationMethod: formData.calculationMethod,
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const tenureYears = Math.floor(formData.tenureMonths / 12);
  const tenureRemainingMonths = formData.tenureMonths % 12;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Calculate EMI</h2>
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label htmlFor="principal" className="block text-sm font-medium text-gray-700 mb-1">
              Loan Amount (₹)
            </label>
            <input
              type="number"
              id="principal"
              name="principal"
              value={formData.principal}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.principal ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter loan amount"
            />
            {errors.principal && (
              <p className="mt-1 text-sm text-red-600">{errors.principal}</p>
            )}
          </div>

          <div>
            <label htmlFor="annualRate" className="block text-sm font-medium text-gray-700 mb-1">
              Annual Interest Rate (%)
            </label>
            <input
              type="number"
              id="annualRate"
              name="annualRate"
              value={formData.annualRate}
              onChange={handleChange}
              step="0.01"
              className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.annualRate ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter interest rate"
            />
            {errors.annualRate && (
              <p className="mt-1 text-sm text-red-600">{errors.annualRate}</p>
            )}
          </div>

          <div>
            <label htmlFor="tenureMonths" className="block text-sm font-medium text-gray-700 mb-1">
              Loan Tenure (Months)
            </label>
            <input
              type="number"
              id="tenureMonths"
              name="tenureMonths"
              value={formData.tenureMonths}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.tenureMonths ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter tenure in months"
            />
            {errors.tenureMonths && (
              <p className="mt-1 text-sm text-red-600">{errors.tenureMonths}</p>
            )}
            {formData.tenureMonths > 0 && (
              <p className="mt-1 text-sm text-gray-500">
                {tenureYears > 0 && `${tenureYears} ${tenureYears === 1 ? 'year' : 'years'}`}
                {tenureYears > 0 && tenureRemainingMonths > 0 && ' and '}
                {tenureRemainingMonths > 0 && `${tenureRemainingMonths} ${tenureRemainingMonths === 1 ? 'month' : 'months'}`}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Calculation Method
            </label>
            <div className="flex gap-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="calculationMethod"
                  value="reducing"
                  checked={formData.calculationMethod === 'reducing'}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Reducing Balance</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="calculationMethod"
                  value="flat"
                  checked={formData.calculationMethod === 'flat'}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Flat Rate</span>
              </label>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              {formData.calculationMethod === 'reducing' 
                ? 'Interest calculated on outstanding balance (most common)'
                : 'Interest calculated on original principal (higher total interest)'}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Calculating...' : 'Calculate EMI'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EMICalculatorForm;

