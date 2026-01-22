
import React from 'react';
import { Trophy, Medal, Award, Star } from 'lucide-react';

const TOP_RESEARCHERS = [
  { id: 1, name: 'Dr. Sarah Jenkins', specialty: 'Epidemiology', contributions: 124, score: 980 },
  { id: 2, name: 'Alex Rivera', specialty: 'Computer Science', contributions: 89, score: 945 },
  { id: 3, name: 'Marcus Chen', specialty: 'Environmental Policy', contributions: 156, score: 912 },
  { id: 4, name: 'Dr. Elena Vostok', specialty: 'Quantum Physics', contributions: 42, score: 889 },
  { id: 5, name: 'Jordan Smith', specialty: 'Journalism', contributions: 73, score: 820 },
];

export const Leaderboard: React.FC = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 serif mb-4">Community Impact</h1>
        <p className="text-slate-500 max-w-lg mx-auto">Recognizing the researchers who maintain our high standards of information credibility and source verification.</p>
      </div>

      {/* Top 3 Podium (Visual only for now) */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        {TOP_RESEARCHERS.slice(0, 3).map((r, i) => (
          <div key={r.id} className={`flex flex-col items-center p-6 rounded-2xl border ${
            i === 0 ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-900 border-slate-200'
          } ${i === 0 ? 'scale-110 z-10' : 'scale-100'}`}>
            <div className={`w-12 h-12 rounded-full mb-4 flex items-center justify-center ${
              i === 0 ? 'bg-amber-400 text-slate-900' : i === 1 ? 'bg-slate-200 text-slate-600' : 'bg-orange-100 text-orange-700'
            }`}>
              {i === 0 ? <Trophy size={24} /> : i === 1 ? <Medal size={24} /> : <Award size={24} />}
            </div>
            <span className="font-bold text-center leading-tight mb-1">{r.name}</span>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${i === 0 ? 'text-slate-400' : 'text-slate-500'}`}>
              {r.specialty}
            </span>
            <div className="mt-4 flex items-center gap-1 font-bold">
              <Star size={14} className={i === 0 ? 'text-amber-400' : 'text-slate-400'} fill="currentColor" />
              {r.score}
            </div>
          </div>
        ))}
      </div>

      {/* Table List */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Rank</th>
              <th className="px-6 py-4">Researcher</th>
              <th className="px-6 py-4">Field</th>
              <th className="px-6 py-4 text-center">Verifications</th>
              <th className="px-6 py-4 text-right">Reputation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {TOP_RESEARCHERS.map((r, idx) => (
              <tr key={r.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4 text-sm font-bold text-slate-400">#{idx + 1}</td>
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-900">{r.name}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium px-2 py-1 rounded bg-slate-100 text-slate-600">
                    {r.specialty}
                  </span>
                </td>
                <td className="px-6 py-4 text-center text-sm text-slate-600">{r.contributions}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1 font-bold text-slate-900">
                    <Star size={12} className="text-amber-400" fill="currentColor" />
                    {r.score}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
