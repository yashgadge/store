import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function AdminDashboard({ onLogout }) {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(res => setStats(res.data))
      .catch(() => alert('Failed to load dashboard'));
  }, []);

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/add-user">Add User / Admin</Link>
        <Link to="/admin/add-store">Add Store</Link>
        <Link to="/admin/stores">Store List</Link>
        <Link to="/admin/users">User List</Link>
        <button onClick={onLogout} style={{ marginTop: 'auto', background: '#e74c3c' }}>Logout</button>
      </div>
      <div className="main-content">
        <h2>Dashboard Overview</h2>
        <div className="card">
          <h3>Statistics</h3>
          <ul>
            <li><strong>Total Users:</strong> {stats.users}</li>
            <li><strong>Total Stores:</strong> {stats.stores}</li>
            <li><strong>Total Ratings:</strong> {stats.ratings}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
