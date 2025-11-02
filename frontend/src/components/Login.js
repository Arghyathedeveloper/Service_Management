import React, { useState } from 'react';
import './Login.css';

export default function Login({ onLogin, setShowForm }) {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);

  async function submit(e) {
  e.preventDefault();
  setErr(null);
  const res = await fetch('http://localhost:4000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, password })
  });
  const data = await res.json();

  if (res.ok) {
    if (data.role === 'admin') {
      onLogin(data);
      setShowForm('admin');
    } else {
      onLogin(data);
      setShowForm('home');
    }
  } else {
    setErr(data.error || 'Network error');
  }
}


  return (
    <div className="login-card">
      <h3 className="login-title">Login</h3>

      <form onSubmit={submit}>
        <label>
          Username<br />
          <input
            type="text"
            value={userName}
            onChange={e => setUserName(e.target.value)}
            placeholder="Enter your username"
            required
          />
        </label>

        <label>
          Password<br />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </label>

        <div style={{ marginTop: 8 }}>
          <button type="submit" className="login-btn">
            Login
          </button>
        </div>

        {err && <div className="error-msg">{err}</div>}
      </form>

      <p className="register-link">
        Don’t have an account?{' '}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setShowForm('register');
          }}
        >
          Register
        </a>
      </p>
    </div>
  );
}
