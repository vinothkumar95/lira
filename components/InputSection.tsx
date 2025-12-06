import React, { useState } from 'react';

interface InputSectionProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isAnalyzing }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isAnalyzing) {
      onAnalyze(text);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-cyan-100 to-amber-100 mb-6 drop-shadow-lg tracking-wider">
          Unveil Your Dream
        </h2>
        <p className="text-cyan-200/60 text-lg font-light tracking-wide">
          Enter the sanctuary of your subconscious.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel p-1 rounded-2xl shadow-2xl relative overflow-hidden group transition-all duration-500 hover:shadow-teal-900/20">
        <div className="bg-[#02121c]/80 rounded-xl p-6 relative z-10">
            <textarea
            className="w-full h-48 bg-transparent border-none text-lg text-cyan-50 placeholder-cyan-800/50 focus:outline-none resize-none transition-all font-light"
            placeholder="I was walking through a forest of mirrors..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isAnalyzing}
            />

            <div className="mt-6 flex justify-between items-center border-t border-teal-900/30 pt-4">
                <div className="text-xs text-cyan-800/50 hidden md:block">
                    AI-Powered Interpretation
                </div>
                <button
                type="submit"
                disabled={!text.trim() || isAnalyzing}
                className={`
                    relative px-8 py-2.5 rounded-lg font-serif tracking-widest text-sm uppercase transition-all duration-500
                    ${!text.trim() || isAnalyzing 
                    ? 'bg-cyan-900/30 text-cyan-700 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-teal-700 to-cyan-800 text-cyan-50 hover:from-teal-600 hover:to-cyan-700 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)]'}
                `}
                >
                {isAnalyzing ? (
                    <span className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-cyan-200 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-cyan-200 rounded-full animate-bounce delay-75"></span>
                    <span className="w-2 h-2 bg-cyan-200 rounded-full animate-bounce delay-150"></span>
                    </span>
                ) : (
                    'Reveal Meaning'
                )}
                </button>
            </div>
        </div>
      </form>

      {/* Suggestion Chips */}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {['Flying over a city', 'A door that won\'t lock', 'Finding a hidden room', 'Late for an exam'].map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => setText(suggestion)}
            className="text-xs uppercase tracking-widest px-4 py-2 rounded-sm border border-teal-900/30 text-teal-600/60 hover:border-teal-500/50 hover:text-teal-200 transition-all duration-300"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InputSection;