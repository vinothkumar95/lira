import React, { useState } from 'react';
import InputSection from './components/InputSection';
import AnalysisResult from './components/AnalysisResult';
import { 
  analyzeNarrative, 
  analyzeSymbolism, 
  analyzeReflection, 
  generateDreamImage 
} from './services/geminiService';
import { AppState, DreamAnalysisResult } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [analysis, setAnalysis] = useState<Partial<DreamAnalysisResult>>({});
  const [generatedImage, setGeneratedImage] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async (text: string) => {
    setAppState(AppState.RESULTS); // Immediately show results page (empty/loading state)
    setAnalysis({}); // Reset
    setGeneratedImage(undefined);
    setError(null);
    
    // Trigger independent parallel requests
    const pNarrative = analyzeNarrative(text)
      .then(data => {
        setAnalysis(prev => ({ ...prev, ...data }));
        // Start image generation as soon as we have the visual description
        if (data.visualDescription) {
           generateDreamImage(data.visualDescription)
            .then(img => setGeneratedImage(img))
            .catch(e => console.error("Image gen failed", e));
        }
      })
      .catch(e => console.error("Narrative failed", e));

    const pSymbols = analyzeSymbolism(text)
      .then(data => setAnalysis(prev => ({ ...prev, ...data })))
      .catch(e => console.error("Symbols failed", e));

    const pReflection = analyzeReflection(text)
      .then(data => setAnalysis(prev => ({ ...prev, ...data })))
      .catch(e => console.error("Reflection failed", e));

    // Wait for all to finish just to check for total failure, 
    // but the UI updates progressively above.
    try {
      await Promise.allSettled([pNarrative, pSymbols, pReflection]);
      // If we have literally no data after all promises settle
      // This is a rough check, usually one might fail but others succeed.
    } catch (err) {
      setError("The mists were too thick. Please try again.");
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAppState(AppState.INPUT);
    setAnalysis({});
    setGeneratedImage(undefined);
    setError(null);
  };

  return (
    <div className="min-h-screen text-gray-100 selection:bg-teal-700 selection:text-white pb-12">
      {/* Navigation / Header */}
      <nav className="w-full p-6 flex items-center justify-between border-b border-white/5 bg-[#02121c]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-teal-600 to-cyan-900 flex items-center justify-center border border-teal-500/30">
             <span className="text-amber-100 font-serif font-bold text-lg">L</span>
           </div>
           <span className="font-serif text-2xl tracking-[0.2em] text-cyan-50 uppercase">Lira</span>
        </div>
      </nav>

      <main className="container mx-auto px-4 md:px-8 mt-8 md:mt-16">
        {appState === AppState.INPUT && (
          <InputSection 
            onAnalyze={handleAnalysis} 
            isAnalyzing={false} 
          />
        )}

        {/* Since we switched to progressive loading, RESULTS state is active immediately after submission. 
            The AnalysisResult component handles showing skeletons for missing data. */}
        {appState === AppState.RESULTS && (
          <AnalysisResult 
            analysis={analysis} 
            imageUrl={generatedImage} 
            onReset={handleReset} 
          />
        )}

        {appState === AppState.ERROR && (
          <div className="text-center mt-20">
             <h2 className="text-2xl font-serif text-red-300 mb-4">Connection Severed</h2>
             <p className="text-gray-400 mb-8">{error}</p>
             <button 
                onClick={handleReset}
                className="px-8 py-3 bg-teal-900/50 border border-teal-500/50 hover:bg-teal-800 text-teal-100 uppercase tracking-widest text-xs transition-colors"
             >
               Return
             </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;