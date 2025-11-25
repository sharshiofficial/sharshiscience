import React from 'react';
import { Play, Clock, Share2, MoreVertical } from 'lucide-react';
import { MOCK_VIDEOS } from '../constants';

const Watch: React.FC = () => {
  const featuredVideo = MOCK_VIDEOS[0];

  return (
    <div className="min-h-screen bg-black">
      {/* Featured Player Section */}
      <section className="relative aspect-video md:aspect-[21/9] w-full bg-gray-900 group">
        <img 
          src="https://images.unsplash.com/photo-1533903345306-15d1c30952de?q=80&w=2069&auto=format&fit=crop" 
          alt="Featured Stream" 
          className="w-full h-full object-cover opacity-60" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full md:w-2/3">
          <span className="bg-sharshi-red text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider mb-4 inline-block">Live Now</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">The Quantum Horizon</h1>
          <p className="text-gray-300 text-lg mb-6 line-clamp-2">Join Dr. Aris Thorne as he discusses the implications of the latest superconductor breakthrough and what it means for planetary energy.</p>
          <div className="flex space-x-4">
             <button className="bg-white text-black hover:bg-gray-200 px-8 py-3 rounded font-bold uppercase tracking-widest flex items-center gap-2">
               <Play size={20} fill="currentColor" /> Play Now
             </button>
             <button className="bg-white/10 backdrop-blur text-white hover:bg-white/20 px-8 py-3 rounded font-bold uppercase tracking-widest border border-white/20">
               + Watchlist
             </button>
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
           <h2 className="text-2xl font-bold text-white">Recommended for You</h2>
           <div className="flex space-x-2">
             <button className="px-4 py-1 rounded-full bg-white/10 text-white text-sm hover:bg-sharshi-red transition-colors">All</button>
             <button className="px-4 py-1 rounded-full bg-transparent border border-white/10 text-gray-400 text-sm hover:text-white transition-colors">Tech</button>
             <button className="px-4 py-1 rounded-full bg-transparent border border-white/10 text-gray-400 text-sm hover:text-white transition-colors">Nature</button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_VIDEOS.map((video) => (
            <div key={video.id} className="group cursor-pointer">
              <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[10px] text-white font-mono">
                  {video.duration}
                </div>
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-sharshi-red/90 flex items-center justify-center pl-1">
                    <Play size={24} fill="white" className="text-white" />
                  </div>
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg leading-snug mb-1 group-hover:text-sharshi-red transition-colors">{video.title}</h3>
                  <div className="text-gray-500 text-sm">
                    <p className="text-gray-400 hover:text-white">{video.creator}</p>
                    <p>{video.views} views • {video.category}</p>
                  </div>
                </div>
                <button className="text-gray-500 hover:text-white">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Watch;
