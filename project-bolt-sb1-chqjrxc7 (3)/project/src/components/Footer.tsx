import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-6">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex justify-center items-center">
          <p className="text-sm text-yellow-400">&copy; {new Date().getFullYear()} Printifile. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};