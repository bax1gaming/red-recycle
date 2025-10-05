import React, { useState } from 'react';

interface MaterialInputFormProps {
  onSubmit: (material: string, weight: number) => void;
  isLoading: boolean;
}

export const MaterialInputForm: React.FC<MaterialInputFormProps> = ({ onSubmit, isLoading }) => {
  const [material, setMaterial] = useState<string>('');
  const [weight, setWeight] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!material || !weight) {
      alert("Please enter the debris type and mass.");
      return;
    }
    onSubmit(material, parseFloat(weight));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="material" className="block text-sm font-medium text-gray-300 mb-2">Type of Space Debris</label>
        <input
          type="text"
          id="material"
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
          placeholder="e.g., Titanium alloy from a satellite chassis"
          className="w-full p-3 bg-slate-700/50 border border-slate-600 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white transition"
          required
        />
      </div>

      <div>
        <label htmlFor="weight" className="block text-sm font-medium text-gray-300 mb-2">Mass (kg)</label>
        <input
          type="number"
          id="weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="e.g., 150"
          className="w-full p-3 bg-slate-700/50 border border-slate-600 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white transition"
          required
          min="0.1"
          step="0.1"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center items-center gap-2 text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:ring-cyan-300/50 font-medium rounded-lg text-lg px-5 py-3 transition-all duration-300 ease-in-out disabled:bg-slate-600 disabled:cursor-not-allowed transform hover:scale-105"
      >
        {isLoading ? 'Analyzing...' : 'Analyze'}
      </button>
    </form>
  );
};
