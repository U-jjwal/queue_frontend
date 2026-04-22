import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Clock, Users, ArrowRight, UserCircle, Building2, ArrowLeft } from 'lucide-react';
import { useQueue } from '../../context/QueueContext';
import axios from 'axios';

export default function UserHome() {
  const navigate = useNavigate();
  const { services, myToken, waitingUsers, currentUser } = useQueue();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(currentUser?.location || 'Surat');
  const [locationError, setLocationError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  const categories = ['All', 'Hospital', 'Bank', 'Government', 'Retail', 'Restaurant'];

  React.useEffect(() => {
    if (currentUser?.location) {
      setSelectedLocation(currentUser.location);
    } else if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            setLocationError('');
            const { latitude, longitude } = position.coords;
            const res = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = res.data;
            if (data && data.address) {
              const city = data.address.city || data.address.town || data.address.village || data.address.state_district;
              if (city) setSelectedLocation(city);
            }
          } catch (err) {
            console.error("Reverse geocoding failed", err);
          }
        },
        (error) => {
          setLocationError('Please enable location access for accurate nearby services.');
        }
      );
    }
  }, []);

  // Extract unique locations from services for the dropdown
  let locations = [...new Set(services.map(s => s.location))];
  
  if (selectedLocation && !locations.includes(selectedLocation)) {
    locations.unshift(selectedLocation);
  }

  // Filter services by search query, location, and category
  const filteredServices = services.filter(service => {
    const searchTarget = (service.businessName + " " + service.name).toLowerCase();
    const matchesSearch = searchTarget.includes(searchQuery.toLowerCase());
    const matchesLocation = service.location.toLowerCase() === selectedLocation.toLowerCase();
    const matchesCategory = activeCategory === 'All' || service.type === activeCategory;
    return matchesSearch && matchesLocation && matchesCategory;
  });

  const groupedBusinesses = Object.values(filteredServices.reduce((acc, service) => {
    if (!acc[service.adminId]) {
      acc[service.adminId] = {
        id: service.adminId,
        businessName: service.businessName,
        type: service.type,
        location: service.location,
        services: [],
        totalWaiting: 0
      };
    }
    acc[service.adminId].services.push(service);
    acc[service.adminId].totalWaiting += waitingUsers(service.id || service._id);
    return acc;
  }, {}));

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md sticky top-0 z-20 border-b border-slate-700/50 p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Hello, User</h1>
            <div className="flex items-center gap-1 mt-1">
              <MapPin size={14} className="text-brand-400" />
              <select 
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="bg-transparent text-brand-400 text-sm font-medium focus:outline-none appearance-none cursor-pointer"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">{loc}</option>
                ))}
                {locations.length === 0 && <option value="Surat">Surat</option>}
              </select>
            </div>
          </div>
          <Link to="/user/profile" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border border-slate-400 dark:border-slate-600 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300 hover:border-brand-500 transition-colors">
            <UserCircle size={24} />
          </Link>
        </div>
        
        {locationError && (
          <div className="bg-yellow-500/10 border border-yellow-500/50 text-yellow-500 p-2 rounded-lg mb-4 text-xs">
            {locationError}
          </div>
        )}
        
        {/* Search */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search services in ${selectedLocation}...`}
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl pl-10 pr-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 text-sm transition-colors"
          />
        </div>
      </header>

      {/* Active Token Banner */}
      {myToken && (
        <div className="p-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => navigate('/user/token')}
            className="bg-gradient-to-r from-brand-600 to-blue-600 rounded-2xl p-4 flex items-center justify-between cursor-pointer shadow-lg shadow-brand-500/25 active:scale-[0.98] transition-transform"
          >
            <div>
              <div className="text-white/80 text-xs font-medium uppercase tracking-wider mb-1">Active Queue</div>
              <div className="text-slate-900 dark:text-white font-bold text-lg">{myToken.token}</div>
            </div>
            <div className="flex items-center gap-2 text-slate-900 dark:text-white">
              <span className="text-sm font-medium">View Status</span>
              <ArrowRight size={16} />
            </div>
          </motion.div>
        </div>
      )}

      {/* Categories */}
      {!selectedBusiness && (
        <div className="px-4 mt-2 mb-2 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 w-max pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-brand-500 text-slate-900 dark:text-white shadow-lg shadow-brand-500/25' 
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700 hover:text-slate-900 dark:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dynamic Content */}
      <div className="p-4 space-y-4">
        {selectedBusiness ? (
          <>
            <div className="flex items-center mb-4">
              <button onClick={() => setSelectedBusiness(null)} className="flex items-center gap-2 text-brand-600 dark:text-brand-400 font-bold hover:underline">
                <ArrowLeft size={18} /> Back to Businesses
              </button>
            </div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedBusiness.businessName}</h2>
              <span className="text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 px-2 py-1 rounded-md">{selectedBusiness.services.length} counters</span>
            </div>
            
            <div className="space-y-3">
              <AnimatePresence>
                {selectedBusiness.services.map((service, idx) => (
                  <motion.div 
                    key={service.id || service._id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => navigate(`/user/service/${service.id || service._id}`)}
                    className="glass-card p-4 flex items-center cursor-pointer active:scale-[0.98] transition-transform group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center mr-4 border border-slate-300 dark:border-slate-700 group-hover:border-brand-500/50 transition-colors">
                      <span className="text-lg font-bold text-brand-400">{service.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900 dark:text-white text-base leading-tight">{service.name}</h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-600 dark:text-slate-400">
                        <span className="flex items-center gap-1"><Users size={12} /> {waitingUsers(service.id || service._id)} waiting</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> ~{service.avgTime}m avg</span>
                      </div>
                    </div>
                    <ArrowRight size={18} className="text-slate-500 group-hover:text-brand-400 transition-colors" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Nearby Businesses</h2>
              <span className="text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 px-2 py-1 rounded-md">{groupedBusinesses.length} found</span>
            </div>
            
            <div className="space-y-3">
              <AnimatePresence>
                {groupedBusinesses.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-10 text-slate-500"
                  >
                    No businesses found in {selectedLocation}.
                  </motion.div>
                ) : (
                  groupedBusinesses.map((business, idx) => (
                    <motion.div 
                      key={business.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedBusiness(business)}
                      className="glass-card p-4 flex items-center cursor-pointer active:scale-[0.98] transition-transform group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center mr-4 border border-brand-500/30 group-hover:border-brand-500 transition-colors">
                        <Building2 size={24} className="text-brand-500" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-900 dark:text-white text-base leading-tight">{business.businessName}</h3>
                        <div className="flex items-center gap-3 mt-1 text-xs text-slate-600 dark:text-slate-400">
                          <span className="flex items-center gap-1"><Building2 size={12} /> {business.services.length} counters</span>
                          <span className="flex items-center gap-1"><Users size={12} /> {business.totalWaiting} waiting total</span>
                        </div>
                      </div>
                      <ArrowRight size={18} className="text-slate-500 group-hover:text-brand-400 transition-colors" />
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
