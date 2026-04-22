import React from 'react';
import { motion } from 'framer-motion';
import { Users, Clock, History } from 'lucide-react';

export default function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-brand-500/20 rounded-xl text-brand-400">
              <Users size={24} />
            </div>
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Total Served Today</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">124</div>
            </div>
          </div>
          <div className="text-xs text-green-400 flex items-center gap-1">↑ 12% from yesterday</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-yellow-500/20 rounded-xl text-yellow-400">
              <Clock size={24} />
            </div>
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Avg Handling Time</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">8.5 min</div>
            </div>
          </div>
          <div className="text-xs text-red-400 flex items-center gap-1">↓ 2% from yesterday</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-500/20 rounded-xl text-red-400">
              <History size={24} />
            </div>
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">No-show Rate</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">4.2%</div>
            </div>
          </div>
          <div className="text-xs text-green-400 flex items-center gap-1">Better than average</div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="glass-card p-6 h-80 flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Users per hour</h3>
          <div className="flex-1 flex items-end gap-2 justify-between mt-auto">
            {/* Mock Chart */}
            {[40, 60, 30, 80, 100, 70, 50, 40].map((val, idx) => (
              <div key={idx} className="w-full flex flex-col items-center gap-2 group">
                <div className="w-full bg-brand-500/20 rounded-t-sm relative group-hover:bg-brand-400 transition-colors" style={{ height: `${val}%` }}>
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 text-xs px-2 py-1 rounded shadow-lg transition-opacity whitespace-nowrap">
                    {val} users
                  </div>
                </div>
                <div className="text-xs text-slate-500">{9 + idx}am</div>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="glass-card p-6 h-80">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Service Efficiency</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 dark:text-slate-300">Counter 1</span>
                <span className="text-slate-600 dark:text-slate-400">85% efficiency</span>
              </div>
              <div className="h-2 bg-white dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} transition={{ duration: 1 }} className="h-full bg-brand-500"></motion.div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 dark:text-slate-300">Counter 2</span>
                <span className="text-slate-600 dark:text-slate-400">92% efficiency</span>
              </div>
              <div className="h-2 bg-white dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} transition={{ duration: 1 }} className="h-full bg-green-500"></motion.div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 dark:text-slate-300">Counter 3</span>
                <span className="text-slate-600 dark:text-slate-400">65% efficiency</span>
              </div>
              <div className="h-2 bg-white dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} transition={{ duration: 1 }} className="h-full bg-yellow-500"></motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
