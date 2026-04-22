import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQueue } from '../../context/QueueContext';
import axios from 'axios';

export default function UserLogin() {
  const [email, setEmail] = useState('user@queuex.com');
  const [password, setPassword] = useState('user123');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setCurrentUser } = useQueue();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/login-user`, { email, password });
      setCurrentUser(res.data.user);
      navigate('/user/home');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col p-4 relative overflow-hidden">
      <motion.div 
        animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] bg-brand-500/30 dark:bg-brand-600/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, -50, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-15%] right-[-10%] w-[500px] h-[500px] bg-pink-500/20 dark:bg-pink-600/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.1, 1], x: [0, 20, 0], y: [0, 50, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-amber-500/20 dark:bg-amber-600/20 rounded-full blur-[100px] pointer-events-none"
      />
      <div className="flex-1 flex items-center justify-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card max-w-sm w-full p-8 shadow-2xl shadow-brand-900/20 border border-slate-700/50"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-tr from-brand-400 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-brand-500/30">
              <span className="text-3xl font-black text-slate-900 dark:text-white">Q</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Welcome Back</h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Sign in to skip the line</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-100/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3.5 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-100/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3.5 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 text-slate-900 dark:text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-brand-500/25 active:scale-95 mt-4"
            >
              Sign In
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
            Don't have an account? <Link to="/user/register" className="text-brand-400 font-medium hover:text-brand-300 transition-colors">Sign up</Link>
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-800/50 text-center text-xs">
            <Link to="/admin/login" className="text-slate-500 hover:text-slate-700 dark:text-slate-300 transition-colors font-medium">Are you a Business? Go to Admin Portal</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
