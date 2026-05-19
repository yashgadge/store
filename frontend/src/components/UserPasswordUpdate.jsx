import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function UserPasswordUpdate({ onLogout }) {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const submit = async e => {
    e.preventDefault();
    try {
      await api.post('/auth/update-password', { oldPassword, newPassword });
      alert('Password updated');
      setOldPassword('');
      setNewPassword('');
    } catch (err) {
      if (err.response?.data?.errors) {
        alert(err.response.data.errors.map(e => `${e.path}: ${e.msg}`).join(', '));
      } else {
        alert(err.response?.data?.msg || 'Failed');
      }
    }
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>User Dashboard</h2>
        <Link to="/user/stores">Back to Stores</Link>
        <button onClick={onLogout} style={{ marginTop: 'auto', background: '#e74c3c' }}>Logout</button>
      </div>
      <div className="main-content">
        <div className="card" style={{ maxWidth: '400px' }}>
          <h2>Update Password</h2>
          <form onSubmit={submit}>
            <input type="password" placeholder="Old password" value={oldPassword} onChange={e => setOldPassword(e.target.value)} required />
            <input type="password" placeholder="New password (8-16, uppercase, special)" value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
            <button type="submit">Update</button>
          </form>
        </div>
      </div>
    </div>
  );
}
