import React, { useState } from 'react';

export default function AdminLogin({ onAdminLogin }) {
  const [adminName, setAdminName] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    setErr('');
    try {
      const res = await fetch('http://localhost:4000/api/admin/login', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ adminName, password })
      });
      const data = await res.json();
      if (res.ok) {
        onAdminLogin(data); // { adminId, adminName, email }
      } else {
        setErr(data.error || 'Login failed');
      }
    } catch (e) {
      setErr('Network error');
    }
  }

  return (
    <div className="admin-card">
      <h3>Admin Login</h3>
      <form onSubmit={submit}>
        <div><label>Admin Name<br/><input value={adminName} onChange={e=>setAdminName(e.target.value)} required/></label></div>
        <div><label>Password<br/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label></div>
        <div style={{marginTop:8}}><button type="submit">Login</button></div>
        {err && <div className="error-msg">{err}</div>}
      </form>
    </div>
  );
}
