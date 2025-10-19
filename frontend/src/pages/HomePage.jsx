import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import EMICalculatorForm from '../components/EMICalculatorForm';
import EMIResultCard from '../components/EMIResultCard';
import AmortizationTable from '../components/AmortizationTable';
import EMICharts from '../components/EMICharts';
import LoadingSpinner from '../components/LoadingSpinner';
import { calculateEMI, getAmortizationSchedule } from '../services/api';

const HomePage = () => {
  const [loading, setLoading] = useState(false);
  const [emiResult, setEmiResult] = useState(null);
  const [schedule, setSchedule] = useState(null);
  const [calculationMethod, setCalculationMethod] = useState('reducing');

  const handleCalculate = async (formData) => {
    setLoading(true);
    try {
      // Store calculation method
      setCalculationMethod(formData.calculationMethod);
      
      // Get EMI calculation
      const emiData = await calculateEMI(
        formData.principal,
        formData.annualRate,
        formData.tenureMonths,
        formData.calculationMethod
      );
      setEmiResult(emiData);

      // Get amortization schedule
      const scheduleData = await getAmortizationSchedule(
        formData.principal,
        formData.annualRate,
        formData.tenureMonths,
        formData.calculationMethod
      );
      setSchedule(scheduleData.schedule);

      toast.success('EMI calculated successfully!');
    } catch (error) {
      console.error('Error calculating EMI:', error);
      toast.error('Failed to calculate EMI. Please check your inputs.');
      setEmiResult(null);
      setSchedule(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">EMI Calculator</h1>
        <p className="text-gray-600">Calculate your loan EMI with detailed breakdown and visualizations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <EMICalculatorForm onCalculate={handleCalculate} loading={loading} />
        </div>
        
        <div className="lg:col-span-2">
          {loading ? (
            <LoadingSpinner />
          ) : emiResult ? (
            <EMIResultCard result={emiResult} calculationMethod={calculationMethod} />
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
              <p>Enter loan details and click "Calculate EMI" to see results</p>
            </div>
          )}
        </div>
      </div>

      {schedule && !loading && (
        <>
          <EMICharts result={emiResult} schedule={schedule} />
          <AmortizationTable schedule={schedule} />
        </>
      )}
    </div>
  );
};

export default HomePage;

