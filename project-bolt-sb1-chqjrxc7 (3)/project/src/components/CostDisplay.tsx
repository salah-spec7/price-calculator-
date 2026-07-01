import React from 'react';

interface AdditionalInfo {
  label: string;
  value: string;
}

interface CostDisplayProps {
  totalCost: number;
  additionalInfo?: AdditionalInfo[];
}

export const CostDisplay: React.FC<CostDisplayProps> = ({ 
  totalCost, 
  additionalInfo = [] 
}) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg shadow-md p-6 transform transition-all duration-300 hover:scale-105">
      <h3 className="text-lg font-medium text-gray-700 mb-4">Cost Estimate</h3>
      
      <div className="text-center mb-6">
        <p className="text-4xl font-bold text-blue-700">₹ {totalCost.toFixed(2)}</p>
        <p className="text-sm text-gray-500 mt-1">Total Cost</p>
      </div>
      
      {additionalInfo.length > 0 && (
        <div className="space-y-2 border-t pt-4">
          {additionalInfo.map((info, index) => (
            <div key={index} className="flex justify-between">
              <span className="text-gray-600">{info.label}:</span>
              <span className="font-medium">{info.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};