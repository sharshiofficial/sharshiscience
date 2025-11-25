import React, { useState } from 'react';
import { 
  LayoutDashboard, ShoppingBag, Users, Settings, FileText, 
  Video, DollarSign, TrendingUp, Bell 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

const data = [
  { name: 'Mon', sales: 4000, visits: 2400 },
  { name: 'Tue', sales: 3000, visits: 1398 },
  { name: 'Wed', sales: 2000, visits: 9800 },
  { name: 'Thu', sales: 2780, visits: 3908 },
  { name: 'Fri', sales: 1890, visits: 4800 },
  { name: 'Sat', sales: 2390, visits: 3800 },
  { name: 'Sun', sales: 3490, visits: 4300 },
];

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const renderContent = () => {
    switch(activeTab) {
      case 'Overview':
        return <OverviewTab />;
      case 'Products':
        return <ProductsTab />;
      default:
        return <div className="text-white">Module under construction</div>;
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold text-white tracking-widest">ADMIN<span className="text-sharshi-red">OS</span></h2>
          <p className="text-xs text-gray-500">v2.4.0-beta</p>
        </div>
        <nav className="mt-6">
          <AdminLink label="Overview" icon={<LayoutDashboard size={18} />} active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
          <AdminLink label="E-commerce" icon={<ShoppingBag size={18} />} active={activeTab === 'Products'} onClick={() => setActiveTab('Products')} />
          <AdminLink label="Streaming" icon={<Video size={18} />} active={activeTab === 'Streaming'} onClick={() => setActiveTab('Streaming')} />
          <AdminLink label="Blog & Content" icon={<FileText size={18} />} active={activeTab === 'Content'} onClick={() => setActiveTab('Content')} />
          <AdminLink label="Users" icon={<Users size={18} />} active={activeTab === 'Users'} onClick={() => setActiveTab('Users')} />
          <div className="my-4 border-t border-white/10 mx-4" />
          <AdminLink label="Settings" icon={<Settings size={18} />} active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto h-screen pb-20">
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 glass-panel sticky top-0 z-20">
          <h2 className="text-white font-medium">{activeTab}</h2>
          <div className="flex items-center space-x-4">
             <button className="text-gray-400 hover:text-white relative">
               <Bell size={20} />
               <span className="absolute top-0 right-0 w-2 h-2 bg-sharshi-red rounded-full animate-pulse" />
             </button>
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sharshi-red to-blue-500" />
          </div>
        </header>
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const AdminLink: React.FC<{ label: string, icon: React.ReactNode, active: boolean, onClick: () => void }> = ({ label, icon, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-6 py-3 text-sm font-medium transition-colors border-l-2 ${active ? 'border-sharshi-red bg-white/5 text-white' : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'}`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const OverviewTab: React.FC = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <StatCard title="Total Revenue" value="$45,231.89" change="+20.1%" icon={<DollarSign className="text-green-400" />} />
      <StatCard title="Active Users" value="2,350" change="+15.2%" icon={<Users className="text-blue-400" />} />
      <StatCard title="Total Sales" value="12,234" change="+5.4%" icon={<ShoppingBag className="text-purple-400" />} />
      <StatCard title="Avg. Visit" value="4m 32s" change="-1.2%" icon={<TrendingUp className="text-sharshi-red" />} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-panel p-6 rounded-xl">
        <h3 className="text-white font-bold mb-6">Traffic Analytics</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF0033" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#FF0033" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="visits" stroke="#FF0033" fillOpacity={1} fill="url(#colorVisits)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="glass-panel p-6 rounded-xl">
        <h3 className="text-white font-bold mb-6">Sales Performance</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }}
                itemStyle={{ color: '#fff' }}
              />
              <Line type="monotone" dataKey="sales" stroke="#00C8FF" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

const ProductsTab: React.FC = () => (
  <div className="glass-panel rounded-xl overflow-hidden">
    <div className="p-6 border-b border-white/10 flex justify-between items-center">
      <h3 className="text-white font-bold">Product Inventory</h3>
      <button className="bg-sharshi-red hover:bg-sharshi-crimson text-white px-4 py-2 rounded text-sm font-bold">
        + Add Product
      </button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-gray-400">
        <thead className="bg-white/5 text-gray-200 uppercase font-medium">
          <tr>
            <th className="px-6 py-4">Product Name</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Price</th>
            <th className="px-6 py-4">Stock</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {[1, 2, 3, 4, 5].map((i) => (
            <tr key={i} className="hover:bg-white/5 transition-colors">
              <td className="px-6 py-4 text-white">Quantum Processor v{i}.0</td>
              <td className="px-6 py-4">Hardware</td>
              <td className="px-6 py-4 text-white">$1,299.00</td>
              <td className="px-6 py-4">45</td>
              <td className="px-6 py-4"><span className="text-green-400 bg-green-400/10 px-2 py-1 rounded text-xs">Active</span></td>
              <td className="px-6 py-4"><button className="text-sharshi-blue hover:underline">Edit</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const StatCard: React.FC<{ title: string, value: string, change: string, icon: React.ReactNode }> = ({ title, value, change, icon }) => (
  <div className="glass-panel p-6 rounded-xl">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-gray-400 text-sm">{title}</p>
        <h4 className="text-2xl font-bold text-white mt-1">{value}</h4>
      </div>
      <div className="p-2 bg-white/5 rounded-lg">{icon}</div>
    </div>
    <span className={`text-xs font-medium ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
      {change} from last month
    </span>
  </div>
);

export default Admin;
