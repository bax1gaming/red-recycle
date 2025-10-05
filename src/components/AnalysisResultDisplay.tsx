import React from 'react';
import type { AnalysisResult } from '../types';
import { PlanetIcon, RoboticArmIcon, ProductsIcon, ImpactIcon, WrenchIcon, RecycleIcon } from './icons';

interface AnalysisResultDisplayProps {
  result: AnalysisResult;
}

const InfoCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700">
        <div className="flex items-center mb-3">
            {icon}
            <h3 className="text-lg font-semibold text-gray-200 ml-3">{title}</h3>
        </div>
        <div className="text-gray-300">{children}</div>
    </div>
);


export const AnalysisResultDisplay: React.FC<AnalysisResultDisplayProps> = ({ result }) => {
  return (
    <div className="bg-slate-800/40 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-xl border border-slate-700 animate-fade-in">
      <div className="flex items-center gap-4 border-b border-cyan-800 pb-4 mb-6">
          <div className="bg-cyan-900/50 p-3 rounded-full">
            <RecycleIcon className="w-8 h-8 text-cyan-300" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-cyan-400">Space Debris Recycling Report</h2>
            <p className="text-gray-400">Based on the information you provided, here is the best path forward.</p>
          </div>
      </div>
      
      <div className="space-y-5">
        <InfoCard title="Optimal Use" icon={<ImpactIcon className="w-6 h-6 text-cyan-400" />}>
            <p className="text-cyan-300 font-semibold">{result.bestUse}</p>
        </InfoCard>

        <InfoCard title="Recycling Process" icon={<RoboticArmIcon className="w-6 h-6 text-gray-400" />}>
            <p>{result.recyclingProcess}</p>
        </InfoCard>

        <InfoCard title="Production Method" icon={<WrenchIcon className="w-6 h-6 text-orange-400" />}>
            <p>{result.productionMethod}</p>
        </InfoCard>
        
        <InfoCard title="Positive Environmental Impact" icon={<PlanetIcon className="w-6 h-6 text-green-400" />}>
            <p>{result.environmentalImpact}</p>
        </InfoCard>
        
        <InfoCard title="Potential Products" icon={<ProductsIcon className="w-6 h-6 text-indigo-400" />}>
            <ul className="list-disc list-inside space-y-1">
                {result.potentialProducts.map((product, index) => (
                    <li key={index}>{product}</li>
                ))}
            </ul>
        </InfoCard>
      </div>
    </div>
  );
};
