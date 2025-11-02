import React, { useState } from 'react';
import './Register.css';

export default function Register({ onRegister, switchToLogin }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    address: '',
    contact: '',
  });

  const [success, setSuccess] = useState(false);
  const [ackData, setAckData] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Limitations
    if (name === 'contact' && value.length > 10) return;
    if (name === 'address' && value.length > 100) return;

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!formData.username || !formData.email || !formData.password || !formData.contact) {
      setError('Please fill all required fields.');
      return;
    }

    try {
      const userId = 'USR' + Math.floor(10000 + Math.random() * 90000);

      const res = await fetch('http://localhost:4000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: formData.username.trim(),
          email: formData.email.trim(),
          password: formData.password,
          address: formData.address,
          contactNumber: formData.contact,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setAckData({
          userId: data.userId || userId,
          username: formData.username,
          email: formData.email,
        });
        setSuccess(true);

        // Redirect to login after 3 seconds
        setTimeout(() => {
          switchToLogin();
        }, 3000);
      } else {
        setError(data.error || 'Registration failed. Please try again.');
      }
    } catch (err) {
      console.error('❌ Registration Error:', err);
      setError('Network error. Please try again.');
    }
  };

  return (
    <div className="register-page">
      {!success ? (
        <div className="register-card">
          <h2 className="register-title">📝 Create Account</h2>
          <form onSubmit={handleSubmit} className="register-form">

            <label>
              Username :
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
                required
              />
            </label>

            <label>
              Email :
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </label>

            <label>
              Password :
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </label>

            <label>
              Address :
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street, City, etc."
                maxLength="100"
                required
              />
            </label>

            <label>
              Contact Number :
              <input
                type="number"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="10-digit contact number"
                required
              />
            </label>

            {error && <div className="error-msg">{error}</div>}

            <button type="submit" className="register-btn">
              Register
            </button>
          </form>

          <p className="login-link">
            Already have an account?{' '}
            <a href="#" onClick={switchToLogin}>
              Login
            </a>
          </p>
        </div>
      ) : (
        <div className="ack-card">
          <h2 className="ack-title">🎉 Registration Successful!</h2>
          <p className="ack-success">User Registration Successful.</p>

          <div className="ack-details">
            <p>
              <strong>User ID:</strong> {ackData.userId}
            </p>
            <p>
              <strong>Username:</strong> {ackData.username}
            </p>
            <p>
              <strong>Email:</strong> {ackData.email}
            </p>
          </div>

          <p className="ack-redirect">Redirecting to login...</p>
        </div>
      )}
    </div>
  );
}
