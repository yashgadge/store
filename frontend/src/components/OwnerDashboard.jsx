import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function OwnerDashboard({ onLogout }) {
  const [data, setData] = useState({ averageRating: 0, ratings: [] });

  useEffect(() => {
    api.get('/owner/dashboard')
      .then(res => setData(res.data))
      .catch(() => alert('Failed to load dashboard'));
  }, []);

  return (
    <div>
      <h2>Store Owner Dashboard</h2>
      <Link to="/owner/password">Change Password</Link> | <button onClick={onLogout}>Logout</button>
      
      {data.msg === 'No store assigned yet' ? (
        <p style={{ color: 'red', marginTop: '20px' }}>
          <strong>You do not have a store assigned to your account yet. Please contact the System Administrator to add a store for you.</strong>
        </p>
      ) : (
        <>
          <p>Average Rating: {Number(data.averageRating).toFixed(2)}</p>
          <h3>Ratings Received</h3>
          <table border="1">
            <thead>
              <tr>
                <th>User Name</th>
                <th>User Email</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {data.ratings && data.ratings.map(r => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.email}</td>
                  <td>{r.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
