
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { ChatInterface } from './components/ChatInterface';
import { Library } from './components/Library';
import { Leaderboard } from './components/Leaderboard';
import { Notifications } from './components/Notifications';
import { Pricing } from './components/Pricing';
import { AppTab, User } from './types';
import { Mail, ArrowRight, Shield } from 'lucide-react';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.CHAT);
  const [email, setEmail] = useState('');
  const [user, setUser] = useState<User | null>(null);

  // Simple mock authentication
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setUser({
        id: 'u-1',
        email,
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        role: 'researcher',
        isPremium: false,
        contributions: 12,
        reputationScore: 450
      });
      setIsLoggedIn(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#fcfcfc] flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl">
              <span className="text-3xl font-bold">V</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 serif mb-3">Veritas Research</h1>
            <p className="text-slate-500">Professional-grade source verification and AI-assisted research.</p>
          </div>

          <form onSubmit={handleLogin} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Institutional Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-slate-900/5 focus:border-slate-900 transition-all"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-black transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Access Veritas <ArrowRight size={18} />
            </button>
            <p className="mt-6 text-center text-xs text-slate-400 px-4">
              By accessing Veritas, you agree to our Research Ethics Policy and Data Use Agreement.
            </p>
          </form>

          <div className="mt-12 flex justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-tighter">
                <Shield size={16} /> Verified Sources
             </div>
             <div className="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-tighter">
                <Shield size={16} /> Anti-Misinformation
             </div>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.CHAT: return <ChatInterface />;
      case AppTab.LIBRARY: return <Library />;
      case AppTab.LEADERBOARD: return <Leaderboard />;
      case AppTab.NOTIFICATIONS: return <Notifications />;
      case AppTab.UPGRADE: return <Pricing />;
      default: return <ChatInterface />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      user={user}
      onLogout={() => setIsLoggedIn(false)}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
