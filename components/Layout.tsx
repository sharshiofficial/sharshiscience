import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Search, Globe, ChevronDown, User, Play, BookOpen, Briefcase, Heart } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-black text-sharshi-white font-sans overflow-x-hidden relative selection:bg-sharshi-red selection:text-white">
      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sharshi-red opacity-[0.15] blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sharshi-blue opacity-[0.1] blur-[120px] rounded-full" />
      </div>

      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 border-2 border-sharshi-red rounded-full flex items-center justify-center relative overflow-hidden group-hover:shadow-neon-red transition-all">
                <div className="absolute inset-0 bg-sharshi-red opacity-20 group-hover:opacity-40" />
                <span className="text-xl font-bold text-sharshi-red">S</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wider text-white group-hover:text-sharshi-red transition-colors uppercase">Sharshi</span>
                <span className="text-[0.6rem] tracking-[0.2em] text-sharshi-silver uppercase">Science Heritage</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLink to="/" active={isActive('/')} icon={null}>Home</NavLink>
              <NavLink to="/shop" active={isActive('/shop')} icon={null}>Shop</NavLink>
              <NavLink to="/watch" active={isActive('/watch')} icon={<Play size={14} className="mr-1" />}>Stream</NavLink>
              <NavLink to="/hope" active={isActive('/hope')} icon={<Heart size={14} className="mr-1" />}>Hope</NavLink>
              <NavLink to="/admin" active={isActive('/admin')} icon={null}>Admin</NavLink>
            </div>

            {/* Right Icons */}
            <div className="hidden md:flex items-center space-x-6">
               <button className="hover:text-sharshi-red transition-colors"><Search size={20} /></button>
               <button className="hover:text-sharshi-red transition-colors relative">
                 <ShoppingCart size={20} />
                 <span className="absolute -top-2 -right-2 w-4 h-4 bg-sharshi-red text-[10px] flex items-center justify-center rounded-full">2</span>
               </button>
               <button className="flex items-center space-x-1 hover:text-sharshi-blue transition-colors text-sm text-gray-400">
                 <Globe size={16} />
                 <span>EN</span>
               </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white hover:text-sharshi-red">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-panel border-t border-white/10 absolute w-full">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
              <MobileNavLink to="/" onClick={() => setIsMenuOpen(false)}>Home</MobileNavLink>
              <MobileNavLink to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</MobileNavLink>
              <MobileNavLink to="/watch" onClick={() => setIsMenuOpen(false)}>Stream</MobileNavLink>
              <MobileNavLink to="/hope" onClick={() => setIsMenuOpen(false)}>Hope</MobileNavLink>
              <MobileNavLink to="/services" onClick={() => setIsMenuOpen(false)}>Services</MobileNavLink>
              <MobileNavLink to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</MobileNavLink>
              <MobileNavLink to="/admin" onClick={() => setIsMenuOpen(false)}>Admin Dashboard</MobileNavLink>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-black border-t border-white/10 pt-16 pb-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1">
              <h3 className="text-2xl font-bold text-white mb-4">SHARSHI</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Pioneering the future through the lens of science and heritage. 
                Experience the next evolution of commerce and knowledge.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-sharshi-red mb-4 uppercase tracking-wider">Explore</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/shop" className="hover:text-white transition-colors">Quantum Store</Link></li>
                <li><Link to="/watch" className="hover:text-white transition-colors">Visual Library</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Innovation Labs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-sharshi-red mb-4 uppercase tracking-wider">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/about" className="hover:text-white transition-colors">Our Vision</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Global</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Journal</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-sharshi-red mb-4 uppercase tracking-wider">Newsletter</h4>
              <div className="flex flex-col space-y-3">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded px-4 py-2 text-sm text-white focus:outline-none focus:border-sharshi-red"
                />
                <button className="bg-sharshi-red hover:bg-sharshi-crimson text-white px-4 py-2 rounded text-sm font-bold uppercase tracking-wider transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; 2024 Sharshi Science Heritage. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const NavLink: React.FC<{ to: string; active: boolean; children: React.ReactNode, icon: React.ReactNode }> = ({ to, active, children, icon }) => (
  <Link 
    to={to} 
    className={`flex items-center text-sm font-medium tracking-wide uppercase transition-all duration-300 relative group ${active ? 'text-sharshi-red' : 'text-gray-300 hover:text-white'}`}
  >
    {icon}
    {children}
    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-sharshi-red transition-all duration-300 group-hover:w-full ${active ? 'w-full' : ''}`} />
  </Link>
);

const MobileNavLink: React.FC<{ to: string; onClick: () => void; children: React.ReactNode }> = ({ to, onClick, children }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10"
  >
    {children}
  </Link>
);

export default Layout;
