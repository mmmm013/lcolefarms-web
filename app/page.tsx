import Link from 'next/link';
import { ArrowRight, Leaf, Sprout, Tractor, Sun, Wind, Lock, BarChart3, Users, LineChart, Gavel, FileText, BadgeCheck, Settings } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#3F2C22] font-sans">
      
      {/* HERO SECTION */}
      <header className="relative overflow-hidden border-b-8 border-[#166534]">
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1625246333195-58f2164438d7?q=80&w=2932&auto=format&fit=crop')] bg-cover bg-center z-0"></div>
        
        {/* COORDINATOR ACCESS */}
        <div className="absolute top-6 right-6 z-30">
           <button className="flex items-center gap-2 bg-black/40 hover:bg-black/60 text-white/80 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/20 transition-all">
             <Settings size={14} /> Coordinator: G. Putnam
           </button>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 py-32 text-white">
          <div className="inline-flex items-center gap-2 bg-[#166534]/90 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-6 backdrop-blur-sm border border-[#22c55e]">
            <Leaf size={16} /> 2026 Strategic Transition
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-lg">
            L COLE FARMS <br/>
            <span className="text-[#4ade80]">OPERATIONS CENTER</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mb-10 text-gray-100 font-medium drop-shadow-md">
            Centralized governance for the 600+ Acre Regenerative Transition. Secure access for Owners, Managers, and Partners.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mb-8">
             <Link href="/roadmap" className="w-full">
               <button className="bg-[#166534] hover:bg-[#14532d] text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg border-2 border-[#22c55e] w-full">
                 View 2026 Roadmap <ArrowRight size={20} />
               </button>
             </Link>
          </div>

          {/* MARKET TICKER */}
          <div className="flex flex-wrap gap-4 text-sm font-bold bg-black/30 backdrop-blur-md p-4 rounded-xl border border-white/10 max-w-3xl">
             <div className="flex items-center gap-2 text-[#4ade80]"><LineChart size={16}/> CORN: $4.42 ▲</div>
             <div className="flex items-center gap-2 text-red-400"><LineChart size={16}/> SOY: $11.80 ▼</div>
             <div className="flex items-center gap-2 text-[#4ade80]"><LineChart size={16}/> ASPARAGUS: $2.85 (Contract)</div>
          </div>
        </div>
      </header>

      {/* PORTALS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* OWNER */}
            <div className="bg-[#FDFBF7] p-6 rounded-2xl border-2 border-[#E5E7EB] hover:border-[#166534] transition-all relative overflow-hidden shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden border border-[#166534]">
                    <img src="/lisa.jpg" alt="L" className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <h3 className="text-lg font-bold text-[#166534]">OWNER</h3>
                    <div className="text-xs text-gray-500 uppercase font-bold">Lisa N Putnam Cole</div>
                 </div>
              </div>
              <Link href="/financials">
                <button className="w-full py-2 bg-[#166534] text-white font-bold rounded-lg hover:bg-[#14532d] transition-all flex items-center justify-center gap-2 text-sm">
                  Access NPI Data <Lock size={14} />
                </button>
              </Link>
            </div>

            {/* MANAGER */}
            <div className="bg-white p-6 rounded-2xl border-2 border-[#E5E7EB] hover:border-blue-600 transition-all relative overflow-hidden shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold"><Users size={20}/></div>
                 <div>
                    <h3 className="text-lg font-bold text-gray-900">MANAGER</h3>
                    <div className="text-xs text-gray-500 uppercase font-bold">Spencer Smith</div>
                 </div>
              </div>
              <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all text-sm">
                Operations Log
              </button>
            </div>

            {/* FARMER */}
            <div className="bg-white p-6 rounded-2xl border-2 border-[#E5E7EB] hover:border-orange-500 transition-all relative overflow-hidden shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold"><Tractor size={20}/></div>
                 <div>
                    <h3 className="text-lg font-bold text-gray-900">FARMER</h3>
                    <div className="text-xs text-gray-500 uppercase font-bold">Klayton Hubbard</div>
                 </div>
              </div>
              <button className="w-full py-2 border-2 border-orange-500 text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-all text-sm">
                Field Data
              </button>
            </div>

            {/* RANCHER (Updated Link) */}
            <div className="bg-white p-6 rounded-2xl border-2 border-[#E5E7EB] hover:border-red-500 transition-all relative overflow-hidden shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-bold"><Wind size={20}/></div>
                 <div>
                    <h3 className="text-lg font-bold text-gray-900">RANCHER</h3>
                    <div className="text-xs text-gray-500 uppercase font-bold">Rives Brothers</div>
                 </div>
              </div>
              <Link href="/briefing">
                <button className="w-full py-2 border-2 border-red-500 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-all text-sm">
                  Strategy Briefing
                </button>
              </Link>
            </div>

          </div>
        </div>
      </section>
      
      {/* FOOTER */}
      <footer className="bg-[#3F2C22] text-white/60 py-12 text-center border-t border-white/10">
        <p className="mb-2">L Cole Farms | Greenfield, IL 62044</p>
        <p className="text-sm">© 2025 L Cole Farms Strategy Office. All rights reserved.</p>
      </footer>
    </main>
  );
}
