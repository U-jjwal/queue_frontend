import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueueProvider } from './context/QueueContext';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import LandingPage from './pages/LandingPage';
import AdminLogin from './pages/admin/Login';
import AdminRegister from './pages/admin/Register';
import AdminLayout from './pages/admin/Layout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminSetup from './pages/admin/Setup';
import AdminAnalytics from './pages/admin/Analytics';
import AdminSettings from './pages/admin/Settings';
import AdminProfile from './pages/admin/Profile';

import UserLogin from './pages/user/Login';
import UserRegister from './pages/user/Register';
import UserHome from './pages/user/Home';
import ServiceDetail from './pages/user/ServiceDetail';
import TokenDashboard from './pages/user/TokenDashboard';
import UserProfile from './pages/user/Profile';

import { ProtectedUserRoute, ProtectedAdminRoute } from './components/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <QueueProvider>
        <BrowserRouter>
          <ThemeToggle />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/register" element={<AdminRegister />} />
            <Route element={<ProtectedAdminRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="setup" element={<AdminSetup />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="profile" element={<AdminProfile />} />
              </Route>
            </Route>
            
            {/* User Routes */}
            <Route path="/user/login" element={<UserLogin />} />
            <Route path="/user/register" element={<UserRegister />} />
            <Route element={<ProtectedUserRoute />}>
              <Route path="/user/home" element={<UserHome />} />
              <Route path="/user/profile" element={<UserProfile />} />
              <Route path="/user/service/:id" element={<ServiceDetail />} />
              <Route path="/user/token" element={<TokenDashboard />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </QueueProvider>
    </ThemeProvider>
  );
}

export default App;
