import React, { useState } from 'react';
import { useQueue } from '../../context/QueueContext';
import { Save, User } from 'lucide-react';
import axios from 'axios';

export default function UserProfile() {
  const { currentUser, setCurrentUser } = useQueue();
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    location: currentUser?.location || 'Surat'
  });

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    try {
      const res = await axios.put(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/user/profile/${currentUser.id || currentUser._id}`, formData);
      setCurrentUser(res.data);
      alert('Profile updated successfully');
    } catch (err) {
      alert('Failed to update profile');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 pb-20 p-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">My Profile</h1>
      <div className="glass-card p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-900 dark:text-white">
            <User size={32} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{formData.name}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">User Account</p>
          </div>
        </div>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
            <input 
              type="email" disabled
              value={formData.email}
              className="w-full bg-white/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-600 dark:text-slate-400 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
            <input 
              type="tel" 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
            <input 
              type="text" 
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          
          <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-slate-900 dark:text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors mt-6">
            <Save size={18} /> Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
