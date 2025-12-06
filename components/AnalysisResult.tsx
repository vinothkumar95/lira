import React from 'react';
import { DreamAnalysisResult } from '../types';
import EmotionChart from './EmotionChart';

interface AnalysisResultProps {
  analysis: Partial<DreamAnalysisResult>;
  imageUrl?: string;
  onReset: () => void;
}

// Magical Skeleton Loader Component
const CardSkeleton: React.FC<{ height?: string; label?: string }> = ({ height = "h-40", label }) => (
  <div className={`glass-panel rounded-xl p-6 ${height} flex flex-col items-center justify-center relative overflow-hidden border-teal-900/30`}>
    <div className="absolute inset-0 magic-shimmer opacity-20"></div>
    <div className="w-8 h-8 rounded-full border border-teal-500/30 flex items-center justify-center animate-spin-slow mb-3 relative z-10">
       <div className="w-1 h-1 bg-amber-400 rounded-full shadow-[0_0_10px_#fbbf24]"></div>
    </div>
    {label && <p className="text-xs text-teal-500/50 uppercase tracking-widest font-serif animate-pulse">{label}</p>}
  </div>
);

const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis, imageUrl, onReset }) => {
  return (
    <div className="max-w-6xl mx-auto pb-20 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-end mb-12 border-b border-teal-900/30 pb-4">
        <div>
           <h2 className="text-3xl font-serif text-teal-50">Interpretation</h2>
           <p className="text-teal-500/40 text-sm mt-1">The threads of your subconscious, unraveled.</p>
        </div>
        <button 
          onClick={onReset}
          className="px-6 py-2 rounded-sm border border-teal-500/20 hover:bg-teal-900/20 text-xs uppercase tracking-widest text-teal-200 transition-colors"
        >
          New Dream
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Visuals & Emotion */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Visual Manifestation */}
          {analysis.visualDescription ? (
             <div className="glass-panel rounded-sm p-1 shadow-2xl border-teal-500/20 animate-fade-in">
                <div className="aspect-square w-full overflow-hidden bg-black/40 relative">
                  {imageUrl ? (
                    <img src={imageUrl} alt="Dream visualization" className="w-full h-full object-cover animate-fade-in duration-1000" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
                      <div className="w-16 h-16 border border-teal-500/20 rounded-full flex items-center justify-center relative">
                         <div className="absolute inset-0 border-t border-teal-400 rounded-full animate-spin"></div>
                      </div>
                      <p className="text-teal-500/50 text-xs uppercase tracking-widest animate-pulse">Materializing Vision...</p>
                    </div>
                  )}
                </div>
                <div className="p-4 bg-[#011018]">
                  <h3 className="text-xs font-serif text-amber-500/80 mb-2 uppercase tracking-widest">Visual Essence</h3>
                  <p className="text-xs text-cyan-100/60 font-light leading-relaxed italic">
                    {analysis.visualDescription}
                  </p>
                </div>
              </div>
          ) : (
             <CardSkeleton height="h-[400px]" label="Divining Imagery" />
          )}

          {/* Emotions Chart */}
          {analysis.emotions && analysis.emotions.length > 0 ? (
            <div className="glass-panel rounded-xl p-6 shadow-xl animate-fade-in border-teal-900/30">
              <h3 className="text-lg font-serif text-teal-100 mb-4 text-center">Emotional Resonance</h3>
              <EmotionChart data={analysis.emotions} />
              <p className="mt-6 text-sm text-cyan-200/50 text-center italic font-light px-4">
                "{analysis.emotionalJourney}"
              </p>
            </div>
          ) : (
            <CardSkeleton height="h-[350px]" label="Sensing Emotions" />
          )}
        </div>

        {/* Right Column: Detailed Text Analysis */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Summary */}
          {analysis.summary ? (
            <div className="glass-panel rounded-xl p-8 shadow-xl relative overflow-hidden animate-fade-in border-l-4 border-l-amber-500/50">
               <h3 className="text-2xl font-serif text-teal-50 mb-4">Core Narrative</h3>
               <p className="text-lg text-cyan-100/80 leading-relaxed font-light">
                 {analysis.summary}
               </p>
            </div>
          ) : (
             <CardSkeleton height="h-48" label="Weaving Narrative" />
          )}

          {/* Symbols */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analysis.symbols ? (
              analysis.symbols.map((symbol, idx) => (
                <div key={idx} className="glass-panel rounded-lg p-5 border border-teal-500/10 hover:border-teal-500/30 transition-all bg-[#031824] animate-fade-in">
                  <h4 className="font-serif text-sm text-amber-400 mb-2 uppercase tracking-wide">{symbol.name}</h4>
                  <p className="text-sm text-cyan-200/60 leading-snug">{symbol.meaning}</p>
                </div>
              ))
            ) : (
              // 3 Small skeletons for symbols
              <>
                <CardSkeleton height="h-32" />
                <CardSkeleton height="h-32" />
                <CardSkeleton height="h-32" />
              </>
            )}
          </div>

          {/* Patterns & Themes */}
          {analysis.patterns ? (
            <div className="glass-panel rounded-xl p-6 shadow-xl animate-fade-in">
               <h3 className="text-lg font-serif text-teal-100 mb-4 flex items-center gap-3">
                 <span className="text-amber-500">✦</span> Archetypal Patterns
               </h3>
               <div className="flex flex-wrap gap-3">
                  {analysis.patterns.map((pattern, i) => (
                    <span key={i} className="px-4 py-1.5 bg-teal-900/20 border border-teal-500/20 rounded text-teal-200 text-sm font-light">
                      {pattern}
                    </span>
                  ))}
               </div>
            </div>
          ) : (
            <CardSkeleton height="h-32" label="Identifying Archetypes" />
          )}

           {/* Reflection Questions */}
           {analysis.questions ? (
             <div className="glass-panel rounded-xl p-8 shadow-xl bg-gradient-to-br from-[#02121c] to-[#05202e] animate-fade-in">
               <h3 className="text-lg font-serif text-teal-50 mb-6 border-b border-teal-900/50 pb-2">Lanterns for Reflection</h3>
               <ul className="space-y-4">
                 {analysis.questions.map((q, i) => (
                   <li key={i} className="flex gap-4 text-cyan-100/70 text-sm items-center">
                     <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shadow-[0_0_8px_#f59e0b]"></span>
                     <span className="italic">{q}</span>
                   </li>
                 ))}
               </ul>
             </div>
           ) : (
             <CardSkeleton height="h-48" label="Formulating Questions" />
           )}
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;