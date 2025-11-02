import React, { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import AdminPanel from './AdminPanel';
import Home from './components/Home';
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);
  const [showForm, setShowForm] = useState(null);

  // ✅ Logout handler
  const handleLogout = () => {
    setUser(null);
    setShowForm(null);
  };

  // ✅ Show admin or customer dashboard
  if (user) {
    if (user.role === 'admin') {
      return <AdminPanel onLogout={handleLogout} />;
    } else {
      return <Home user={user} onLogout={handleLogout} />;
    }
  }

  return (
    <div className="app-container">
      <h2 className="app-title">Service Management System</h2>

      {/* Landing Page */}
      {!showForm ? (
        <div className="landing-buttons">
          <button className="main-btn" onClick={() => setShowForm('register')}>
            Register
          </button>
          <button className="main-btn" onClick={() => setShowForm('login')}>
            Login
          </button>
        </div>
      ) : (
        <div className="form-container">
          {/* Registration Form */}
          {showForm === 'register' && (
            <>
              <Register
                onRegister={(u) => setUser(u)}
                switchToLogin={() => setShowForm('login')}
              />
              <button className="back-btn" onClick={() => setShowForm(null)}>
                ← Back
              </button>
            </>
          )}

          {/* Login Form */}
          {showForm === 'login' && (
            <>
              <Login
                onLogin={(u) => setUser(u)}
                setShowForm={setShowForm}
              />
              <button className="back-btn" onClick={() => setShowForm(null)}>
                ← Back
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
