import React from 'react';
import { formatCurrency } from '../utils/formatters';

const EMIResultCard = ({ result }) => {
  if (!result) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">EMI Breakdown</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Monthly EMI</p>
          <p className="text-3xl font-bold text-blue-600">
            {formatCurrency(result.monthly_emi)}
          </p>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Principal Amount</p>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(result.principal)}
          </p>
        </div>

        <div className="bg-red-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Total Interest</p>
          <p className="text-2xl font-bold text-red-600">
            {formatCurrency(result.total_interest)}
          </p>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Total Payment</p>
          <p className="text-2xl font-bold text-purple-600">
            {formatCurrency(result.total_payment)}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Interest Rate</p>
            <p className="font-semibold text-gray-800">{result.annual_rate}% per annum</p>
          </div>
          <div>
            <p className="text-gray-600">Loan Tenure</p>
            <p className="font-semibold text-gray-800">
              {Math.floor(result.tenure_months / 12)} years {result.tenure_months % 12} months
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMIResultCard;

