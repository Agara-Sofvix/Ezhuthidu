import React from 'react';

interface SeoGridProps {
  children: React.ReactNode;
}

const SeoGrid: React.FC<SeoGridProps> = ({ children }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 mb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
      {children}
    </div>
  );
};

export default SeoGrid;
