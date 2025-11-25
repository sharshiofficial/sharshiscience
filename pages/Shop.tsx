import React, { useState } from 'react';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';

const Shop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Technology', 'Science', 'Wearables', 'Heritage'];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gradient-to-r from-sharshi-crimson/20 to-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-4">Global Store</h1>
          <p className="text-xl text-gray-400">Curated artifacts from the future.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-8">
            <div className="glass-panel p-6 rounded-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-white uppercase tracking-wider">Filters</h3>
                <Filter size={16} className="text-sharshi-red" />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Categories</h4>
                  <ul className="space-y-2">
                    {categories.map(cat => (
                      <li key={cat}>
                        <button 
                          onClick={() => setActiveCategory(cat)}
                          className={`text-sm hover:text-white transition-colors w-full text-left ${activeCategory === cat ? 'text-sharshi-red font-bold' : 'text-gray-500'}`}
                        >
                          {cat}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-white/10">
                   <h4 className="text-sm font-semibold text-gray-400 mb-3">Price Range</h4>
                   <input type="range" className="w-full accent-sharshi-red h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer" />
                   <div className="flex justify-between text-xs text-gray-500 mt-2">
                     <span>$0</span>
                     <span>$5000</span>
                   </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-8">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-2 pl-10 text-sm text-white focus:outline-none focus:border-sharshi-red w-64"
                />
                <Search size={16} className="absolute left-3 top-2.5 text-gray-500" />
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>Sort by:</span>
                <button className="flex items-center text-white font-medium">
                  Newest <ChevronDown size={14} className="ml-1" />
                </button>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_PRODUCTS.filter(p => activeCategory === 'All' || p.category === activeCategory).map((product) => (
                <div key={product.id} className="glass-card p-4 rounded-xl group relative overflow-hidden">
                  <div className="absolute top-2 right-2 z-10 bg-sharshi-red text-white text-xs font-bold px-2 py-1 rounded">
                    NEW
                  </div>
                  <div className="aspect-square mb-4 overflow-hidden rounded-lg bg-gray-900">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{product.name}</h3>
                  <p className="text-gray-400 text-xs mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center border-t border-white/10 pt-3">
                    <span className="text-xl font-bold text-sharshi-silver">${product.price}</span>
                    <button className="bg-white/10 hover:bg-sharshi-red text-white px-4 py-2 rounded text-xs uppercase font-bold transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
