import React from 'react';

const Hope: React.FC = () => {
  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sharshi-purple opacity-20 blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sharshi-blue opacity-20 blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-24 relative z-10 text-center">
        <span className="text-sharshi-red font-mono text-sm tracking-[0.5em] uppercase mb-4 block animate-bounce">Vision 2088</span>
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tighter">
          HOPE
        </h1>
        
        <div className="glass-panel p-8 md:p-12 rounded-2xl border-sharshi-red/20 mb-16">
          <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed mb-8">
            "Technology is not just about faster processors or sleeker devices. 
            It is about the <span className="text-white font-normal">extension of human potential</span>. 
            At Sharshi, we believe in a future where science restores our heritage and propels us to the stars."
          </p>
          <div className="flex justify-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-sharshi-red" />
            <div className="w-2 h-2 rounded-full bg-gray-600" />
            <div className="w-2 h-2 rounded-full bg-gray-600" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
           <div className="p-6 border border-white/10 rounded-xl hover:border-sharshi-blue/50 transition-colors bg-black/40">
             <h3 className="text-2xl font-bold text-white mb-4">Evolution</h3>
             <p className="text-gray-400">We are dedicated to the sustainable evolution of our species, integrating organic life with synthetic durability.</p>
           </div>
           <div className="p-6 border border-white/10 rounded-xl hover:border-sharshi-purple/50 transition-colors bg-black/40">
             <h3 className="text-2xl font-bold text-white mb-4">Preservation</h3>
             <p className="text-gray-400">Using quantum scanning to digitize and preserve Earth's biological and cultural history before it fades.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hope;
