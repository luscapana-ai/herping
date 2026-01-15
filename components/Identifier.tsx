import React, { useState, useRef } from 'react';
import { Camera, Upload, X, AlertTriangle, CheckCircle, Skull, Home } from 'lucide-react';
import { identifyCreature } from '../services/geminiService';
import { IdentificationResult } from '../types';

const Identifier: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;

    setLoading(true);
    setError(null);
    try {
      // Extract base64 data and mime type
      const match = image.match(/^data:(.+);base64,(.+)$/);
      if (!match) throw new Error("Invalid image format");
      
      const mimeType = match[1];
      const base64Data = match[2];

      const data = await identifyCreature(base64Data, mimeType);
      setResult(data);
    } catch (err) {
      setError("Failed to identify. Please try again or use a clearer image.");
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setImage(null);
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen pt-20 pb-24 px-4 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
        <Camera className="text-emerald-400" />
        Species Identifier
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-slate-800/50 border-2 border-dashed border-slate-600 rounded-2xl p-8 text-center relative hover:border-emerald-500/50 transition-colors">
            {!image ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer py-12 flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center text-emerald-400">
                  <Upload size={32} />
                </div>
                <div>
                  <p className="text-slate-200 font-medium">Upload a Photo</p>
                  <p className="text-slate-400 text-sm mt-1">Tap to select from gallery or camera</p>
                </div>
              </div>
            ) : (
              <div className="relative rounded-lg overflow-hidden">
                <img src={image} alt="Preview" className="w-full h-auto object-cover max-h-[400px]" />
                <button 
                  onClick={clearImage}
                  className="absolute top-2 right-2 bg-slate-900/80 p-2 rounded-full text-white hover:bg-red-500/80 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            )}
            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileChange}
            />
          </div>

          {image && !result && (
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                loading 
                  ? 'bg-slate-700 cursor-wait text-slate-400' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/50'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Camera size={20} />
                  Analyze Species
                </>
              )}
            </button>
          )}
          
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/50 text-red-200 rounded-xl flex items-center gap-3">
              <AlertTriangle size={20} />
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {result ? (
            <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden animate-fade-in">
              <div className="bg-slate-900/50 p-6 border-b border-slate-700">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{result.commonName}</h3>
                    <p className="text-slate-400 italic font-mono text-sm">{result.scientificName}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${
                    result.dangerLevel === 'Safe' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' :
                    result.dangerLevel === 'Caution' ? 'bg-yellow-500/10 border-yellow-500 text-yellow-400' :
                    'bg-red-500/10 border-red-500 text-red-400'
                  }`}>
                    {result.dangerLevel}
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Description</h4>
                  <p className="text-slate-300 leading-relaxed">{result.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 mb-2 text-indigo-400">
                      <AlertTriangle size={16} />
                      <span className="text-xs font-bold uppercase">Handling</span>
                    </div>
                    <p className="text-sm text-slate-300">{result.handlingAdvice}</p>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 mb-2 text-teal-400">
                      <Home size={16} />
                      <span className="text-xs font-bold uppercase">Habitat</span>
                    </div>
                    <p className="text-sm text-slate-300">{result.habitat}</p>
                  </div>
                </div>

                {result.venomous && (
                  <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-xl flex items-start gap-3">
                    <Skull className="text-red-500 shrink-0" size={24} />
                    <div>
                      <h5 className="text-red-400 font-bold text-sm">Venom Warning</h5>
                      <p className="text-red-200/80 text-xs mt-1">This species is venomous. Do not handle without professional training and equipment.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4 min-h-[300px] border border-slate-700/30 rounded-2xl bg-slate-800/20 p-8 text-center">
              <Camera size={48} className="opacity-20" />
              <p>Upload an image to see details about the species, including venom status and handling guides.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Identifier;