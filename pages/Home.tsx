import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle, Zap, Globe, Cpu } from 'lucide-react';
import { HERO_TAGLINES, MOCK_PRODUCTS, MOCK_VIDEOS } from '../constants';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sharshi-red rounded-full opacity-20 blur-[150px] animate-pulse" />
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-block mb-4 px-3 py-1 border border-sharshi-blue/30 rounded-full bg-sharshi-blue/10 backdrop-blur-md">
            <span className="text-sharshi-blue text-xs tracking-[0.2em] font-bold uppercase">Welcome to the future</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
            SHARSHI
          </h1>
          <p className="text-xl md:text-3xl text-gray-300 font-light mb-10 tracking-wide">
            {HERO_TAGLINES[0]}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/shop" className="group relative px-8 py-4 bg-sharshi-red hover:bg-sharshi-crimson text-white font-bold tracking-widest uppercase skew-x-[-10deg] transition-all hover:shadow-neon-red">
              <span className="block skew-x-[10deg]">Shop Future</span>
            </Link>
            <Link to="/watch" className="group flex items-center space-x-3 px-8 py-4 border border-white/30 hover:border-white text-white font-bold tracking-widest uppercase skew-x-[-10deg] transition-all hover:bg-white/5">
              <span className="block skew-x-[10deg] flex items-center gap-2">
                <PlayCircle size={20} /> Watch Streams
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap size={32} className="text-sharshi-red" />}
              title="Quantum Tech"
              desc="Access the latest advancements in consumer science and processing power."
            />
            <FeatureCard 
              icon={<Globe size={32} className="text-sharshi-blue" />}
              title="Global Heritage"
              desc="Preserving ancient wisdom through modern digital archiving."
            />
            <FeatureCard 
              icon={<Cpu size={32} className="text-sharshi-purple" />}
              title="Innovation Labs"
              desc="Consulting and R&D services for the visionary enterprises."
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-sharshi-crimson/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">Trending Gear</h2>
              <div className="h-1 w-20 bg-sharshi-red" />
            </div>
            <Link to="/shop" className="text-sharshi-red hover:text-white flex items-center space-x-2 transition-colors">
              <span>View All</span> <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_PRODUCTS.map((product) => (
              <div key={product.id} className="glass-card p-4 rounded-xl group cursor-pointer">
                <div className="relative aspect-square mb-4 overflow-hidden rounded-lg bg-gray-900">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <button className="absolute bottom-4 right-4 bg-sharshi-red p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                    <ArrowRight size={16} />
                  </button>
                </div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-sharshi-red transition-colors">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-2">{product.category}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-sharshi-silver">${product.price}</span>
                  <div className="text-yellow-500 text-xs">★ {product.rating}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Streaming Preview */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Live from the Lab</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Stream exclusive content from world-renowned scientists and futurists.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MOCK_VIDEOS.map((video) => (
              <div key={video.id} className="glass-card rounded-xl overflow-hidden group cursor-pointer">
                <div className="relative">
                  <img src={video.thumbnail} alt={video.title} className="w-full aspect-video object-cover" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle size={48} className="text-sharshi-red" />
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 text-xs font-mono rounded text-white">{video.duration}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">{video.title}</h3>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{video.creator}</span>
                    <span>{video.views} views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition-colors border-l-4 border-transparent hover:border-sharshi-red">
    <div className="mb-6">{icon}</div>
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

export default Home;
