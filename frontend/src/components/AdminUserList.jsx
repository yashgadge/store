import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function AdminUserList({ onLogout }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });

  const load = async () => {
    const q = new URLSearchParams();
    if (search) q.append('search', search);
    if (roleFilter) q.append('role', roleFilter);
    q.append('sortBy', sort.field);
    q.append('order', sort.order);
    try {
      const res = await api.get(`/admin/users?${q.toString()}`);
      setUsers(res.data);
    } catch (e) {
      alert('Failed to load users');
    }
  };

  useEffect(() => { load(); }, [search, roleFilter, sort]);

  const toggleOrder = field => {
    setSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc'
    }));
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
        <h2>User List</h2>
        <div className="card">
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <input style={{ flex: 1, margin: 0 }} placeholder="Search name/email/address" value={search} onChange={e => setSearch(e.target.value)} />
            <select style={{ width: '150px', margin: 0 }} value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="owner">Owner</option>
              <option value="user">User</option>
            </select>
          </div>
          <table>
            <thead>
              <tr>
                <th onClick={() => toggleOrder('name')}>Name {sort.field === 'name' ? (sort.order === 'asc' ? '↑' : '↓') : ''}</th>
                <th onClick={() => toggleOrder('email')}>Email {sort.field === 'email' ? (sort.order === 'asc' ? '↑' : '↓') : ''}</th>
                <th onClick={() => toggleOrder('address')}>Address {sort.field === 'address' ? (sort.order === 'asc' ? '↑' : '↓') : ''}</th>
                <th onClick={() => toggleOrder('role')}>Role {sort.field === 'role' ? (sort.order === 'asc' ? '↑' : '↓') : ''}</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.address}</td>
                  <td><span className={`badge ${u.role}`}>{u.role}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
