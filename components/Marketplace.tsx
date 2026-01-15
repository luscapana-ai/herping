import React, { useState } from 'react';
import { ShoppingBag, ShieldCheck, Video, Truck, Play, Check, AlertCircle, Package, Lock, DollarSign, Users, X } from 'lucide-react';

interface Listing {
  id: string;
  title: string;
  species: string;
  price: number;
  seller: string;
  image: string;
  verified: boolean;
  insuranceEligible: boolean;
}

const mockListings: Listing[] = [
  {
    id: '1',
    title: 'High Contrast Albino Ball Python',
    species: 'Python regius',
    price: 350,
    seller: 'RoyalReptiles',
    image: 'https://images.unsplash.com/photo-1596716075908-c89e13df8393?q=80&w=1000&auto=format&fit=crop',
    verified: true,
    insuranceEligible: true,
  },
  {
    id: '2',
    title: 'Mexican Red Knee Tarantula (Juvenile)',
    species: 'Brachypelma hamorii',
    price: 85,
    seller: 'SpooderWebs',
    image: 'https://images.unsplash.com/photo-1596573887018-b223405c9388?q=80&w=1000&auto=format&fit=crop',
    verified: true,
    insuranceEligible: true,
  },
  {
    id: '3',
    title: 'Blue Tongue Skink - Northern',
    species: 'Tiliqua scincoides intermedia',
    price: 450,
    seller: 'OzHerps',
    image: 'https://images.unsplash.com/photo-1627494578768-3079634d0b7d?q=80&w=1000&auto=format&fit=crop',
    verified: false,
    insuranceEligible: false, // Too young or pickup only
  }
];

