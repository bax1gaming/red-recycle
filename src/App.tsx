import React, { useState, useCallback } from 'react';
import { MaterialInputForm } from './components/MaterialInputForm';
import { AnalysisResultDisplay } from './components/AnalysisResultDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { RecycleIcon } from './components/icons';
import { getRecyclingSuggestion } from './services/geminiService';
import type { AnalysisResult } from './types';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async (material: string, weight: number) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await getRecyclingSuggestion(material, weight);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred while analyzing the debris. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#0c0c1d] font-sans text-gray-200">
      <main className="container mx-auto px-4 py-8">
        <header className="text-center mb-10">
          <div className="flex justify-center items-center gap-4 mb-4">
            <RecycleIcon className="w-12 h-12 text-cyan-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-100">Space Debris Recycling Advisor</h1>
          </div>
          <p className="text-lg text-gray-400">
            Enter the type of space debris and its mass to get an in-orbit recycling analysis
          </p>
        </header>

        <div className="max-w-2xl mx-auto bg-slate-800/30 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 border border-slate-700">
          <MaterialInputForm onSubmit={handleAnalyze} isLoading={isLoading} />
        </div>

        <div className="mt-10 max-w-3xl mx-auto">
          {isLoading && <LoadingSpinner />}
          {error && (
            <div className="bg-red-900/50 border-l-4 border-red-500 text-red-300 p-4 rounded-lg shadow-md" role="alert">
              <p className="font-bold">Error!</p>
              <p>{error}</p>
            </div>
          )}
          {analysisResult && <AnalysisResultDisplay result={analysisResult} />}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Developed with the Gemini API in a zero-gravity environment</p>
      </footer>
    </div>
  );
};

export default App;
