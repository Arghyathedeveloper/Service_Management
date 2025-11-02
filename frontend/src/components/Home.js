import React, { useState, useEffect } from 'react';
import Booking from './Booking';
import BookingList from './BookingList';
import Profile from './Profile';
import './Home.css'; // Import the CSS file

export default function Home({ user, onLogout }) {
  const [tab, setTab] = useState('services');

  return (
    <div className="home-container">
      <aside className="sidebar">
        <h3 className="menu-title">Menu</h3>
        <ul className="menu-list">
          <li><button onClick={() => setTab('services')}>🛠️ Services List</button></li>
          <li><button onClick={() => setTab('book')}>📅 Book Service</button></li>
          <li><button onClick={() => setTab('history')}>📜 Booking History</button></li>
          <li><button onClick={() => setTab('profile')}>👤 Profile</button></li>
          <li><button onClick={() => setTab('update')}>✏️ Update Details</button></li>
          {/* <li><button onClick={() => setTab('search')}>🔍 Search Customer</button></li> */}
          <li><button className="logout-btn" onClick={onLogout}>🚪 Logout</button></li>
        </ul>
      </aside>

      <main className="content">
        <h2 className="welcome">Welcome, {user.userName} 👋</h2>
        {tab === 'services' && <ServicesList />}
        {tab === 'book' && <Booking user={user} />}
        {tab === 'history' && <BookingList user={user} />}
        {tab === 'profile' && <Profile user={user} />}
        {tab === 'update' && <Update user={user} />}
        {tab === 'search' && <Search />}
      </main>
    </div>
  );
}

function ServicesList() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/services")
      .then((r) => r.json())
      .then(setServices)
      .catch(() => setServices([]));
  }, []);

  return (
    <div className="card">
      <h4>Available Services</h4>

      {services.length === 0 ? (
        <p>Loading services...</p>
      ) : (
        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.id}>
              <div className="service-icon">⚙️</div>
              <h3>{s.name}</h3>
              <p>{s.description || "High-quality service for your needs."}</p>
              
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


function Update({ user }) {
  const [form, setForm] = useState({
    userName: user.userName,
    email: user.email,
    address: '',
    contactNumber: '',
  });
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/api/customer/${user.userId}`)
      .then(r => r.json())
      .then(d => setForm({
        userName: d.user_name,
        email: d.email,
        address: d.address,
        contactNumber: d.contact_number
      }));
  }, []);

  async function save() {
    await fetch(`http://localhost:4000/api/customer/${user.userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setMsg('✅ Details Updated Successfully!');
  }

  return (
    <div className="card">
      <h4>Update Your Details</h4>
      <div className="form-group">
        <label>Name</label>
        <input value={form.userName} onChange={e => setForm({ ...form, userName: e.target.value })} />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      </div>
      <div className="form-group">
        <label>Address</label>
        <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}></textarea>
      </div>
      <div className="form-group">
        <label>Contact</label>
        <input value={form.contactNumber} onChange={e => setForm({ ...form, contactNumber: e.target.value })} />
      </div>
      <button className="save-btn" onClick={save}>💾 Save</button>
      {msg && <div className="success-msg">{msg}</div>}
    </div>
  );
}

function Search() {
  const [id, setId] = useState('');
  const [res, setRes] = useState(null);

  async function doSearch() {
    const r = await fetch(`http://localhost:4000/api/search/${id}`);
    const d = await r.json();
    setRes(d);
  }

  return (
    <div className="card">
      <h4>Search Customer by ID</h4>
      <div className="form-group-inline">
        <input placeholder="Enter Customer ID" value={id} onChange={e => setId(e.target.value)} />
        <button onClick={doSearch}>🔍 Search</button>
      </div>
      <div className="search-result">
        {res && (res.error
          ? <span className="error-msg">{res.error}</span>
          : <pre>{JSON.stringify(res, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}
