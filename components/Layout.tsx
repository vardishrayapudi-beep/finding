
import React from 'react';
import { NAVIGATION_ITEMS } from '../constants.tsx';
import { AppTab, User } from '../types';
import { LogOut, User as UserIcon } from 'lucide-react';

interface LayoutProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  user: User | null;
  onLogout: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ activeTab, setActiveTab, user, onLogout, children }) => {
  return (
    <div className="flex h-screen bg-[#fcfcfc] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 bg-white flex flex-col hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <h1 className="font-bold text-xl tracking-tight text-slate-900">Veritas</h1>
          </div>

          <nav className="space-y-1">
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as AppTab)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium ${
                  activeTab === item.id
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                } ${item.primary ? 'mt-4 border border-slate-200' : ''}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-100">
          {user ? (
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                  <UserIcon size={16} />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-sm font-medium text-slate-900 truncate">{user.name}</span>
                  <span className="text-xs text-slate-500 truncate">{user.isPremium ? 'Pro Member' : 'Free Tier'}</span>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="text-sm text-slate-400 italic">Not logged in</div>
          )}
        </div>
      </aside>

      {/* Mobile Nav Overlay */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2 flex justify-between items-center z-50">
        {NAVIGATION_ITEMS.filter(i => !i.primary).map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as AppTab)}
            className={`flex flex-col items-center gap-1 p-2 rounded-md ${
              activeTab === item.id ? 'text-slate-900' : 'text-slate-400'
            }`}
          >
            {item.icon}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-auto pb-16 md:pb-0">
        {children}
      </main>
    </div>
  );
};
