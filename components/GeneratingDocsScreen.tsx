
import React from 'react';

export const GeneratingDocsScreen: React.FC = () => {
  return (
    <div className="text-center flex flex-col items-center justify-center h-full p-6 animate-fade-in">
        <div className="relative flex justify-center items-center">
            <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-brand-primary"></div>
            <div className="absolute text-white font-bold text-lg">G</div>
        </div>
        <h2 className="text-3xl font-bold text-white mt-8">Analyzing Your Brief...</h2>
        <p className="text-lg text-dark-text-secondary mt-2">
            Our AI is crafting your comprehensive project documents. This may take a moment.
        </p>
    </div>
  );
};
