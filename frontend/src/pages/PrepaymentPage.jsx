import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import LoadingSpinner from '../components/LoadingSpinner';
import { calculateWithPrepayment } from '../services/api';
import { formatCurrency } from '../utils/formatters';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const COLORS = ['#10b981', '#ef4444', '#3b82f6'];

const PrepaymentPage = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    principal: '1000000',
    annualRate: '8.5',
    tenureMonths: '240',
    prepaymentAmount: '50000',
    prepaymentFrequency: 'yearly',
    prepaymentStartMonth: '12',
    calculationMethod: 'reducing',
  });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const data = await calculateWithPrepayment(
        parseFloat(formData.principal),
        parseFloat(formData.annualRate),
        parseInt(formData.tenureMonths),
        parseFloat(formData.prepaymentAmount),
        formData.prepaymentFrequency,
        parseInt(formData.prepaymentStartMonth),
        formData.calculationMethod
      );
      setResult(data);
      toast.success('Prepayment analysis completed!');
    } catch (error) {
      console.error('Error calculating prepayment:', error);
      toast.error('Failed to calculate prepayment scenario');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Prepayment Calculator</h1>
        <p className="text-gray-600">See how prepayments can reduce your loan tenure and interest</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Loan & Prepayment Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Loan Amount (₹)
              </label>
              <input
                type="number"
                name="principal"
                value={formData.principal}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Annual Interest Rate (%)
              </label>
              <input
                type="number"
                name="annualRate"
                value={formData.annualRate}
                onChange={handleChange}
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Loan Tenure (Months)
              </label>
              <input
                type="number"
                name="tenureMonths"
                value={formData.tenureMonths}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prepayment Amount (₹)
              </label>
              <input
                type="number"
                name="prepaymentAmount"
                value={formData.prepaymentAmount}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prepayment Frequency
              </label>
              <select
                name="prepaymentFrequency"
                value={formData.prepaymentFrequency}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
                <option value="one-time">One-time</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Prepayment from Month
              </label>
              <input
                type="number"
                name="prepaymentStartMonth"
                value={formData.prepaymentStartMonth}
                onChange={handleChange}
                min="1"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="mt-6">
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
            className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Calculating...' : 'Calculate Prepayment Impact'}
          </button>
        </form>
      </div>

      {loading && <LoadingSpinner />}

      {result && !loading && (
        <>
          {/* Savings Card */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow-md p-8 text-white">
            <h2 className="text-3xl font-bold mb-6 text-center">Your Savings with Prepayment</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-lg opacity-90 mb-2">Interest Saved</p>
                <p className="text-4xl font-bold">{formatCurrency(result.interest_saved)}</p>
              </div>
              <div className="text-center">
                <p className="text-lg opacity-90 mb-2">Tenure Reduced</p>
                <p className="text-4xl font-bold">{result.tenure_reduced_months} months</p>
                <p className="text-sm opacity-80 mt-1">
                  ({Math.floor(result.tenure_reduced_months / 12)} years {result.tenure_reduced_months % 12} months)
                </p>
              </div>
              <div className="text-center">
                <p className="text-lg opacity-90 mb-2">Total Prepayment</p>
                <p className="text-4xl font-bold">{formatCurrency(result.total_prepayment)}</p>
              </div>
            </div>
          </div>

          {/* Comparison View */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Without Prepayment</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly EMI</span>
                  <span className="font-semibold">{formatCurrency(result.without_prepayment.monthly_emi)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Interest</span>
                  <span className="font-semibold text-red-600">{formatCurrency(result.without_prepayment.total_interest)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Payment</span>
                  <span className="font-semibold">{formatCurrency(result.without_prepayment.total_payment)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan Duration</span>
                  <span className="font-semibold">{result.without_prepayment.schedule.length} months</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 border-2 border-green-500">
              <h3 className="text-xl font-bold text-gray-800 mb-4">With Prepayment</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly EMI</span>
                  <span className="font-semibold">{formatCurrency(result.with_prepayment.monthly_emi)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Interest</span>
                  <span className="font-semibold text-red-600">{formatCurrency(result.with_prepayment.total_interest)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Payment</span>
                  <span className="font-semibold">{formatCurrency(result.with_prepayment.total_payment)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan Duration</span>
                  <span className="font-semibold text-green-600">{result.with_prepayment.schedule.length} months</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Visual Comparison</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Interest Comparison */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                  Interest Comparison
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={[
                      {
                        name: 'Without Prepayment',
                        Interest: result.without_prepayment.total_interest,
                      },
                      {
                        name: 'With Prepayment',
                        Interest: result.with_prepayment.total_interest,
                      },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="Interest" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Total Payment Comparison */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                  Total Payment Comparison
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={[
                      {
                        name: 'Without Prepayment',
                        'Total Payment': result.without_prepayment.total_payment,
                      },
                      {
                        name: 'With Prepayment',
                        'Total Payment': result.with_prepayment.total_payment,
                      },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="Total Payment" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PrepaymentPage;

