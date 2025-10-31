import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import SearchBar from './SearchBar';
import logo from '../../assets/logo.png';
import CartDropdown from './CartDropdown';

export default function Navbar() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [hideTimeoutId, setHideTimeoutId] = useState(null);

  // 🔹 Predefined delivery addresses
  const addressOptions = [
    "Gopalapuram, Coimbatore",
    "Race Course, Coimbatore",
    "RS Puram, Coimbatore",
    "Peelamedu, Coimbatore",
    "Saibaba Colony, Coimbatore"
  ];

  const [selectedAddress, setSelectedAddress] = useState(addressOptions[0]);

  // ========== Load Login Info ==========
  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    const storedAddress = localStorage.getItem('deliveryAddress');

    if (storedName) {
      setIsLoggedIn(true);
      setUserName(storedName);
    }
    if (storedAddress) {
      setSelectedAddress(storedAddress);
    }
  }, []);

  // ========== Listen for Login/Logout ==========
  useEffect(() => {
    const handleStorageChange = () => {
      const storedName = localStorage.getItem('userName');
      setIsLoggedIn(!!storedName);
      setUserName(storedName || '');
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('user-logout', handleStorageChange);
    window.addEventListener('user-login', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('user-logout', handleStorageChange);
      window.removeEventListener('user-login', handleStorageChange);
    };
  }, []);

  // ========== Cart Count ==========
  const updateCartCount = () => {
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
      try {
        const items = JSON.parse(storedCart);
        setCartCount(items.reduce((sum, item) => sum + item.quantity, 0));
      } catch {
        setCartCount(0);
      }
    } else {
      setCartCount(0);
    }
  };

  useEffect(() => {
    updateCartCount();
    const handleStorageEvent = (event) => {
      if (event.key === 'cartItems') updateCartCount();
    };
    window.addEventListener('storage', handleStorageEvent);
    window.addEventListener('cart-updated', updateCartCount);

    return () => {
      window.removeEventListener('storage', handleStorageEvent);
      window.removeEventListener('cart-updated', updateCartCount);
    };
  }, []);

  // ========== Cart Hover ==========
  const handleMouseEnter = () => {
    if (hideTimeoutId) clearTimeout(hideTimeoutId);
    setShowCartDropdown(true);
  };

  const handleMouseLeave = () => {
    const timeoutId = setTimeout(() => setShowCartDropdown(false), 200);
    setHideTimeoutId(timeoutId);
  };

  // ========== Search ==========
  const handleSearch = (query) => {
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  // ========== Sign Out ==========
  const handleSignOut = () => {
    localStorage.removeItem('userName');
    localStorage.removeItem('userMobile');
    localStorage.removeItem('deliveryAddress');
    setIsLoggedIn(false);
    setUserName('');
    window.dispatchEvent(new Event('user-logout'));
    navigate('/');
  };

  // ========== Handle Address Change ==========
  const handleAddressChange = (e) => {
    const newAddress = e.target.value;
    setSelectedAddress(newAddress);
    localStorage.setItem('deliveryAddress', newAddress);
  };

  // ========== JSX ==========
  return (
    <nav
      className="navbar navbar-expand-lg py-2 w-100"
      style={{ backgroundColor: '#ffffff', minHeight: '80px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
    >
      <div className="container-fluid px-3 align-items-center" style={{ minHeight: '80px' }}>
        
        {/* 🔹 Logo and Address Dropdown */}
        <div className="d-flex align-items-center me-3 flex-shrink-0">
          <Link to="/" className="navbar-brand d-flex align-items-center me-3">
            <img src={logo} alt="GrowMart" className="me-2" style={{ width: '40px' }} />
            <span className="fw-bold text-dark">GrowMart</span>
          </Link>

          <div className="d-flex align-items-center">
            <i className="bi bi-geo-alt-fill me-2 text-muted"></i>
            <select
              className="form-select form-select-sm border-0 bg-light fw-semibold"
              style={{ width: '230px' }}
              value={selectedAddress}
              onChange={handleAddressChange}
            >
              {addressOptions.map((addr, idx) => (
                <option key={idx} value={addr}>{addr}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 🔍 Search Bar */}
        <div className="flex-grow-1 mx-3">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* 👤 Login / Profile + 🛒 Cart */}
        <div className="d-flex align-items-center">

          {/* ✅ Profile / Login Button */}
          {!isLoggedIn ? (
            <button
              className="btn btn-outline-secondary me-3 d-flex align-items-center"
              onClick={() => navigate('/login')}
              style={{ borderRadius: '20px', padding: '0.5rem 1rem' }}
            >
              <i className="bi bi-person-fill fs-5 me-1"></i>
              <span>Login</span>
            </button>
          ) : (
            <div
              className="d-flex align-items-center justify-content-center bg-primary text-white rounded-circle me-3"
              style={{
                width: '42px',
                height: '42px',
                cursor: 'pointer',
                fontSize: '1.1rem',
                fontWeight: 'bold'
              }}
              onClick={() => navigate('/my-account')}
              title="My Account"
            >
              {userName.charAt(0).toUpperCase()}
            </div>
          )}

          {/* 🛒 Cart */}
          <div
            className="position-relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className="btn btn-light d-flex align-items-center me-3"
              style={{
                borderRadius: '20px',
                padding: '0.5rem 1rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}
            >
              <i className="bi bi-cart-fill fs-5 me-1"></i>
              <span className="cart-count-badge">{cartCount > 0 ? cartCount : ''}</span>
              <span className="ms-1">My Cart</span>
            </button>
            {showCartDropdown && <CartDropdown />}
          </div>
        </div>
      </div>
    </nav>
  );
}
