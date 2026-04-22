import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bell, Navigation, LogOut, CheckCircle } from 'lucide-react';
import { useQueue } from '../../context/QueueContext';

export default function TokenDashboard() {
  const navigate = useNavigate();
  const { queue, myToken, leaveQueue, checkInQueue, rejoinQueue, currentServing, services } = useQueue();
  const [peopleAhead, setPeopleAhead] = useState(0);
  const [eta, setEta] = useState(0);
  const [notifiedFor, setNotifiedFor] = useState(new Set());

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (!myToken) {
      navigate('/user/home');
      return;
    }

    // Calculate position
    const waitingList = queue.filter(q => q.status === 'Waiting' && q.serviceId === myToken.serviceId);
    const myIndex = waitingList.findIndex(q => q.id === myToken.id);
    const activeService = services.find(s => s.id === myToken.serviceId);
    const avgWait = activeService ? activeService.avgTime : 12;
    const serving = currentServing(myToken.serviceId);
    
    if (myToken.status === 'Completed' || myToken.status === 'Missed') {
      // Handled by return UI
    } else if (myIndex !== -1) {
      setPeopleAhead(myIndex);
      setEta(myIndex * avgWait);
      
      if ("Notification" in window && Notification.permission === "granted") {
        if (myIndex === 5 && !notifiedFor.has(5)) {
          new Notification("Smart Queue", { body: "You are number 5 in the queue! Get ready." });
          setNotifiedFor(prev => new Set(prev).add(5));
        } else if (myIndex === 2 && !notifiedFor.has(2)) {
          new Notification("Smart Queue", { body: "You are number 2! Please head to the location now." });
          setNotifiedFor(prev => new Set(prev).add(2));
        }
      }
    } else if (serving?.id === myToken.id) {
      setPeopleAhead(0);
      setEta(0);
      
      if ("Notification" in window && Notification.permission === "granted" && !notifiedFor.has(0)) {
        new Notification("Smart Queue", { body: "It's your turn! Please go to the counter." });
        setNotifiedFor(prev => new Set(prev).add(0));
      }
    }
  }, [queue, myToken, navigate, currentServing, services, notifiedFor]);

  const handleLeave = () => {
    leaveQueue();
    navigate('/user/home');
  };

  if (!myToken) return null;

  const serving = currentServing(myToken.serviceId);
  const isMyTurn = serving?.id === myToken.id || myToken.status === 'Serving';
  const isApproaching = peopleAhead > 0 && peopleAhead <= 2;
  const isDone = myToken.status === 'Completed';
  const isMissed = myToken.status === 'Missed';
  const isCheckedIn = myToken.status === 'Checked-in';

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 pb-8 flex flex-col">
      <header className="p-4 flex items-center justify-between z-10 relative">
        <button onClick={() => navigate('/user/home')} className="w-10 h-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-900 dark:text-white">
          <ArrowLeft size={20} />
        </button>
        <button className="w-10 h-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-900 dark:text-white relative">
          <Bell size={20} />
          {isApproaching && <span className="absolute top-2 right-2 w-2 h-2 bg-brand-500 rounded-full animate-ping"></span>}
        </button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        {/* Glow Effects */}
        {isMyTurn ? (
          <div className="absolute inset-0 bg-green-500/10 animate-pulse z-0"></div>
        ) : isApproaching ? (
          <div className="absolute inset-0 bg-yellow-500/10 animate-pulse z-0"></div>
        ) : (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/20 rounded-full blur-[100px] z-0"></div>
        )}

        {isDone ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center z-10">
            <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">You're Done!</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">Thank you for using QueueX.</p>
            <button onClick={() => navigate('/user/home')} className="bg-white dark:bg-slate-800 hover:bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white px-8 py-3 rounded-xl transition-colors">
              Return Home
            </button>
          </motion.div>
        ) : isMissed ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center z-10 max-w-sm w-full">
            <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <LogOut size={48} className="text-red-500" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">You Missed Your Turn</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">You didn't check in on time and lost your place.</p>
            <div className="space-y-4">
              <button onClick={() => rejoinQueue(myToken.id || myToken._id)} className="w-full bg-brand-600 hover:bg-brand-500 text-slate-900 dark:text-white px-8 py-3 rounded-xl transition-colors font-bold shadow-lg shadow-brand-500/20">
                Rejoin Queue
              </button>
              <button onClick={() => navigate('/user/home')} className="w-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white px-8 py-3 rounded-xl transition-colors">
                Return Home
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            className="text-center w-full max-w-sm relative z-10"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            {/* Status Badge */}
            <div className="mb-8 flex justify-center">
              <div className={`px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 ${
                isMyTurn ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                isCheckedIn ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                isApproaching ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}>
                <span className={`w-2 h-2 rounded-full ${isMyTurn ? 'bg-green-400 animate-pulse' : isCheckedIn ? 'bg-blue-400 animate-pulse' : isApproaching ? 'bg-yellow-400 animate-pulse' : 'bg-slate-400'}`}></span>
                {isMyTurn ? 'Your Turn Now!' : isCheckedIn ? 'Checked-in & Waiting' : isApproaching ? 'Approaching Soon' : 'Waiting...'}
              </div>
            </div>

            {/* Token Circle */}
            <div className="relative w-64 h-64 mx-auto mb-10">
              {/* Animated rings */}
              <div className="absolute inset-0 rounded-full border-2 border-slate-700/50"></div>
              {!isMyTurn && (
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-500 transition-all duration-1000" strokeDasharray="301.59" strokeDashoffset={301.59 - (301.59 * (10 - Math.min(10, peopleAhead))) / 10} />
                </svg>
              )}
              {isMyTurn && (
                <div className="absolute inset-0 rounded-full border-4 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)] animate-pulse"></div>
              )}
              
              <div className="absolute inset-2 bg-white dark:bg-slate-800 rounded-full flex flex-col items-center justify-center border border-slate-700/50 shadow-inner shadow-black/50">
                <div className="text-slate-600 dark:text-slate-400 text-sm font-medium tracking-widest uppercase mb-1">Token No.</div>
                <div className={`text-6xl font-black tracking-tight ${isMyTurn ? 'text-green-400' : 'text-slate-900 dark:text-white'}`}>
                  {myToken.token}
                </div>
              </div>
            </div>

            {/* Metrics */}
            {!isMyTurn && (
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="glass-card p-4 rounded-2xl border border-slate-300 dark:border-slate-700">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{peopleAhead}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">People Ahead</div>
                </div>
                <div className="glass-card p-4 rounded-2xl border border-slate-300 dark:border-slate-700">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{eta}<span className="text-lg">m</span></div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">Est. Wait</div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3">
              {isMyTurn ? (
                <div className="w-full bg-green-500 text-slate-900 dark:text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/25 flex items-center justify-center gap-2">
                  <CheckCircle size={20} /> Please proceed to counter
                </div>
              ) : isCheckedIn ? (
                <div className="w-full bg-blue-500/20 border border-blue-500/50 text-blue-600 dark:text-blue-400 font-bold py-4 rounded-xl flex items-center justify-center gap-2">
                  <CheckCircle size={20} /> Verified Arrival
                </div>
              ) : (
                <button 
                  onClick={() => checkInQueue(myToken.id || myToken._id)}
                  className="w-full bg-brand-600 hover:bg-brand-500 text-slate-900 dark:text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-brand-500/25 active:scale-95 flex items-center justify-center gap-2"
                >
                  <Navigation size={20} /> I'm at the location (Check-in)
                </button>
              )}
              
              {!isMyTurn && (
                <button onClick={handleLeave} className="w-full bg-white dark:bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-700 dark:text-slate-300 font-medium py-4 rounded-xl transition-all border border-slate-300 dark:border-slate-700 flex items-center justify-center gap-2">
                  <LogOut size={18} /> Leave Queue
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
