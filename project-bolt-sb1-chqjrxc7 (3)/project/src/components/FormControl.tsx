import React, { ReactNode } from 'react';

interface FormControlProps {
  label: string;
  children: ReactNode;
}

export const FormControl: React.FC<FormControlProps> = ({ label, children }) => {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {children}
    </div>
  );
};