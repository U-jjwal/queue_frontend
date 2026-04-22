import React, { useState } from 'react';

export default function AdminSettings() {
  const [gracePeriod, setGracePeriod] = useState(5);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Business Settings</h1>
      
      <div className="glass-card p-6 md:p-8 space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Business Name</label>
            <input 
              type="text" 
              defaultValue="QueueX Technologies"
              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Opening Time</label>
              <input 
                type="time" 
                defaultValue="09:00"
                className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
            />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Closing Time</label>
              <input 
                type="time" 
                defaultValue="18:00"
                className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
            />
            </div>
          </div>
        </div>

        <hr className="border-slate-300 dark:border-slate-700" />

        <div className="space-y-4">
          <h3 className="text-lg font-medium text-slate-900 dark:text-white">Smart Queue Behaviors</h3>
          
          <div>
            <div className="flex justify-between mb-1">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Grace Period (Minutes)</label>
              <span className="text-brand-400 font-bold">{gracePeriod} min</span>
            </div>
            <input 
              type="range" 
              min="0" max="30" step="1"
              value={gracePeriod}
              onChange={(e) => setGracePeriod(e.target.value)}
              className="w-full accent-brand-500 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
              Time given to a user to arrive before they are marked as missed and skipped.
            </p>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-slate-700/50 mt-4">
            <div>
              <div className="font-medium text-slate-900 dark:text-white">Enable GPS Proximity Check-in</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Users must be within 500m to check-in</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
