import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function SignInPage() {
  const [userName, setUserName] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔹 Basic validation
    if (userName.trim().length < 2) {
      alert('Please enter a valid name (at least 2 characters)');
      return;
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }

    if (password.trim().length < 4) {
      alert('Password must be at least 4 characters long');
      return;
    }

    // 🔹 Store login info in localStorage
    localStorage.setItem('userName', userName);
    localStorage.setItem('userMobile', mobile);

    // 🔹 Dispatch event so Navbar updates immediately
    window.dispatchEvent(new Event('storage'));

    alert(`Welcome back, ${userName}!`);
    navigate('/'); // Redirect to home page
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center bg-light"
      style={{ minHeight: '100vh' }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ width: '550px', maxWidth: '90%' }} // slightly increased width
      >
        <div className="text-center mb-4">
          <i className="bi bi-bag-check-fill text-primary" style={{ fontSize: '2.5rem' }}></i>
          <h3 className="fw-bold ">Welcome Back</h3>
          <p className="text-muted mb-0">Sign in to continue shopping</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* 🔹 Username Field */}
          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-semibold">
              Username
            </label>
            <input
              type="text"
              id="username"
              className="form-control"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>

          {/* 🔹 Mobile Field */}
          <div className="mb-3">
            <label htmlFor="mobile" className="form-label fw-semibold">Mobile Number</label>
            <div className="input-group">
              <span className="input-group-text">+91</span>
              <input
                type="tel"
                id="mobile"
                className="form-control"
                placeholder="Enter your mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                maxLength={10}
                required
              />
            </div>
          </div>

          {/* 🔹 Password Field */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">Password</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* 🔹 Links */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Link to="/forgot-password" className="text-decoration-none" style={{ fontSize: '0.9rem' }}>
              Forgot Password?
            </Link>
            <Link to="/signup" className="text-decoration-none" style={{ fontSize: '0.9rem' }}>
              Create Account
            </Link>
          </div>

          {/* 🔹 Submit Button */}
          <button type="submit" className="btn btn-primary w-100 fw-semibold">
            Sign In
          </button>
        </form>

        <p className="text-center text-muted mt-3" style={{ fontSize: '0.8rem' }}>
          By signing in, you agree to our{' '}
          <Link to="/terms" className="text-decoration-none">Terms</Link> and{' '}
          <Link to="/privacy" className="text-decoration-none">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
