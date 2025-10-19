import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import LoadingSpinner from '../components/LoadingSpinner';
import { compareLoans } from '../services/api';
import { formatCurrency } from '../utils/formatters';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const ComparisonPage = () => {
  const [loading, setLoading] = useState(false);
  const [scenarios, setScenarios] = useState([
    { name: 'Loan 1', principal: '1000000', annualRate: '8.5', tenureMonths: '240', calculationMethod: 'reducing' },
    { name: 'Loan 2', principal: '1000000', annualRate: '9.0', tenureMonths: '180', calculationMethod: 'reducing' },
  ]);
  const [result, setResult] = useState(null);

  const handleAddScenario = () => {
    if (scenarios.length >= 5) {
      toast.error('Maximum 5 scenarios allowed');
      return;
    }
    setScenarios([
      ...scenarios,
      {
        name: `Loan ${scenarios.length + 1}`,
        principal: '1000000',
        annualRate: '8.5',
        tenureMonths: '240',
        calculationMethod: 'reducing'
      }
    ]);
  };

  const handleRemoveScenario = (index) => {
    if (scenarios.length <= 2) {
      toast.error('Minimum 2 scenarios required for comparison');
      return;
    }
    const newScenarios = scenarios.filter((_, i) => i !== index);
    setScenarios(newScenarios);
  };

  const handleScenarioChange = (index, field, value) => {
    const newScenarios = [...scenarios];
    newScenarios[index][field] = value;
    setScenarios(newScenarios);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await compareLoans(scenarios);
      setResult(data);
      toast.success('Loan comparison completed!');
    } catch (error) {
      console.error('Error comparing loans:', error);
      toast.error('Failed to compare loans');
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

  const getChartData = () => {
    if (!result) return [];
    return result.comparisons.map(comp => ({
      name: comp.name,
      'Monthly EMI': comp.monthly_emi,
      'Total Interest': comp.total_interest,
      'Total Payment': comp.total_payment,
    }));
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Loan Comparison</h1>
        <p className="text-gray-600">Compare multiple loan scenarios to find the best option</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Loan Scenarios</h2>
          <button
            type="button"
            onClick={handleAddScenario}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
          >
            + Add Scenario
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {scenarios.map((scenario, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <input
                    type="text"
                    value={scenario.name}
                    onChange={(e) => handleScenarioChange(index, 'name', e.target.value)}
                    className="text-lg font-semibold text-gray-800 border-b border-transparent hover:border-gray-300 focus:border-blue-500 outline-none px-2 py-1"
                  />
                  {scenarios.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveScenario(index)}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Loan Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={scenario.principal}
                      onChange={(e) => handleScenarioChange(index, 'principal', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Interest Rate (%)
                    </label>
                    <input
                      type="number"
                      value={scenario.annualRate}
                      onChange={(e) => handleScenarioChange(index, 'annualRate', e.target.value)}
                      step="0.01"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tenure (Months)
                    </label>
                    <input
                      type="number"
                      value={scenario.tenureMonths}
                      onChange={(e) => handleScenarioChange(index, 'tenureMonths', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Calculation Method
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name={`calculationMethod-${index}`}
                        value="reducing"
                        checked={scenario.calculationMethod === 'reducing'}
                        onChange={(e) => handleScenarioChange(index, 'calculationMethod', e.target.value)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Reducing Balance</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name={`calculationMethod-${index}`}
                        value="flat"
                        checked={scenario.calculationMethod === 'flat'}
                        onChange={(e) => handleScenarioChange(index, 'calculationMethod', e.target.value)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Flat Rate</span>
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Comparing...' : 'Compare Loans'}
          </button>
        </form>
      </div>

      {loading && <LoadingSpinner />}

      {result && !loading && (
        <>
          {/* Best Options Card */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-md p-8 text-white">
            <h2 className="text-3xl font-bold mb-6 text-center">Recommended Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <p className="text-lg opacity-90 mb-2">Best by Monthly EMI</p>
                <p className="text-4xl font-bold">{result.best_by_emi}</p>
              </div>
              <div className="text-center">
                <p className="text-lg opacity-90 mb-2">Best by Total Payment</p>
                <p className="text-4xl font-bold">{result.best_by_total_payment}</p>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Detailed Comparison</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Loan
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Principal
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rate (%)
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tenure
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Monthly EMI
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Interest
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Payment
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {result.comparisons.map((loan, index) => {
                    const isBestEMI = loan.name === result.best_by_emi;
                    const isBestTotal = loan.name === result.best_by_total_payment;
                    const rowClass = isBestEMI || isBestTotal ? 'bg-green-50' : '';

                    return (
                      <tr key={index} className={`hover:bg-gray-50 ${rowClass}`}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <span className="text-sm font-medium text-gray-900">{loan.name}</span>
                            {(isBestEMI || isBestTotal) && (
                              <span className="ml-2 px-2 py-1 text-xs bg-green-600 text-white rounded-full">
                                Best
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                          {formatCurrency(loan.principal)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                          {loan.annual_rate}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                          {loan.tenure_months}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-600 text-right">
                          {formatCurrency(loan.monthly_emi)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 text-right">
                          {formatCurrency(loan.total_interest)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 text-right">
                          {formatCurrency(loan.total_payment)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Comparison Charts */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Visual Comparison</h2>
            
            <div className="space-y-8">
              {/* Monthly EMI Comparison */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                  Monthly EMI Comparison
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="Monthly EMI" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Total Interest Comparison */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                  Total Interest Comparison
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="Total Interest" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Total Payment Comparison */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                  Total Payment Comparison
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="Total Payment" fill="#8b5cf6" />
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

export default ComparisonPage;

