import React from 'react';
import { ViewState } from '../types';
import { ArrowRight, Bug, Eye } from 'lucide-react';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[url('https://images.unsplash.com/photo-1533035353717-3f6a98939d39?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" />
      
      <div className="relative z-10 max-w-2xl space-y-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 mb-4">
          <Bug size={16} />
          <span className="text-sm font-semibold uppercase tracking-wider">The Ultimate Field Tool</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
          Explore the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Hidden World
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-xl mx-auto">
          Identify reptiles, amphibians, and arachnids instantly with AI. Research habitats, learn safe handling, and document your discoveries.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <button
            onClick={() => setView(ViewState.IDENTIFY)}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-emerald-900/50"
          >
            <Eye size={20} />
            Start ID
          </button>
          <button
            onClick={() => setView(ViewState.RESEARCH)}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-700/50 hover:bg-slate-700/80 backdrop-blur-md text-white border border-slate-600 rounded-xl font-bold transition-all"
          >
            Research Guide
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;