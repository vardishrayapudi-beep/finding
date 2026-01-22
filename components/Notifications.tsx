
import React from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, Clock } from 'lucide-react';
import { Notification } from '../types';

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Source Updated',
    message: 'The World Health Organization (WHO) dashboard has been re-verified with a 99% trust score.',
    type: 'success',
    timestamp: Date.now() - 3600000,
    read: false
  },
  {
    id: '2',
    title: 'Reliability Alert',
    message: 'Caution: Recent reports suggest a shift in neutrality for "DailyInsight.org". Use with care.',
    type: 'alert',
    timestamp: Date.now() - 86400000,
    read: true
  },
  {
    id: '3',
    title: 'New Contribution',
    message: 'You have earned 15 reputation points for verifying the new Physics repository.',
    type: 'info',
    timestamp: Date.now() - 172800000,
    read: true
  }
];

export const Notifications: React.FC = () => {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-900 serif">Intelligence Feed</h1>
        <button className="text-sm font-medium text-slate-500 hover:text-slate-900">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {MOCK_NOTIFICATIONS.map((notif) => (
          <div 
            key={notif.id} 
            className={`p-5 rounded-2xl border transition-all ${
              notif.read ? 'bg-white border-slate-100' : 'bg-slate-50 border-slate-200 ring-1 ring-slate-900/5 shadow-sm'
            }`}
          >
            <div className="flex gap-4">
              <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${
                notif.type === 'alert' ? 'bg-red-50 text-red-600' :
                notif.type === 'success' ? 'bg-emerald-50 text-emerald-600' :
                'bg-blue-50 text-blue-600'
              }`}>
                {notif.type === 'alert' ? <AlertTriangle size={20} /> :
                 notif.type === 'success' ? <CheckCircle size={20} /> :
                 <Info size={20} />}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-900">{notif.title}</h4>
                  {!notif.read && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  )}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  {notif.message}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  <Clock size={12} />
                  {new Date(notif.timestamp).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
