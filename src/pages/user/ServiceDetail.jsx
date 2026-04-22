import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Users, Navigation } from 'lucide-react';
import { useQueue } from '../../context/QueueContext';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { services, joinQueue, myToken, waitingUsers } = useQueue();

  const service = services.find(s => s.id === id) || services[0];
  const waitingCount = waitingUsers(service.id);

  const handleJoin = () => {
    if (!myToken) {
      joinQueue(service.id);
    }
    navigate('/user/token');
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 pb-24">
      {/* Cover */}
      <div className="h-48 bg-white dark:bg-slate-800 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-0"></div>
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-10 w-10 h-10 bg-black/30 backdrop-blur rounded-full flex items-center justify-center text-slate-900 dark:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="absolute bottom-4 left-4 z-10">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg border-2 border-slate-900 text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {service.name.charAt(0)}
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{service.name}</h1>
          <p className="text-sm text-slate-700 dark:text-slate-300">{service.location}</p>
        </div>
      </div>

      <div className="p-4 space-y-6 -mt-2">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-4 flex flex-col items-center justify-center text-center">
            <Users size={24} className="text-brand-400 mb-2" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{waitingCount}</div>
            <div className="text-xs text-slate-600 dark:text-slate-400">People Waiting</div>
          </div>
          <div className="glass-card p-4 flex flex-col items-center justify-center text-center">
            <Clock size={24} className="text-yellow-400 mb-2" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{service.avgTime}m</div>
            <div className="text-xs text-slate-600 dark:text-slate-400">Est. Wait per Person</div>
          </div>
        </div>

        <div className="glass-card p-5 space-y-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white dark:bg-slate-800 rounded-full text-brand-400">
              <Navigation size={20} />
            </div>
            <div>
              <h3 className="font-medium text-slate-900 dark:text-white mb-1">Location Details</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                123 Main Street, Commerce Center<br/>
                {service.location}<br/>
                2.4 km away
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-800">
        <button 
          onClick={handleJoin}
          disabled={!!myToken}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${
            myToken 
              ? 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 cursor-not-allowed' 
              : 'bg-brand-600 hover:bg-brand-500 text-slate-900 dark:text-white shadow-brand-500/25'
          }`}
        >
          {myToken ? 'Already in a Queue' : 'Join Queue Now'}
        </button>
      </div>
    </div>
  );
}
