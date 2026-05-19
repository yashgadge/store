import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function AdminAddStore({ onLogout }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [owners, setOwners] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/admin/users?role=owner')
      .then(res => setOwners(res.data))
      .catch(err => console.error(err));
  }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    if (!form.ownerId) {
      setError('Please select a store owner.');
      setLoading(false);
      return;
    }
    try {
      await api.post('/admin/add-store', form);
      setSuccess('Store added successfully');
      setForm({ name: '', email: '', address: '', ownerId: '' });
    } catch (err) {
      if (err.response?.data?.errors) {
        setError(err.response.data.errors.map(e => `${e.path}: ${e.msg}`).join(', '));
      } else {
        setError(err.response?.data?.msg || 'Add store failed');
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
        <h2>Add Store</h2>
        <div className="card" style={{ maxWidth: '400px' }}>
          {error && <div className="error-message">{error}</div>}
          {success && <div style={{ color: 'green', marginBottom: '15px' }}>{success}</div>}
          <form onSubmit={submit} noValidate>
            <div className="form-group">
              <label>Store Name</label>
              <input name="name" placeholder="Store Name" value={form.name} onChange={change} />
            </div>
            <div className="form-group">
              <label>Store Email</label>
              <input name="email" type="email" placeholder="Store Email" value={form.email} onChange={change} />
            </div>
            <div className="form-group">
              <label>Store Address</label>
              <input name="address" placeholder="Store Address" value={form.address} onChange={change} />
            </div>
            <div className="form-group">
              <label>Assign to Owner</label>
              <select name="ownerId" value={form.ownerId} onChange={change}>
                <option value="" disabled>Select an Owner</option>
                {owners.map(o => (
                  <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
                ))}
              </select>
            </div>
            <button type="submit" disabled={loading} className="primary-btn">
              {loading ? 'Adding...' : 'Add Store'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
