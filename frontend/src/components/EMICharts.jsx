import React from 'react';
import {
  PieChart, Pie, Cell, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { formatCurrency } from '../utils/formatters';

const COLORS = ['#10b981', '#ef4444'];

const EMICharts = ({ result, schedule }) => {
  if (!result || !schedule) return null;

  // Pie chart data - Principal vs Interest
  const pieData = [
    { name: 'Principal', value: result.principal },
    { name: 'Interest', value: result.total_interest },
  ];

  // Year-wise payment distribution
  const yearlyData = [];
  let currentYear = 1;
  let yearPrincipal = 0;
  let yearInterest = 0;

  schedule.forEach((item, index) => {
    yearPrincipal += item.principal_payment;
    yearInterest += item.interest_payment;

    if ((index + 1) % 12 === 0 || index === schedule.length - 1) {
      yearlyData.push({
        year: `Year ${currentYear}`,
        Principal: Math.round(yearPrincipal),
        Interest: Math.round(yearInterest),
      });
      currentYear++;
      yearPrincipal = 0;
      yearInterest = 0;
    }
  });

  // Outstanding balance over time (every 12 months)
  const balanceData = schedule
    .filter((_, index) => index % 12 === 0 || index === schedule.length - 1)
    .map((item) => ({
      month: item.month,
      balance: Math.round(item.remaining_balance),
    }));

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
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Visual Analysis</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
            Principal vs Interest Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
            Year-wise Payment Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="Principal" fill="#10b981" />
              <Bar dataKey="Interest" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
            Outstanding Balance Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={balanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" label={{ value: 'Month', position: 'insideBottom', offset: -5 }} />
              <YAxis label={{ value: 'Balance (₹)', angle: -90, position: 'insideLeft' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={2} name="Outstanding Balance" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default EMICharts;

