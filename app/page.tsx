'use client';
import React, { useState } from 'react';

// --- CONFIGURATION: BRANDING ASSETS ---
// To use your specific wheat image, replace '/wheat-bg.jpg' with your actual file path
// or put the image in the 'public' folder and name it 'wheat-bg.jpg'.
const BRAND_ASSETS = {
  bgImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop')", // High-res Wheat Field
  logoText: "L COLE FARMS",
};

export default function LCFMasterPortal() {
  const [activePortal, setActivePortal] = useState<'HOME' | 'OWNER' | 'FARMER' | 'RANCHER'>('HOME');

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat transition-all duration-700"
      style={{ 
        backgroundImage: activePortal === 'HOME' ? BRAND_ASSETS.bgImage : 'none',
        backgroundColor: activePortal === 'HOME' ? 'transparent' : '#f5f5f4' // stone-100
      }}
    >
      {/* --- OVERLAY for readability on Home --- */}
      <div className={`min-h-screen ${activePortal === 'HOME' ? 'bg-black/40 backdrop-blur-sm' : ''} flex flex-col`}>
        
        {/* --- GLOBAL NAVIGATION --- */}
        <nav className="p-6 flex justify-between items-center z-10">
          <button onClick={() => setActivePortal('HOME')} className="text-2xl font-bold tracking-widest text-white drop-shadow-md border-2 border-white/20 px-4 py-1 backdrop-blur-md hover:bg-white/10 transition">
            {BRAND_ASSETS.logoText}
          </button>
          <div className="text-white text-xs font-mono uppercase tracking-widest hidden md:block">
            {activePortal === 'HOME' ? 'Select Portal Access' : `Viewing: ${activePortal} Portal`}
          </div>
        </nav>

        {/* --- MAIN CONTENT AREA --- */}
        <main className="flex-grow flex flex-col items-center justify-center p-4">
          
          {/* VIEW 1: HOME LANDING (The 3 Options) */}
          {activePortal === 'HOME' && (
            <div className="grid md:grid-cols-3 gap-6 w-full max-w-6xl animate-fade-in-up">
              
              {/* PORTAL 1: OWNER (Gold/Wheat Theme) */}
              <div 
                onClick={() => setActivePortal('OWNER')}
                className="group cursor-pointer bg-stone-900/80 hover:bg-amber-900/90 border-t-4 border-amber-500 p-8 rounded-xl backdrop-blur-md transition-all transform hover:-translate-y-2 hover:shadow-2xl shadow-black/50"
              >
                <div className="h-2 w-12 bg-amber-500 mb-6 group-hover:w-full transition-all duration-500"></div>
                <h2 className="text-3xl font-bold text-white mb-2 font-serif">OWNER</h2>
                <p className="text-amber-200 text-xs uppercase tracking-widest mb-4">Lisa N. Putnam Cole</p>
                <p className="text-stone-300 text-sm leading-relaxed">
                  Capital Allocation • Land Stewardship • Legacy Strategy
                </p>
              </div>

              {/* PORTAL 2: FARMER (Green/Soil Theme) */}
              <div 
                onClick={() => setActivePortal('FARMER')}
                className="group cursor-pointer bg-stone-900/80 hover:bg-emerald-900/90 border-t-4 border-emerald-500 p-8 rounded-xl backdrop-blur-md transition-all transform hover:-translate-y-2 hover:shadow-2xl shadow-black/50"
              >
                <div className="h-2 w-12 bg-emerald-500 mb-6 group-hover:w-full transition-all duration-500"></div>
                <h2 className="text-3xl font-bold text-white mb-2 font-serif">FARMER</h2>
                <p className="text-emerald-200 text-xs uppercase tracking-widest mb-4">Klayton Hubbard</p>
                <p className="text-stone-300 text-sm leading-relaxed">
                  Operations • Soil Health • Production Logistics
                </p>
              </div>

              {/* PORTAL 3: RANCHER (Red/Livestock Theme) */}
              <div 
                onClick={() => setActivePortal('RANCHER')}
                className="group cursor-pointer bg-stone-900/80 hover:bg-red-900/90 border-t-4 border-red-700 p-8 rounded-xl backdrop-blur-md transition-all transform hover:-translate-y-2 hover:shadow-2xl shadow-black/50"
              >
                <div className="h-2 w-12 bg-red-700 mb-6 group-hover:w-full transition-all duration-500"></div>
                <h2 className="text-3xl font-bold text-white mb-2 font-serif">RANCHER</h2>
                <p className="text-red-200 text-xs uppercase tracking-widest mb-4">Rives Brothers</p>
                <p className="text-stone-300 text-sm leading-relaxed">
                  Livestock • Grazing Cycles • Fertility Inputs
                </p>
              </div>

            </div>
          )}

          {/* VIEW 2: OWNER DASHBOARD */}
          {activePortal === 'OWNER' && (
            <div className="w-full max-w-5xl bg-white shadow-2xl rounded-sm overflow-hidden animate-fade-in border-t-8 border-amber-600">
              <div className="bg-stone-100 p-8 border-b border-stone-200">
                <h2 className="text-3xl font-serif text-stone-800">Owner Directives</h2>
                <p className="text-amber-700 font-bold mt-2">CAPEX APPROVALS REQUIRED</p>
              </div>
              <div className="p-8 space-y-6">
                 <div className="bg-amber-50 border border-amber-200 p-4 rounded text-stone-800">
                   <strong>Active Action:</strong> Approve Spring 2026 Asparagus Crown Purchase ($450).
                 </div>
                 <div className="prose text-stone-600">
                   <p>Review Year 5 ROI Projections: <strong>$51,000 Annual Net (30% Share)</strong></p>
                 </div>
              </div>
            </div>
          )}

          {/* VIEW 3: FARMER DASHBOARD */}
          {activePortal === 'FARMER' && (
            <div className="w-full max-w-5xl bg-white shadow-2xl rounded-sm overflow-hidden animate-fade-in border-t-8 border-emerald-600">
              <div className="bg-stone-100 p-8 border-b border-stone-200">
                <h2 className="text-3xl font-serif text-stone-800">Operational Log</h2>
                <p className="text-emerald-700 font-bold mt-2">FIELD STATUS: DORMANT / PLANNING</p>
              </div>
              <div className="p-8 space-y-6">
                 <div className="bg-emerald-50 border border-emerald-200 p-4 rounded text-stone-800">
                   <strong>Immediate Task:</strong> Place Order for 500 Asparagus Crowns & Strawberry plugs.
                 </div>
                 <div className="prose text-stone-600">
                   <p>Review Protocol: <strong>"Down at the Farms" Grade Standards (Marty Travis)</strong></p>
                 </div>
              </div>
            </div>
          )}

          {/* VIEW 4: RANCHER DASHBOARD */}
          {activePortal === 'RANCHER' && (
            <div className="w-full max-w-5xl bg-white shadow-2xl rounded-sm overflow-hidden animate-fade-in border-t-8 border-red-700">
              <div className="bg-stone-100 p-8 border-b border-stone-200">
                <h2 className="text-3xl font-serif text-stone-800">The Rives Boys Ranch</h2>
                <p className="text-red-800 font-bold mt-2">PARTNERSHIP INTEGRATION</p>
              </div>
              <div className="p-8 space-y-6">
                 <div className="bg-red-50 border border-red-200 p-4 rounded text-stone-800">
                   <strong>Inventory Alert:</strong> 200 Corn Stover Bales Reserved for Bedding (Do Not Sell).
                 </div>
                 <div className="prose text-stone-600">
                   <p>Grazing Target: <strong>30 Acres Cover Crop (Spring 2026)</strong></p>
                 </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}