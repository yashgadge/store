import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function StoreDetail() {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/store/${id}`)
      .then(res => setStore(res.data))
      .catch(() => alert('Failed to load store'));
  }, [id]);

  if (!store) return <div className="app-container"><div className="main-content">Loading...</div></div>;

  return (
    <div className="app-container">
      <div className="main-content" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <button onClick={() => navigate(-1)} style={{ marginBottom: '20px', background: '#95a5a6' }}>&larr; Go Back</button>
        <div className="card">
          <h2>{store.name}</h2>
          <p><strong>Email:</strong> {store.email}</p>
          <p><strong>Address:</strong> {store.address}</p>
          <p><strong>Average Rating:</strong> {store.averageRating ? Number(store.averageRating).toFixed(2) : 'No Ratings Yet'}</p>
        </div>
      </div>
    </div>
  );
}