const Marketplace: React.FC = () => {
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showShippingModal, setShowShippingModal] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Verification Simulation
  const startVerification = () => {
    setIsVerifying(true);
    setUploadProgress(0);
    // Simulate upload and AI processing
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsVerifying(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const CheckoutModal = ({ listing, onClose }: { listing: Listing, onClose: () => void }) => {
    // Automatic 2.5% fee split logic (5% total split evenly)
    const platformFeePercentage = 0.025; 
    const platformFee = listing.price * platformFeePercentage;
    const buyersFee = 1.00; // Fixed Fee
    
    // Fee is deducted from price based on previous instructions
    const total = listing.price - platformFee + buyersFee;

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden animate-fade-in-up shadow-2xl">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
            <div className="flex items-center gap-2 text-emerald-400">
              <Lock size={20} />
              <span className="font-bold uppercase tracking-wider text-sm">Escrow Secured</span>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white"><Check size={20} /></button>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex gap-4">
              <img src={listing.image} alt={listing.title} className="w-20 h-20 object-cover rounded-lg border border-slate-700" />
              <div>
                <h3 className="font-bold text-white leading-tight">{listing.title}</h3>
                <p className="text-sm text-slate-400">{listing.seller}</p>
                {listing.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full mt-1 border border-blue-500/30">
                    <Video size={10} /> Verified
                  </span>
                )}
              </div>
            </div>

            <div className="bg-indigo-900/20 border border-indigo-500/30 p-4 rounded-xl flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                 <Users size={16} />
               </div>
               <div>
                 <p className="text-sm font-bold text-indigo-300">Automatic Fee Split</p>
                 <p className="text-xs text-slate-400">Platform fees (5%) are automatically split 50/50 between buyer and seller.</p>
               </div>
            </div>

            <div className="space-y-3 text-sm mt-4">
              <div className="flex justify-between text-slate-300">
                <span>Asking Price</span>
                <span>${listing.price.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-slate-300">
                <span className="flex items-center gap-1"><Truck size={14} /> Shipping</span>
                <span className="text-emerald-400 font-bold">Free</span>
              </div>
              
              {listing.insuranceEligible && (
                <div className="flex justify-between text-slate-300">
                  <span className="flex items-center gap-1"><ShieldCheck size={14} /> Insurance</span>
                  <span className="text-emerald-400 font-bold">Included</span>
                </div>
              )}

              <div className="flex justify-between text-slate-300">
                <span className="flex items-center gap-1"><ShieldCheck size={14} /> Platform Fee (2.5% Shared)</span>
                <span className="text-emerald-400 font-bold">-${platformFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="flex items-center gap-1"><DollarSign size={14} /> Buyer's Fee</span>
                <span>${buyersFee.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 mt-4">
              <div className="flex justify-between items-end mb-6">
                <span className="text-slate-400">Total</span>
                <span className="text-3xl font-bold text-white">${total.toFixed(2)}</span>
              </div>
              
              <div className="bg-slate-800/50 rounded-lg p-3 mb-4 text-xs text-slate-400 flex gap-2">
                <InfoIcon />
                <p>Funds are held in a secure escrow account and only released to the seller 2 hours after confirmed live delivery.</p>
              </div>

              <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/50 flex items-center justify-center gap-2 transition-all">
                <Lock size={18} />
                Secure Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ShippingModal = ({ onClose }: { onClose: () => void }) => {
    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up shadow-2xl">
           <div className="sticky top-0 bg-slate-900/95 backdrop-blur border-b border-slate-700 p-6 flex justify-between items-center z-10">
             <h2 className="text-2xl font-bold text-white flex items-center gap-2">
               <Truck className="text-emerald-400" />
               Live Shipping Guide
             </h2>
             <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
               <X size={24} />
             </button>
           </div>
           
           <div className="p-6 space-y-8">
             <div className="bg-emerald-900/20 border border-emerald-500/30 p-4 rounded-xl">
               <p className="text-emerald-200 text-sm leading-relaxed">
                 Shipping small live creatures requires <strong>specialized, overnight, or 2-day services</strong>, with a focus on strict, humane packaging standards to ensure survival.
               </p>
             </div>

             <section>
               <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                 <AlertCircle size={18} className="text-blue-400" />
                 Key Requirements & Best Practices
               </h3>
               <div className="grid sm:grid-cols-2 gap-4">
                 <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                   <h4 className="font-bold text-slate-200 mb-1 text-sm">Carrier Selection</h4>
                   <p className="text-xs text-slate-400">FedEx (Priority/Standard Overnight) or UPS (Next Day Air). Use new, specially designed boxes.</p>
                 </div>
                 <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                   <h4 className="font-bold text-slate-200 mb-1 text-sm">Timing</h4>
                   <p className="text-xs text-slate-400">Ship on Mondays, Tuesdays, or Wednesdays to avoid weekend delays.</p>
                 </div>
                 <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                   <h4 className="font-bold text-slate-200 mb-1 text-sm">Temperature Control</h4>
                   <p className="text-xs text-slate-400">Use heat/cold packs based on weather. Avoid temps below 35°F or above 95°F.</p>
                 </div>
                 <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                   <h4 className="font-bold text-slate-200 mb-1 text-sm">Labeling</h4>
                   <p className="text-xs text-slate-400">Boxes must be labeled "LIVE ANIMALS" in bold letters on opposing sides.</p>
                 </div>
               </div>
             </section>

             <section>
               <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                 <Package size={18} className="text-orange-400" />
                 Species-Specific Guidelines
               </h3>
               <div className="space-y-3">
                 <div className="flex gap-3 items-start">
                   <div className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-2 shrink-0" />
                   <div>
                     <span className="text-slate-200 font-bold text-sm">Insects & Worms:</span>
                     <p className="text-sm text-slate-400">Use ventilated, escape-proof plastic jars or containers, packed in a sturdy box with insulating materials.</p>
                   </div>
                 </div>
                 <div className="flex gap-3 items-start">
                   <div className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-2 shrink-0" />
                   <div>
                     <span className="text-slate-200 font-bold text-sm">Small Reptiles/Amphibians:</span>
                     <p className="text-sm text-slate-400">Use deli cups or breathable cloth bags placed inside an insulated box with padding like paper towels or crumpled newspaper.</p>
                   </div>
                 </div>
                 <div className="flex gap-3 items-start">
                   <div className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-2 shrink-0" />
                   <div>
                     <span className="text-slate-200 font-bold text-sm">Fish:</span>
                     <p className="text-sm text-slate-400">Must be double-bagged in strong plastic bags (min 4 mils), filled 1/3 with water and 2/3 with oxygen, placed in an insulated container.</p>
                   </div>
                 </div>
                 <div className="flex gap-3 items-start">
                   <div className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-2 shrink-0" />
                   <div>
                     <span className="text-slate-200 font-bold text-sm">Arachnids:</span>
                     <p className="text-sm text-slate-400">Require all seams of the box to be taped for security.</p>
                   </div>
                 </div>
               </div>
             </section>

             <section className="bg-red-900/10 border border-red-900/30 rounded-xl p-5">
               <h3 className="text-lg font-bold text-red-400 mb-3 flex items-center gap-2">
                 <AlertCircle size={18} />
                 Restrictions & Prohibited Items
               </h3>
               <ul className="space-y-2">
                 <li className="flex gap-2 text-sm text-red-200/80">
                   <span className="font-bold">•</span>
                   Do not use standard USPS, Amazon, or previously used FedEx/UPS boxes.
                 </li>
                 <li className="flex gap-2 text-sm text-red-200/80">
                   <span className="font-bold">•</span>
                   Do not ship venomous or dangerous animals.
                 </li>
                 <li className="flex gap-2 text-sm text-red-200/80">
                   <span className="font-bold">•</span>
                   Ensure compliance with state-specific regulations (e.g., Hawaii permits).
                 </li>
               </ul>
             </section>

             <section>
               <h3 className="text-lg font-bold text-white mb-4">Shipping Process</h3>
               <div className="flex flex-col sm:flex-row gap-4">
                  {[
                    { step: 1, title: "Prepare", desc: "Use insulated boxes (min 1/2\" foam)." },
                    { step: 2, title: "Pack", desc: "Ensure animal is secure & cushioned." },
                    { step: 3, title: "Label", desc: "Mark \"Live Animal\" & \"This Way Up\"." },
                    { step: 4, title: "Drop-off", desc: "Use authorized Ship Centers only." },
                  ].map((item) => (
                    <div key={item.step} className="flex-1 bg-slate-800/50 p-3 rounded-lg border border-slate-700 text-center">
                      <div className="w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold mx-auto mb-2 text-white">{item.step}</div>
                      <div className="font-bold text-slate-300 text-sm mb-1">{item.title}</div>
                      <div className="text-[10px] text-slate-500">{item.desc}</div>
                    </div>
                  ))}
               </div>
             </section>

           </div>
        </div>
      </div>
    );
  };

  const VerifyModal = ({ onClose }: { onClose: () => void }) => {
    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 text-center shadow-2xl animate-fade-in-up">
          <div className="flex justify-end mb-2">
             <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={24} /></button>
          </div>
          
          <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 mx-auto mb-6">
            <Video size={32} />
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2">Listing Verification</h2>
          <p className="text-slate-400 text-sm mb-8">
            Upload a 15-second video of the animal moving. Our AI analyzes health markers and verifies specific species characteristics.
          </p>
          
          {isVerifying ? (
            <div className="space-y-4">
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-sm text-blue-400 font-bold animate-pulse">
                Analyzing movement patterns... {uploadProgress}%
              </p>
            </div>
          ) : (
             <div className="space-y-3">
               {!isVerifying && uploadProgress === 100 ? (
                 <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-left">
                    <div className="bg-emerald-500 rounded-full p-1"><Check size={12} className="text-white" /></div>
                    <div>
                      <p className="text-emerald-400 font-bold text-sm">Verification Complete</p>
                      <p className="text-emerald-200/70 text-xs">Health markers detected. Listing approved.</p>
                    </div>
                 </div>
               ) : (
                 <button 
                  onClick={startVerification}
                  className="w-full py-12 bg-slate-800 border-2 border-dashed border-slate-600 hover:border-blue-500 rounded-xl flex flex-col items-center gap-2 transition-all group"
                 >
                   <Video size={24} className="text-slate-500 group-hover:text-blue-400" />
                   <span className="font-bold text-slate-400 group-hover:text-white">Select Video File</span>
                   <span className="text-xs text-slate-500">MP4, MOV up to 50MB</span>
                 </button>
               )}
               
               {uploadProgress === 100 && (
                   <button onClick={onClose} className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl mt-4">
                       Continue to Listing
                   </button>
               )}
             </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-20 pb-24 px-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <ShoppingBag className="text-emerald-400" />
            HerpExchange
          </h2>
          <p className="text-slate-400">The safest way to buy & sell exotics.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowShippingModal(true)}
            className="flex items-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-slate-200 rounded-xl font-bold transition-all"
          >
            <Truck size={18} />
            Shipping Guide
          </button>
          <button 
            onClick={() => setShowVerifyModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-900/30 transition-all"
          >
            <Video size={18} />
            Sell & Verify
          </button>
        </div>
      </div>

      {/* Feature Banners */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex flex-col items-center text-center">
          <ShieldCheck className="text-emerald-400 mb-2" size={24} />
          <span className="text-xs font-bold text-slate-300 uppercase">Escrow Protection</span>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex flex-col items-center text-center">
          <Video className="text-blue-400 mb-2" size={24} />
          <span className="text-xs font-bold text-slate-300 uppercase">Video Verified</span>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex flex-col items-center text-center">
          <Package className="text-orange-400 mb-2" size={24} />
          <span className="text-xs font-bold text-slate-300 uppercase">Live Guarantee</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockListings.map((listing) => (
          <div key={listing.id} className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all group">
            <div className="relative h-48 overflow-hidden">
              <img src={listing.image} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {listing.verified && (
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-blue-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-blue-500/30">
                  <Video size={12} />
                  VERIFIED
                </div>
              )}
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-white text-lg line-clamp-1">{listing.title}</h3>
                  <p className="text-slate-400 text-xs italic">{listing.species}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-4 text-xs text-slate-500">
                <span>Sold by <strong className="text-slate-300">{listing.seller}</strong></span>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-700">
                <span className="text-xl font-bold text-emerald-400">${listing.price}</span>
                <button 
                  onClick={() => setSelectedListing(listing)}
                  className="bg-slate-700 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                >
                  Buy Now
                </button>
              </div>
            </div>
            
            {listing.insuranceEligible && (
              <div className="bg-emerald-900/10 py-2 px-5 border-t border-emerald-500/10 flex items-center gap-2">
                <ShieldCheck size={12} className="text-emerald-500" />
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wide">Insured Shipping Available</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedListing && (
        <CheckoutModal listing={selectedListing} onClose={() => setSelectedListing(null)} />
      )}

      {showVerifyModal && (
        <VerifyModal onClose={() => setShowVerifyModal(false)} />
      )}

      {showShippingModal && (
        <ShippingModal onClose={() => setShowShippingModal(false)} />
      )}
    </div>
  );
};

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
);

export default Marketplace;