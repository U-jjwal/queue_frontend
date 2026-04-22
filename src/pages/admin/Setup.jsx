import React, { useState } from 'react';
import { Save, Plus, Building2, MapPin, Trash2, Loader } from 'lucide-react';
import { useQueue } from '../../context/QueueContext';
import { motion } from 'framer-motion';

export default function AdminSetup() {
  const { services, addService, deleteService } = useQueue();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    avgTime: 10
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

  const handleAddService = (e) => {
    e.preventDefault();
    if (formData.name && formData.location) {
      addService(formData.name, formData.location, formData.avgTime);
      setFormData({ name: '', location: '', avgTime: 10 });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Queue & Department Setup</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add New Department Form */}
        <div className="glass-card p-6 space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus size={20} className="text-brand-400" /> Create New Department
          </h2>
          <form onSubmit={handleAddService} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Department / Service Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="e.g. Cash Counter, Emergency Ward"
                className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">City / Location</label>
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
                required
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                placeholder="e.g. Surat, Bhopal, Mumbai"
                className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Avg Handling Time (min)</label>
              <input 
                type="number" 
                required
                min="1"
                value={formData.avgTime}
                onChange={(e) => setFormData({...formData, avgTime: e.target.value})}
                className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>
            
            <div className="pt-4">
              <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-slate-900 dark:text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <Save size={18} /> Save Department
              </button>
            </div>
          </form>
        </div>

        {/* Existing Departments */}
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 size={20} className="text-brand-400" /> Existing Departments
          </h2>
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
            {services.map(service => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={service.id} 
                className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 flex flex-col gap-1"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{service.name}</span>
                    <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded-md mt-1 inline-block">{service.location}</span>
                  </div>
                  <button 
                    onClick={() => {
                      if(window.confirm('Are you sure you want to delete this queue?')) {
                        deleteService(service.id || service._id);
                      }
                    }}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                    title="Delete Queue"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Avg Time: {service.avgTime} min
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
