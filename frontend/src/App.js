import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import UserLogin from './components/UserLogin';
import UserSignup from './components/UserSignup';
import OwnerSignup from './components/OwnerSignup';
import AdminSignup from './components/AdminSignup';
import AdminLogin from './components/AdminLogin';
import OwnerLogin from './components/OwnerLogin';
import AdminDashboard from './components/AdminDashboard';
import AdminAddUser from './components/AdminAddUser';
import AdminAddStore from './components/AdminAddStore';
import AdminStoreList from './components/AdminStoreList';
import AdminUserList from './components/AdminUserList';
import UserStoreList from './components/UserStoreList';
import UserPasswordUpdate from './components/UserPasswordUpdate';
import OwnerDashboard from './components/OwnerDashboard';
import OwnerPasswordUpdate from './components/OwnerPasswordUpdate';
import StoreDetail from './components/StoreDetail';
import Home from './components/Home';

function App() {
  const [auth, setAuth] = useState({ token: null, role: null });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token && role) setAuth({ token, role });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setAuth({ token: null, role: null });
  };

  const Protected = ({ children, allowedRoles }) => {
    if (!auth.token) return <Navigate to="/" replace />;
    if (!allowedRoles.includes(auth.role)) return <Navigate to="/" replace />;
    return children;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={auth.token ? <Navigate to={`/${auth.role === 'user' ? 'user/stores' : auth.role + '/dashboard'}`} replace /> : <Home />} />
        <Route path="/user/login" element={auth.token ? <Navigate to="/" replace /> : <UserLogin setAuthInfo={setAuth} />} />
        <Route path="/user/signup" element={auth.token ? <Navigate to="/" replace /> : <UserSignup />} />
        <Route path="/owner/login" element={auth.token ? <Navigate to="/" replace /> : <OwnerLogin setAuthInfo={setAuth} />} />
        <Route path="/owner/signup" element={auth.token ? <Navigate to="/" replace /> : <OwnerSignup />} />
        <Route path="/admin/login" element={auth.token ? <Navigate to="/" replace /> : <AdminLogin setAuthInfo={setAuth} />} />
        <Route path="/admin/signup" element={auth.token ? <Navigate to="/" replace /> : <AdminSignup />} />
        
        <Route path="/admin/dashboard" element={<Protected allowedRoles={['admin']}><AdminDashboard onLogout={handleLogout} /></Protected>} />
        <Route path="/admin/add-user" element={<Protected allowedRoles={['admin']}><AdminAddUser onLogout={handleLogout} /></Protected>} />
        <Route path="/admin/add-store" element={<Protected allowedRoles={['admin']}><AdminAddStore onLogout={handleLogout} /></Protected>} />
        <Route path="/admin/stores" element={<Protected allowedRoles={['admin']}><AdminStoreList onLogout={handleLogout} /></Protected>} />
        <Route path="/admin/users" element={<Protected allowedRoles={['admin']}><AdminUserList onLogout={handleLogout} /></Protected>} />
        
        <Route path="/user/stores" element={<Protected allowedRoles={['user']}><UserStoreList onLogout={handleLogout} /></Protected>} />
        <Route path="/user/password" element={<Protected allowedRoles={['user']}><UserPasswordUpdate onLogout={handleLogout} /></Protected>} />
        
        <Route path="/owner/dashboard" element={<Protected allowedRoles={['owner']}><OwnerDashboard onLogout={handleLogout} /></Protected>} />
        <Route path="/owner/password" element={<Protected allowedRoles={['owner']}><OwnerPasswordUpdate onLogout={handleLogout} /></Protected>} />
        
        <Route path="/store/:id" element={<Protected allowedRoles={['user','owner','admin']}><StoreDetail onLogout={handleLogout} /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
