import React, { Suspense } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Watch from './pages/Watch';
import Hope from './pages/Hope';
import Admin from './pages/Admin';

// Loading Component
const Loading = () => (
  <div className="min-h-screen bg-black flex items-center justify-center">
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 border-4 border-sharshi-red border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-sharshi-silver tracking-widest text-sm animate-pulse">LOADING SYSTEM...</p>
    </div>
  </div>
);

// Placeholder Components for routes not fully implemented in this demo
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="min-h-screen bg-black text-white flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">{title}</h1>
      <p className="text-gray-400">This module is part of the future expansion.</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/watch" element={<Watch />} />
            <Route path="/hope" element={<Hope />} />
            <Route path="/services" element={<PlaceholderPage title="Services & Innovation" />} />
            <Route path="/blog" element={<PlaceholderPage title="Science Journal" />} />
            <Route path="/about" element={<PlaceholderPage title="About Sharshi" />} />
            <Route path="/contact" element={<PlaceholderPage title="Global Contact" />} />
            
            {/* Admin Route - In real app, this would be protected */}
            <Route path="/admin" element={<Admin />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
};

export default App;
