
import React, { useState, useCallback } from 'react';
import { SymptomInputForm } from './components/SymptomInputForm';
import { PredictionResult } from './components/PredictionResult';
import { Loader } from './components/Loader';
import { getDiseasePrediction } from './services/geminiService';
import type { Prediction, FormData } from './types';
import { CowIcon } from './components/icons/CowIcon';

const App: React.FC = () => {
  const [predictions, setPredictions] = useState<Prediction[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState<boolean>(true);

  const handleAnalysis = useCallback(async (formData: FormData) => {
    setIsLoading(true);
    setError(null);
    setPredictions(null);
    setShowWelcome(false);

    try {
      const results = await getDiseasePrediction(formData);
      setPredictions(results);
    } catch (err) {
      console.error(err);
      setError('An error occurred while analyzing the symptoms. The AI model may be overloaded. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-brand-cream text-brand-dark-brown font-sans">
      <header className="bg-brand-green shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-center">
          <CowIcon className="h-10 w-10 text-white mr-4" />
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
            Cattle Disease AI Predictor
          </h1>
        </div>
      </header>
      
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 md:p-8 border border-brand-brown">
            <SymptomInputForm onAnalyze={handleAnalysis} isSubmitting={isLoading} />
          </div>
          
          <div className="mt-8">
            {isLoading && <Loader />}
            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg" role="alert">
                <p className="font-bold">Error</p>
                <p>{error}</p>
              </div>
            )}
            {predictions && <PredictionResult predictions={predictions} />}
            {showWelcome && (
                <div className="text-center p-8 bg-white/50 rounded-lg border border-brand-brown">
                    <h2 className="text-2xl font-semibold text-brand-green mb-4">Welcome to the AI-Powered Cattle Health Assistant</h2>
                    <p className="text-brand-dark-brown max-w-2xl mx-auto">
                        Enter the symptoms and vital signs of your cattle in the form above. You can also upload an image of the affected area. Our advanced AI will analyze the information to provide a list of potential diseases and recommended actions.
                    </p>
                    <p className="text-sm text-gray-500 mt-6 font-semibold">
                        Disclaimer: This tool provides preliminary suggestions and is not a substitute for professional veterinary diagnosis. Always consult a qualified veterinarian for any health concerns.
                    </p>
                </div>
            )}
          </div>
        </div>
      </main>

      <footer className="text-center py-4 text-brand-dark-brown/70 text-sm">
        <p>&copy; {new Date().getFullYear()} Cattle Disease AI Predictor. For informational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
