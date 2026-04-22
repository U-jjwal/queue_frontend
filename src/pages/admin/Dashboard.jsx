import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, SkipForward, CheckCircle, UserPlus, Star } from 'lucide-react';
import { useQueue } from '../../context/QueueContext';

export default function AdminDashboard() {
  const { services, getActiveQueue, currentServing, waitingUsers, callNext, markDone, skipUser, addWalkIn } = useQueue();
  const [activeTab, setActiveTab] = useState(services[0]?.id);
  const [newWalkInName, setNewWalkInName] = useState('');
  const [isPriority, setIsPriority] = useState(false);

  const activeService = services.find(s => s.id === activeTab) || services[0];
  const activeQueue = activeService ? getActiveQueue(activeService.id) : [];
  const servingNow = activeService ? currentServing(activeService.id) : null;
  const waitingCount = activeService ? waitingUsers(activeService.id) : 0;

  const handleAddWalkIn = (e) => {
    e.preventDefault();
    if (newWalkInName.trim() && activeService) {
      addWalkIn(activeService.id, newWalkInName, isPriority);
      setNewWalkInName('');
      setIsPriority(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Department Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {services.map(service => (
          <button
            key={service.id}
            onClick={() => setActiveTab(service.id)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              activeTab === service.id
                ? 'bg-brand-600 text-slate-900 dark:text-white shadow-lg shadow-brand-500/20'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-200 hover:bg-slate-200 dark:bg-slate-700'
            }`}
          >
            {service.name} ({service.location})
          </button>
        ))}
      </div>

      {!activeService ? (
        <div className="text-center text-slate-600 dark:text-slate-400 p-8">No departments found. Please create one in Setup.</div>
      ) : (
        <>
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} key={`serving-${activeTab}`} className="glass-card p-6 flex flex-col justify-center">
              <h3 className="text-slate-600 dark:text-slate-400 font-medium mb-1">Now Serving</h3>
              <div className="text-4xl font-bold text-brand-400">
                {servingNow ? servingNow.token : '--'}
              </div>
              {servingNow && <div className="text-sm text-slate-700 dark:text-slate-300 mt-1">{servingNow.name}</div>}
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} key={`waiting-${activeTab}`} className="glass-card p-6 flex flex-col justify-center">
              <h3 className="text-slate-600 dark:text-slate-400 font-medium mb-1">Waiting Users</h3>
              <div className="text-4xl font-bold text-slate-900 dark:text-white">{waitingCount}</div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} key={`avg-${activeTab}`} className="glass-card p-6 flex flex-col justify-center">
              <h3 className="text-slate-600 dark:text-slate-400 font-medium mb-1">Avg Wait Time</h3>
              <div className="text-4xl font-bold text-slate-900 dark:text-white">{activeService.avgTime} <span className="text-lg text-slate-600 dark:text-slate-400">mins</span></div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Queue Management */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Live Queue - {activeService.name}</h2>
                <div className="flex gap-2">
                  <button onClick={() => callNext(activeService.id)} className="bg-brand-600 hover:bg-brand-500 text-slate-900 dark:text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-brand-500/20">
                    <Play size={16} /> Call Next
                  </button>
                </div>
              </div>
              
              <div className="glass-card overflow-hidden">
                <div className="grid grid-cols-4 gap-4 p-4 border-b border-slate-700/50 text-sm font-medium text-slate-600 dark:text-slate-400">
                  <div>Token</div>
                  <div className="col-span-2">User</div>
                  <div className="text-right">Actions</div>
                </div>
                
                <div className="divide-y divide-slate-700/30">
                  <AnimatePresence mode="popLayout">
                    {activeQueue.length === 0 ? (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-8 text-center text-slate-500">
                        Queue is empty
                      </motion.div>
                    ) : (
                      activeQueue.map((user) => (
                        <motion.div
                          key={user.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className={`grid grid-cols-4 gap-4 p-4 items-center ${user.status === 'Serving' ? 'bg-brand-500/10 border-l-2 border-brand-500' : ''}`}
                        >
                          <div className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                            {user.token}
                            {user.priority && <Star size={14} className="text-yellow-500 fill-yellow-500" />}
                          </div>
                          <div className="col-span-2">
                            <div className="font-medium text-slate-900 dark:text-white">{user.name}</div>
                            <div className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                              <span className={`inline-block w-2 h-2 rounded-full ${user.status === 'Serving' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></span>
                              {user.status}
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            {user.status === 'Serving' ? (
                              <button onClick={() => markDone(user.id)} className="p-2 text-green-400 hover:bg-green-500/20 rounded-lg transition-colors" title="Mark Done">
                                <CheckCircle size={18} />
                              </button>
                            ) : null}
                            <button onClick={() => skipUser(user.id)} className="p-2 text-slate-600 dark:text-slate-400 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-colors" title="Skip">
                              <SkipForward size={18} />
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Add Walk-in */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Walk-in</h2>
              <div className="glass-card p-6">
                <form onSubmit={handleAddWalkIn} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">User Name</label>
                    <input 
                      type="text" 
                      value={newWalkInName}
                      onChange={(e) => setNewWalkInName(e.target.value)}
                      placeholder="Enter name"
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPriority(!isPriority)}
                      className={`flex-1 py-2 rounded-lg border flex items-center justify-center gap-2 transition-all ${
                        isPriority ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-500' : 'bg-slate-100/50 dark:bg-slate-900/50 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Star size={16} /> Priority
                    </button>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-slate-200 dark:bg-slate-700 hover:bg-slate-600 text-slate-900 dark:text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <UserPlus size={18} /> Add to Queue
                  </button>
                </form>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
