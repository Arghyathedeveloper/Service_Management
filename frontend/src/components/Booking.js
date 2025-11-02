import React, { useState, useEffect } from 'react';
import './Booking.css'; // 👈 Add this line

export default function Booking({ user }) {
  const [vendors, setV] = useState([]);
  const [services, setS] = useState([]);
  const [form, setForm] = useState({
    serviceId: 1,
    date: '',
    slot: 'Morning',
    address: '',
    vendorId: 1,
    amount: 0,
  });
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4000/api/vendors')
      .then((r) => r.json())
      .then(setV);
    fetch('http://localhost:4000/api/services')
      .then((r) => r.json())
      .then(setS);
  }, []);

  useEffect(() => {
    const v = vendors.find((x) => x.id === Number(form.vendorId));
    if (v) setForm((f) => ({ ...f, amount: v.amount }));
  }, [form.vendorId, vendors]);

  const today = new Date().toISOString().split('T')[0];

  async function submit(e) {
    e.preventDefault();
    if (form.date < today) {
      setMsg('❌ You cannot select a past date for booking.');
      return;
    }

    const payload = { ...form, userId: user.userId, userName: user.userName };
    try {
      const res = await fetch('http://localhost:4000/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg('✅ ' + data.message);
        setForm({ serviceId: 1, date: '', slot: 'Morning', address: '', vendorId: 1, amount: 0 });
      } else {
        setMsg(data.error || 'Error while booking.');
      }
    } catch (err) {
      console.error(err);
      setMsg('❌ Server error. Please try again later.');
    }
  }

  return (
    <div className="booking-card">
      <h3 className="booking-title">📅 Book a Service</h3>

      <form className="booking-form" onSubmit={submit}>
        <label>
          Service
          <select
            value={form.serviceId}
            onChange={(e) => setForm({ ...form, serviceId: Number(e.target.value) })}
          >
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input
            type="date"
            value={form.date}
            min={today}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
        </label>

        <label>
          Slot
          <select
            value={form.slot}
            onChange={(e) => setForm({ ...form, slot: e.target.value })}
          >
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </label>

        <label>
          Address
          <textarea
            maxLength={100}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </label>

        <label>
          Vendor
          <select
            value={form.vendorId}
            onChange={(e) => setForm({ ...form, vendorId: Number(e.target.value) })}
          >
            {vendors.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} – ₹{v.amount}
              </option>
            ))}
          </select>
        </label>

        <div className="amount-display">
          💰 <b>Total Amount:</b> ₹{form.amount}
        </div>

        <button type="submit" className="book-btn">Confirm Booking</button>
      </form>

      {msg && (
        <div className={`booking-msg ${msg.includes('✅') ? 'success' : 'error'}`}>
          {msg}
        </div>
      )}
    </div>
  );
}
