import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center p-10">
      <div className="w-12 h-12 border-4 border-cyan-200/20 border-t-cyan-500 rounded-full animate-spin"></div>
    </div>
  );
};
