import React, { useState, useEffect } from 'react';
import { FormControl } from './FormControl';
import { CostDisplay } from './CostDisplay';
import { bannerMaterialOptions } from '../utils/calculatorUtils';
import { bannerPricing } from '../data/pricing';

type BannerMaterial = 
  'Flex' | 'Star Flex' | 'Black Back Flex' | 'Black Back Star Flex' | 'Vinyl' |
  'Black Back Vinyl' | 'Vinyl With Lamination' | 'One Way Vision Print' | 'Transparent Sheet Print' |
  'Backlit Printing' | '3mm Sunboard' | '5mm Sunboard' | '3mm Laminated Sunboard' |
  '5mm Laminated Sunboard' | '3mm Sunpack';

export const BannerCalculator: React.FC = () => {
  const [material, setMaterial] = useState<BannerMaterial>('Flex');
  const [isEco, setIsEco] = useState<boolean>(false);
  const [width, setWidth] = useState<number>(3);
  const [height, setHeight] = useState<number>(5);
  const [quantity, setQuantity] = useState<number>(1);
  
  // Results
  const [totalCost, setTotalCost] = useState<number>(0);

  const calculateResults = () => {
    // Calculate area in square feet
    const area = width * height;
    
    // Get price per square foot based on selected material and eco option
    const priceKey = isEco ? 'eco' : 'standard';
    const pricePerSqFt = bannerPricing[material][priceKey];
    
    // Calculate total cost
    const totalCostCalc = area * pricePerSqFt * quantity;
    setTotalCost(totalCostCalc);
  };

  // Recalculate whenever input values change
  useEffect(() => {
    calculateResults();
  }, [material, isEco, width, height, quantity]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-800">Banner Options</h2>
        
        <FormControl label="Material">
          <select
            value={material}
            onChange={(e) => setMaterial(e.target.value as BannerMaterial)}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {bannerMaterialOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormControl>
        
        <FormControl label="Eco Option">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={isEco}
              onChange={(e) => setIsEco(e.target.checked)}
              className="form-checkbox rounded text-blue-500 focus:ring-blue-500"
            />
            <span>Eco Material</span>
          </label>
        </FormControl>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormControl label="Width (feet)">
            <input
              type="number"
              value={width}
              onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0.1"
              step="0.1"
            />
          </FormControl>
          
          <FormControl label="Height (feet)">
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0.1"
              step="0.1"
            />
          </FormControl>
        </div>
        
        <FormControl label="Quantity">
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="1"
            step="1"
          />
        </FormControl>
      </div>
      
      <div className="flex flex-col justify-center">
        <CostDisplay
          totalCost={totalCost}
          additionalInfo={[
            { label: 'Area', value: `${(width * height).toFixed(2)} sq. ft.` }
          ]}
        />
      </div>
    </div>
  );
};