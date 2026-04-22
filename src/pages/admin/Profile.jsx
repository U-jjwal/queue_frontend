import React, { useState } from 'react';
import { useQueue } from '../../context/QueueContext';
import { Save, Building2, MapPin, Loader } from 'lucide-react';
import axios from 'axios';

export default function AdminProfile() {
  const { currentAdmin, getAuthHeaders, setCurrentAdmin } = useQueue();
  const [formData, setFormData] = useState({
    businessName: currentAdmin?.businessName || '',
    phone: currentAdmin?.phone || '',
    email: currentAdmin?.email || '',
    location: currentAdmin?.location || 'Surat'
  });
  const [isLocating, setIsLocating] = useState(false);

  const detectLocation = () => {
    if ("geolocation" in navigator) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await res.json();
            if (data && data.address) {
              const city = data.address.city || data.address.town || data.address.village || data.address.state_district;
              if (city) setFormData({...formData, location: city});
            }
          } catch (err) {
            console.error("Reverse geocoding failed", err);
          } finally {
            setIsLocating(false);
          }
        },
        (error) => {
          alert('Please enable location access to auto-detect.');
          setIsLocating(false);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!currentAdmin) return;
    try {
      const res = await axios.put(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/admin/profile/${currentAdmin.id || currentAdmin._id}`, formData);
      setCurrentAdmin(res.data);
      alert('Business Profile updated successfully');
    } catch (err) {
      alert('Failed to update profile');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Business Profile</h1>
      
      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-brand-500/20 flex items-center justify-center text-brand-400">
            <Building2 size={32} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{formData.businessName}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">Admin Account</p>
          </div>
        </div>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Business Name</label>
            <input 
              type="text" 
              value={formData.businessName}
              onChange={(e) => setFormData({...formData, businessName: e.target.value})}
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
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Location</label>
              <button 
                type="button" 
                onClick={detectLocation}
                disabled={isLocating}
                className="text-xs text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
              >
                {isLocating ? <Loader size={12} className="animate-spin" /> : <MapPin size={12} />}
                Auto-detect
              </button>
            </div>
            <input 
              type="text" 
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          
          <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-slate-900 dark:text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors mt-6">
            <Save size={18} /> Update Business Profile
          </button>
        </form>
      </div>
    </div>
  );
}
