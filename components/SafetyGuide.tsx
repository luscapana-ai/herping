import React from 'react';
import { Shield, AlertTriangle,  Compass, Crosshair, Sun, Moon } from 'lucide-react';

const SafetyGuide: React.FC = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 px-4 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-indigo-500/20 rounded-xl">
          <Shield className="text-indigo-400" size={32} />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white">Safety & Protocol</h2>
          <p className="text-slate-400">Essential knowledge for responsible herping.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* Card 1 */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-emerald-500/50 transition-colors group">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-yellow-500" />
            <h3 className="text-xl font-bold text-slate-100">Venomous Awareness</h3>
          </div>
          <p className="text-slate-400 leading-relaxed mb-4">
            Always assume an unidentified snake or arachnid is medically significant until proven otherwise. 
            Maintain a safe distance of at least the creature's body length + 50%.
          </p>
          <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside">
            <li>Wear closed-toe boots and long pants.</li>
            <li>Never reach into crevices you can't see into.</li>
            <li>Use a snake hook for flipping cover objects.</li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-emerald-500/50 transition-colors group">
          <div className="flex items-center gap-3 mb-4">
            <Compass className="text-emerald-500" />
            <h3 className="text-xl font-bold text-slate-100">Ethical Herping</h3>
          </div>
          <p className="text-slate-400 leading-relaxed mb-4">
            The welfare of the animal comes first. Stress can be fatal to small reptiles and amphibians.
          </p>
          <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside">
            <li>Always return cover objects (rocks/logs) exactly as found.</li>
            <li>Handle with clean, wet hands for amphibians to protect their skin.</li>
            <li>Catch and release only; do not relocate species.</li>
          </ul>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Crosshair className="text-cyan-400" />
        Techniques
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sun size={100} />
          </div>
          <div className="p-6 relative z-10">
            <h4 className="text-lg font-bold text-amber-300 mb-2">Day Herping</h4>
            <p className="text-slate-300 text-sm mb-4">
              Best for basking lizards and snakes. Look for sunspots near cover.
              Move slowly and scan the ground 10-20 feet ahead.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-300">Basking Spots</span>
              <span className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-300">Edge Habitats</span>
              <span className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-300">Binoculars</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-black border border-slate-800 rounded-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Moon size={100} />
          </div>
          <div className="p-6 relative z-10">
            <h4 className="text-lg font-bold text-indigo-300 mb-2">Night Herping (Road Cruising)</h4>
            <p className="text-slate-300 text-sm mb-4">
              Amphibians and nocturnal snakes are active. Roads retain heat, attracting them.
              Drive slowly on back roads with high beams.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">Headlamp</span>
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">Reflective Gear</span>
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">Warm Roads</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyGuide;