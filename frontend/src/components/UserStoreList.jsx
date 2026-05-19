import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function UserStoreList({ onLogout }) {
  const [stores, setStores] = useState([]);
  const [myRatings, setMyRatings] = useState({});
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });

  const loadStores = async () => {
    const q = new URLSearchParams();
    if (search) q.append('search', search);
    q.append('sortBy', sort.field);
    q.append('order', sort.order);
    try {
      const res = await api.get(`/user/stores?${q.toString()}`);
      setStores(res.data);
    } catch (e) {
      alert('Failed to load stores');
    }
  };

  const loadMyRatings = async () => {
    try {
      const res = await api.get('/user/my-ratings');
      const map = {};
      res.data.forEach(r => (map[r.store_id] = { id: r.id, rating: r.rating }));
      setMyRatings(map);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadStores();
    loadMyRatings();
  }, [search, sort]);

  const toggleOrder = field => {
    setSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc'
    }));
  };

  const submitRating = async (storeId, rating) => {
    try {
      await api.post('/user/rate', { storeId, rating });
      await loadMyRatings();
    } catch (e) {
      alert(e.response?.data?.msg || 'Failed to submit rating');
    }
  };

  const modifyRating = async (ratingId, rating) => {
    try {
      await api.put(`/user/rate/${ratingId}`, { rating });
      await loadMyRatings();
    } catch (e) {
      alert(e.response?.data?.msg || 'Failed to modify rating');
    }
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>User Dashboard</h2>
        <Link to="/user/password">Change Password</Link>
        <button onClick={onLogout} style={{ marginTop: 'auto', background: '#e74c3c' }}>Logout</button>
      </div>
      <div className="main-content">
        <div className="card">
          <h2>Stores Directory</h2>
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
              <th onClick={() => toggleOrder('address')}>Address {sort.field === 'address' && (sort.order === 'asc' ? '↑' : '↓')}</th>
              <th onClick={() => toggleOrder('rating')}>Overall Rating {sort.field === 'rating' && (sort.order === 'asc' ? '↑' : '↓')}</th>
              <th>Your Rating</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {stores.map(s => {
              const my = myRatings[s.id];
              return (
                <tr key={s.id}>
                  <td><Link to={`/store/${s.id}`}>{s.name}</Link></td>
                  <td>{s.address}</td>
                  <td>{s.rating ? Number(s.rating).toFixed(2) : 'No Ratings'}</td>
                  <td>{my ? my.rating : '-'}</td>
                  <td>
                    {my ? (
                      <select value={my.rating} onChange={e => modifyRating(my.id, Number(e.target.value))} style={{ margin: 0, padding: '5px', width: 'auto' }}>
                        {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    ) : (
                      <select value="" onChange={e => submitRating(s.id, Number(e.target.value))} style={{ margin: 0, padding: '5px', width: 'auto' }}>
                        <option value="" disabled>Rate</option>
                        {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
