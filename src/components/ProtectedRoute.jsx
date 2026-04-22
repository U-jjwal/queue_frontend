import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useQueue } from '../context/QueueContext';

export const ProtectedUserRoute = () => {
  const { currentUser, loadingAuth } = useQueue();
  
  if (loadingAuth) return <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white">Loading...</div>;
  return currentUser ? <Outlet /> : <Navigate to="/user/login" replace />;
};

export const ProtectedAdminRoute = () => {
  const { currentAdmin, loadingAuth } = useQueue();
  
  if (loadingAuth) return <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white">Loading...</div>;
  return currentAdmin ? <Outlet /> : <Navigate to="/admin/login" replace />;
};
