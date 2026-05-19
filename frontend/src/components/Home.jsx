import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">
      <div className="home-hero">
        <h1>Store Rating Platform</h1>
        <p className="home-subtitle">Find, rate, and review the best stores in your area.</p>
      </div>
      
      <div className="home-features">
        <div className="feature-card">
          <h3>For Normal Users</h3>
          <p>Browse stores, submit ratings, and manage your account.</p>
          <div style={{ marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button className="primary-btn" onClick={() => navigate('/user/login')}>User Login</button>
            <button className="secondary-btn" onClick={() => navigate('/user/signup')}>Sign Up</button>
          </div>
        </div>
        <div className="feature-card">
          <h3>For Store Owners</h3>
          <p>View ratings for your stores and manage your profile.</p>
          <div style={{ marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button className="primary-btn" onClick={() => navigate('/owner/login')}>Owner Login</button>
            <button className="secondary-btn" onClick={() => navigate('/owner/signup')}>Sign Up</button>
          </div>
        </div>
        <div className="feature-card">
          <h3>For System Admins</h3>
          <p>Manage users, stores, and oversee the entire platform.</p>
          <div style={{ marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button className="primary-btn" onClick={() => navigate('/admin/login')}>Admin Login</button>
            <button className="secondary-btn" onClick={() => navigate('/admin/signup')}>Sign Up</button>
          </div>
        </div>
      </div>
    </div>
  );
}
