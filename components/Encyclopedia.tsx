import React, { useState } from 'react';
import { Search, BookOpen, Leaf, AlertCircle, Info, MapPin, Activity, Tag, Dna } from 'lucide-react';
import { getEncyclopediaEntry } from '../services/geminiService';
import { EncyclopediaEntry } from '../types';

const Encyclopedia: React.FC = () => {
  const [query, setQuery] = useState('');
  const [data, setData] = useState<EncyclopediaEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent, overrideQuery?: string) => {
    if (e) e.preventDefault();
    const searchTerm = overrideQuery || query;
    
    if (!searchTerm.trim()) return;

    if (overrideQuery) {
      setQuery(overrideQuery);
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await getEncyclopediaEntry(searchTerm);
      setData(result);
    } catch (err) {
      setError("Could not retrieve entry. Please try a different species or topic.");
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "Ball Python", "Leopard Gecko", "Axolotl", "King Cobra", 
    "Komodo Dragon", "Black Widow", "Tarantula", "Chameleon", 
    "Green Iguana", "Tiger Salamander", "Galápagos Tortoise", "Blue Pit Viper",
    "Corn Snake", "Emperor Scorpion", "Red-Eyed Tree Frog", "Gila Monster"
  ];

  return (
    <div className="min-h-screen pt-20 pb-24 px-4 max-w-5xl mx-auto">
      <div className="flex flex-col items-center mb-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <BookOpen className="text-purple-400" />
          Herp Encyclopedia
        </h2>
        <p className="text-slate-400">The definitive AI-powered field guide.</p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-10">
        <form onSubmit={(e) => handleSearch(e)} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search species (e.g., 'Ball Python')"
            className="w-full bg-slate-800 border-2 border-slate-700 focus:border-purple-500 rounded-full py-4 pl-12 pr-32 text-white placeholder-slate-500 outline-none transition-all shadow-lg"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="absolute right-2 top-2 bottom-2 bg-purple-600 hover:bg-purple-500 text-white px-6 rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
        {!data && !loading && (
          <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-3xl mx-auto">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => handleSearch(undefined, s)}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full text-xs text-slate-400 hover:text-purple-300 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Area */}
      {error && (
        <div className="max-w-2xl mx-auto p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-200 text-center flex items-center justify-center gap-2">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {loading && (
        <div className="max-w-4xl mx-auto space-y-4 animate-pulse">
          <div className="h-8 bg-slate-800 rounded w-1/3 mx-auto"></div>
          <div className="h-4 bg-slate-800 rounded w-1/4 mx-auto mb-8"></div>
          <div className="grid md:grid-cols-2 gap-6">
             <div className="h-64 bg-slate-800 rounded-2xl"></div>
             <div className="h-64 bg-slate-800 rounded-2xl"></div>
          </div>
        </div>
      )}

      {data && (
        <div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-8 border-b border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Dna size={200} />
            </div>
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
                <div>
                   <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2 border border-purple-500/30">
                    {data.category}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{data.commonName}</h1>
                  <h2 className="text-xl text-slate-400 italic font-serif">{data.scientificName}</h2>
                </div>
                <div className="bg-slate-800/80 backdrop-blur px-4 py-2 rounded-lg border border-slate-600">
                  <span className="text-xs text-slate-400 uppercase font-bold block mb-1">Conservation Status</span>
                  <span className={`font-semibold ${
                    data.conservationStatus.includes('Critically') || data.conservationStatus.includes('Endangered') ? 'text-red-400' :
                    data.conservationStatus.includes('Vulnerable') ? 'text-yellow-400' :
                    'text-emerald-400'
                  }`}>
                    {data.conservationStatus}
                  </span>
                </div>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">
                {data.description}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="p-6 md:p-8 grid md:grid-cols-3 gap-6">
            
            {/* Left Column: Taxonomy & Quick Stats */}
            <div className="md:col-span-1 space-y-6">
              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
                <h3 className="flex items-center gap-2 text-slate-200 font-bold mb-4">
                  <Tag size={18} className="text-purple-400" />
                  Taxonomy
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-500">Class</span>
                    <span className="text-slate-300">{data.taxonomy.class}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-500">Order</span>
                    <span className="text-slate-300">{data.taxonomy.order}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-500">Family</span>
                    <span className="text-slate-300">{data.taxonomy.family}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-slate-500">Genus</span>
                    <span className="text-slate-300 italic">{data.taxonomy.genus}</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-900/20 rounded-2xl p-6 border border-purple-500/20">
                <h3 className="flex items-center gap-2 text-purple-200 font-bold mb-3">
                  <Info size={18} />
                  Fun Fact
                </h3>
                <p className="text-purple-100/80 text-sm italic">
                  "{data.funFact}"
                </p>
              </div>
            </div>

            {/* Right Column: Detailed Info */}
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
              <div className="bg-slate-800/30 p-5 rounded-2xl hover:bg-slate-800/50 transition-colors">
                <div className="w-10 h-10 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mb-4">
                  <MapPin size={20} />
                </div>
                <h4 className="font-bold text-slate-200 mb-2">Habitat</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{data.habitat}</p>
              </div>

              <div className="bg-slate-800/30 p-5 rounded-2xl hover:bg-slate-800/50 transition-colors">
                <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-400 mb-4">
                  <Leaf size={20} />
                </div>
                <h4 className="font-bold text-slate-200 mb-2">Diet</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{data.diet}</p>
              </div>

              <div className="bg-slate-800/30 p-5 rounded-2xl hover:bg-slate-800/50 transition-colors sm:col-span-2">
                <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400 mb-4">
                  <Activity size={20} />
                </div>
                <h4 className="font-bold text-slate-200 mb-2">Behavior & Activity</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{data.behavior}</p>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Encyclopedia;