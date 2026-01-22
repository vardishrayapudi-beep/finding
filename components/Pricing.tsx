
import React from 'react';
import { Check, Crown, Zap, ShieldCheck, Globe } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 serif mb-4">Elevate Your Research</h1>
        <p className="text-slate-500">Access advanced source validation and real-time citation analysis.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Free Plan */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col hover:border-slate-300 transition-all">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Standard</h3>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-bold text-slate-900">$0</span>
            <span className="text-slate-400">/mo</span>
          </div>
          <p className="text-sm text-slate-500 mb-8">Perfect for occasional researchers and fact-checking.</p>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <Check size={18} className="text-emerald-500" />
              Verified source chat
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <Check size={18} className="text-emerald-500" />
              10 research queries per day
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <Check size={18} className="text-emerald-500" />
              Access to public library
            </li>
          </ul>
          
          <button className="w-full py-3 border border-slate-200 rounded-xl font-bold text-slate-900 hover:bg-slate-50 transition-all">
            Current Plan
          </button>
        </div>

        {/* Pro Plan */}
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-8 flex flex-col shadow-2xl relative transform scale-105">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
            Recommended
          </div>
          
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-slate-900">Pro Researcher</h3>
            <Crown size={24} className="text-amber-500" />
          </div>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-bold text-slate-900">$19</span>
            <span className="text-slate-400">/mo</span>
          </div>
          <p className="text-sm text-slate-500 mb-8">For serious academics, journalists, and data analysts.</p>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-sm text-slate-800 font-medium">
              <Zap size={18} className="text-amber-500 fill-amber-500" />
              Unlimited AI Research
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-800 font-medium">
              <ShieldCheck size={18} className="text-blue-500" />
              Deep Citation Analysis
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-800 font-medium">
              <Globe size={18} className="text-purple-500" />
              Live Web Monitoring
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-800 font-medium">
              <Check size={18} className="text-emerald-500" />
              Early access to new features
            </li>
          </ul>
          
          <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg hover:shadow-xl active:scale-95">
            Upgrade to Pro
          </button>
        </div>
      </div>
    </div>
  );
};
