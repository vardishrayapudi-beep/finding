
import React from 'react';
import { MOCK_SOURCES } from '../constants.tsx';
import { ExternalLink, ShieldCheck, Star, Info } from 'lucide-react';
import { Source } from '../types';

export const Library: React.FC = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 serif">Verified Repository</h1>
          <p className="text-slate-500 mt-2">Curated databases and publications maintained by our researcher community.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            Filter by Field
          </button>
          <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-black transition-colors">
            Suggest Source
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_SOURCES.map((source, idx) => (
          <SourceCard key={idx} source={source} />
        ))}
      </div>
    </div>
  );
};

const SourceCard: React.FC<{ source: Source }> = ({ source }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden group hover:border-slate-400 transition-all shadow-sm hover:shadow-md flex flex-col">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div className="px-2 py-1 rounded bg-slate-100 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
            {source.category}
          </div>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
            source.trustScore > 90 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
          }`}>
            <Star size={12} fill="currentColor" />
            {source.trustScore}% Trust
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
          {source.name}
          <ShieldCheck size={18} className="text-blue-500" />
        </h3>
        <p className="text-sm text-slate-600 line-clamp-3 mb-4 leading-relaxed">
          {source.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400 font-medium">Authority Score</span>
            <span className="text-slate-900 font-bold">{source.authorityScore}%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-slate-900 h-full rounded-full transition-all duration-1000" 
              style={{ width: `${source.authorityScore}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {source.pros.slice(0, 2).map((pro, i) => (
            <span key={i} className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
              + {pro}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Last Verified</span>
          <span className="text-xs text-slate-600">{source.lastVerified}</span>
        </div>
        <a 
          href={source.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 hover:border-slate-900 transition-all shadow-sm"
        >
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
};
