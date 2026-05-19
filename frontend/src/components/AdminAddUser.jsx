import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function AdminAddUser({ onLogout }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await api.post('/admin/add-user', form);
      setSuccess('User successfully added!');
      setForm({ name: '', email: '', address: '', password: '', role: 'user' });
    } catch (err) {
      if (err.response?.data?.errors) {
        setError(err.response.data.errors.map(err => `${err.path}: ${err.msg}`).join(', '));
      } else {
        setError(err.response?.data?.msg || 'Add user failed');
      }
    } finally {
      setLoading(false);
    }
  };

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
        <h2>Add User / Admin</h2>
        <div className="card" style={{ maxWidth: '400px' }}>
          {error && <div className="error-message">{error}</div>}
          {success && <div style={{ color: 'green', marginBottom: '15px' }}>{success}</div>}
          <form onSubmit={submit} noValidate>
            <div className="form-group">
              <label>Name</label>
              <input name="name" placeholder="Name (1-60 chars)" value={form.name} onChange={change} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input name="address" placeholder="Address (max 400 chars)" value={form.address} onChange={change} />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input name="password" type="password" placeholder="8-16 chars, 1 uppercase, 1 special" value={form.password} onChange={change} />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select name="role" value={form.role} onChange={change}>
                <option value="user">Normal User</option>
                <option value="owner">Store Owner</option>
                <option value="admin">System Admin</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="primary-btn">
              {loading ? 'Adding...' : 'Add User'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
