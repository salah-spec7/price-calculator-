import React, { useState } from 'react';
import { PaperCalculator } from './PaperCalculator';
import { BannerCalculator } from './BannerCalculator';

type CalculatorType = 'paper' | 'banner';

export const Calculator: React.FC = () => {
  const [calculatorType, setCalculatorType] = useState<CalculatorType>('paper');

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="flex border-b">
        <button
          className={`flex-1 py-4 px-4 text-center font-medium ${
            calculatorType === 'paper'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          } transition-colors duration-200`}
          onClick={() => setCalculatorType('paper')}
        >
          Paper / Sticker
        </button>
        <button
          className={`flex-1 py-4 px-4 text-center font-medium ${
            calculatorType === 'banner'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          } transition-colors duration-200`}
          onClick={() => setCalculatorType('banner')}
        >
          Banner
        </button>
      </div>

      <div className="p-6">
        {calculatorType === 'paper' ? <PaperCalculator /> : <BannerCalculator />}
      </div>
    </div>
  );
};