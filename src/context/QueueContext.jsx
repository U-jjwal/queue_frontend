import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const QueueContext = createContext();

export const useQueue = () => useContext(QueueContext);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Globally set Axios to always send/receive cookies
axios.defaults.withCredentials = true;

export const QueueProvider = ({ children }) => {
  const [services, setServices] = useState([]);
  const [queue, setQueue] = useState([]);
  const [myToken, setMyToken] = useState(null);
  
  // Auth states
  const [currentUser, setCurrentUser] = useState(null);
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // We no longer need to manually attach the token header since HTTP-Only cookies handle it automatically
  const getAuthHeaders = () => {
    return { 'Content-Type': 'application/json' };
  };

  // Check auth on load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(`${API_URL}/auth/me`);
        const data = res.data;
        if (data.role === 'admin') setCurrentAdmin(data.user);
        else setCurrentUser(data.user);
      } catch (err) {
        console.error("Auth check failed, no valid session", err);
      } finally {
        setLoadingAuth(false);
      }
    };
    checkAuth();
  }, []);

  // Initial Data Fetch
  const fetchData = async () => {
    if (!currentUser && !currentAdmin) return;
    try {
      if (currentAdmin) {
        const res = await axios.get(`${API_URL}/admin/services/${currentAdmin.id || currentAdmin._id}`);
        setServices(res.data || []);
      } else if (currentUser) {
        const res = await axios.get(`${API_URL}/services`);
        setServices(res.data || []);
      }
      
      const qRes = await axios.get(`${API_URL}/queue`);
      const qData = qRes.data || [];
      setQueue(qData);
      
      // Update myToken if user is logged in
      if (currentUser) {
        const userId = currentUser.id || currentUser._id;
        const myActiveQueue = qData.find(q => q.userId === userId && (q.status === 'Waiting' || q.status === 'Serving'));
        setMyToken(myActiveQueue || null);
      }
    } catch (err) {
      console.error("Fetch error", err);
    }
  };

  useEffect(() => {
    if (!loadingAuth) {
      fetchData();
      const interval = setInterval(fetchData, 3000); // Poll every 3 seconds
      return () => clearInterval(interval);
    }
  }, [currentAdmin, currentUser, loadingAuth]);

  // Auth Actions
  const loginUser = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login-user`, { email, password });
      const data = res.data;
      setCurrentUser(data.user);
      return data.user;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Login failed');
    }
  };

  const registerUser = async (userData) => {
    try {
      const res = await axios.post(`${API_URL}/auth/register-user`, userData);
      const data = res.data;
      setCurrentUser(data.user);
      return data.user;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Registration failed');
    }
  };

  const loginAdmin = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login-admin`, { email, password });
      const data = res.data;
      setCurrentAdmin(data.admin);
      return data.admin;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Login failed');
    }
  };

  const registerAdmin = async (adminData) => {
    try {
      const res = await axios.post(`${API_URL}/auth/register-admin`, adminData);
      const data = res.data;
      setCurrentAdmin(data.admin);
      return data.admin;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Registration failed');
    }
  };

  const logout = async () => {
    try {
      await axios.get(`${API_URL}/auth/logout`);
    } catch (err) {
      console.error("Logout failed", err);
    }
    setCurrentUser(null);
    setCurrentAdmin(null);
    setMyToken(null);
  };

  // Admin Actions
  const addService = async (name, location, avgTime) => {
    if (!currentAdmin) return;
    await axios.post(`${API_URL}/admin/services`, 
      { adminId: currentAdmin.id || currentAdmin._id, name, location, avgTime }
    );
    fetchData();
  };

  const deleteService = async (serviceId) => {
    if (!currentAdmin) return;
    await axios.delete(`${API_URL}/admin/services/${serviceId}`);
    fetchData();
  };

  const callNext = async (serviceId) => {
    await axios.post(`${API_URL}/queue/call-next`, { serviceId });
    fetchData();
  };

  const markDone = async (id) => {
    await axios.post(`${API_URL}/queue/update-status`, { id, status: 'Completed' });
    fetchData();
  };

  const skipUser = async (id) => {
    await axios.post(`${API_URL}/queue/update-status`, { id, status: 'Missed' });
    fetchData();
  };

  const addWalkIn = async (serviceId, name, isPriority = false) => {
    await axios.post(`${API_URL}/queue/walkin`, { serviceId, name, priority: isPriority });
    fetchData();
  };

  // User Actions
  const joinQueue = async (serviceId) => {
    if (!currentUser) return;
    await axios.post(`${API_URL}/queue/join`, 
      { serviceId, userId: currentUser.id || currentUser._id, name: currentUser.name }
    );
    fetchData();
  };

  const leaveQueue = async () => {
    if (myToken) {
      await skipUser(myToken.id || myToken._id);
      setMyToken(null);
    }
  };

  const checkInQueue = async (id) => {
    await axios.post(`${API_URL}/queue/checkin`, { id });
    fetchData();
  };

  const rejoinQueue = async (id) => {
    await axios.post(`${API_URL}/queue/rejoin`, { id });
    fetchData();
  };

  // Helpers
  const getActiveQueue = (serviceId) => queue.filter(q => q.serviceId === serviceId && q.status !== 'Completed' && q.status !== 'Missed');
  const currentServing = (serviceId) => queue.find(q => q.serviceId === serviceId && q.status === 'Serving');
  const waitingUsers = (serviceId) => queue.filter(q => q.serviceId === serviceId && q.status === 'Waiting').length;

  return (
    <QueueContext.Provider value={{
      currentUser, setCurrentUser, currentAdmin, setCurrentAdmin, loginUser, registerUser, loginAdmin, registerAdmin, logout, loadingAuth, getAuthHeaders,
      queue, services, addService, deleteService, getActiveQueue, currentServing, waitingUsers,
      callNext, markDone, skipUser, addWalkIn,
      myToken, joinQueue, leaveQueue, checkInQueue, rejoinQueue
    }}>
      {children}
    </QueueContext.Provider>
  );
};
