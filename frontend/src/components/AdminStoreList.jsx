import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function AdminStoreList({ onLogout }) {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });

  const load = async () => {
    const q = new URLSearchParams();
    if (search) q.append('search', search);
    q.append('sortBy', sort.field);
    q.append('order', sort.order);
    try {
      const res = await api.get(`/admin/stores?${q.toString()}`);
      setStores(res.data);
    } catch (e) {
      alert('Failed to load stores');
    }
  };

  useEffect(() => { load(); }, [search, sort]);

  const toggleOrder = field => {
    setSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>Admin Dashboard</h2>
        <Link to="/admin/dashboard">Dashboard Home</Link>
        <Link to="/admin/users">Manage Users</Link>
        <Link to="/admin/add-user">Add User</Link>
        <Link to="/admin/add-store">Add Store</Link>
        <button onClick={onLogout} style={{ marginTop: 'auto', background: '#e74c3c' }}>Logout</button>
      </div>
      <div className="main-content">
        <div className="card">
          <h2>Store List</h2>
          <input 
            placeholder="Search by name or address..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
          />
        </div>
        <table>
          <thead>
            <tr>
              <th onClick={() => toggleOrder('name')}>Name {sort.field === 'name' && (sort.order === 'asc' ? '↑' : '↓')}</th>
              <th onClick={() => toggleOrder('email')}>Email {sort.field === 'email' && (sort.order === 'asc' ? '↑' : '↓')}</th>
              <th onClick={() => toggleOrder('address')}>Address {sort.field === 'address' && (sort.order === 'asc' ? '↑' : '↓')}</th>
              <th onClick={() => toggleOrder('rating')}>Avg Rating {sort.field === 'rating' && (sort.order === 'asc' ? '↑' : '↓')}</th>
            </tr>
          </thead>
          <tbody>
            {stores.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.address}</td>
                <td>{s.rating ? Number(s.rating).toFixed(2) : 'No Ratings'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
