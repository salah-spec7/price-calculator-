import React from 'react';
import { Home } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-sm">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Printifile Calculator</h1>
        <p className="ml-4 text-sm text-gray-500">Print Cost Estimator</p>
      </div>
      <a 
        href="https://printifile.com/"
        className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
        title="Back to Homepage"
      >
        <Home size={20} />
        <span>Homepage</span>
      </a>
    </header>
  );
};