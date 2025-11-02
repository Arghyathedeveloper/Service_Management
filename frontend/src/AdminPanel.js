import React, { useEffect, useState } from 'react';
import './Admin.css';

export default function AdminPanel() {
  const [customers, setCustomers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  async function fetchData() {
    const res1 = await fetch('http://localhost:4000/api/customers');
    const data1 = await res1.json();
    setCustomers(data1);

    const res2 = await fetch('http://localhost:4000/api/bookings');
    const data2 = await res2.json();
    setBookings(data2);
  }

  async function deleteCustomer(id) {
    const res = await fetch(`http://localhost:4000/api/customers/${id}`, { method: 'DELETE' });
    const data = await res.json();
    setMessage(data.message);
    fetchData();
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="admin-panel">
      <h2>Admin Dashboard</h2>

      {message && <div className="message">{message}</div>}

      <h3>Registered Customers</h3>
      <div className="admin-table">
        {customers.map(c => (
          <div key={c.userId} className="admin-card">
            <strong>{c.firstName} {c.lastName}</strong><br />
            ID: {c.userId}<br />
            Email: {c.email}<br />
            <button onClick={() => deleteCustomer(c.userId)}>Delete</button>
          </div>
        ))}
      </div>

      <h3>Booking History</h3>
      <div className="admin-table">
        {bookings.map(b => (
          <div key={b.bookingId} className="admin-card">
            <strong>{b.userName}</strong><br />
            Service: {b.serviceType}<br />
            Date: {b.date} | Slot: {b.slot}<br />
            Status: {b.status}
          </div>
        ))}
      </div>
    </div>
  );
}
