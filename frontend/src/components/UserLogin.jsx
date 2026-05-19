import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UserLogin({ setAuthInfo }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.msg || data.message || data.errors?.[0]?.msg || 'Login failed.');
      }

      if (data.user.role !== 'user') {
        throw new Error('Invalid role. This login page is only for Normal Users.');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);
      setAuthInfo({ token: data.token, role: data.user.role });
      navigate('/user');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <button className="secondary-btn" style={{ marginBottom: '15px' }} onClick={() => navigate('/')}>
          ← Back to Home
        </button>
        <h2>User Login</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" disabled={loading} className="primary-btn">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p style={{ marginTop: '15px', textAlign: 'center' }}>
          Don't have an account? <a href="#!" onClick={(e) => { e.preventDefault(); navigate('/user/signup'); }}>Sign up here</a>
        </p>
      </div>
    </div>
  );
}
