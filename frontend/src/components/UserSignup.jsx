import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UserSignup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (password.length < 8 || password.length > 16) {
      setError('Password must be between 8 and 16 characters.');
      setLoading(false);
      return;
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*\W).+$/;
    if (!passwordRegex.test(password)) {
      setError('Password must contain at least one uppercase letter and one special character.');
      setLoading(false);
      return;
    }
    if (name.length < 1 || name.length > 60) {
      setError('Name must be between 1 and 60 characters.');
      setLoading(false);
      return;
    }
    if (address.length > 400) {
      setError('Address must be maximum 400 characters.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, address }) // role removed, backend sets to user
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || data.errors?.[0]?.msg || 'Signup failed.');
      }
      navigate('/user/login');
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
        <h2>User Sign Up</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSignup} noValidate>
          <div className="form-group">
            <label>Name (1-60 chars)</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Address (max 400 chars)</label>
            <textarea value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <button type="submit" disabled={loading} className="primary-btn">
            {loading ? 'Signing up...' : 'Sign Up as User'}
          </button>
        </form>
        <p style={{ marginTop: '15px', textAlign: 'center' }}>
          Already have an account? <a href="#!" onClick={(e) => { e.preventDefault(); navigate('/user/login'); }}>Login here</a>
        </p>
      </div>
    </div>
  );
}
