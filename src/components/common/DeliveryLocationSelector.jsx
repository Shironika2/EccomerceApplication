import React, { useState, useEffect } from 'react';
import './DeliveryLocationSelector.css';

const predefinedLocations = [
  { city: 'Chennai', pincode: '600001' },
  { city: 'Coimbatore', pincode: '641001' },
  { city: 'Madurai', pincode: '625001' },
  { city: 'Tiruchirappalli', pincode: '620001' },
  { city: 'Salem', pincode: '636001' },
];

export default function DeliveryLocationSelector() {
  const [showModal, setShowModal] = useState(false);
  const [pincode, setPincode] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(
    localStorage.getItem('deliveryAddress') ||
      `${predefinedLocations[0].city} ${predefinedLocations[0].pincode}`
  );

  useEffect(() => {
    const user = localStorage.getItem('userName');
    setIsLoggedIn(!!user);

    const hasShown = sessionStorage.getItem('locationModalShown');
    if (!user && !hasShown) {
      setShowModal(true);
      sessionStorage.setItem('locationModalShown', 'true');
    }

    const addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    setSavedAddresses(addresses);

    const storedAddress = localStorage.getItem('deliveryAddress');
    if (storedAddress) setSelectedAddress(storedAddress);
  }, []);

  const handleApply = () => {
    if (!pincode.trim()) {
      setError('Please enter a valid pincode or city name.');
      return;
    }

    const location = predefinedLocations.find(
      (loc) =>
        loc.pincode === pincode || loc.city.toLowerCase() === pincode.toLowerCase()
    );

    if (location) {
      const fullAddress = `${location.city} ${location.pincode}`;
      setSelectedAddress(fullAddress);
      localStorage.setItem('deliveryAddress', fullAddress);
      setShowModal(false);
      setPincode('');
      setError('');
    } else {
      setError('Sorry, we currently do not deliver to this location.');
    }
  };

  const handleSignInClick = () => {
    window.location.href = '/login';
  };

  const filteredLocations = predefinedLocations.filter(
    (loc) =>
      loc.city.toLowerCase().includes(pincode.toLowerCase()) ||
      loc.pincode.startsWith(pincode)
  );

  return (
    <>
      <span
        className="fw-bold text-white"
        role="button"
        onClick={() => setShowModal(true)}
      >
        📍 Delivery to: <span className="text-warning">{selectedAddress}</span>
      </span>

      {showModal && (
        <div className="modal-overlay fade-in">
          <div className="modal-box scale-up">
            <div className="modal-header d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-dark mb-0">Choose Your Delivery Location</h5>
              <button
                className="btn-close"
                onClick={() => setShowModal(false)}
              ></button>
            </div>

            <p className="text-muted small mb-3">
              Set your delivery location to see product availability and offers near you.
            </p>

            {!isLoggedIn ? (
              <button
                className="btn btn-primary w-100 mb-3"
                onClick={handleSignInClick}
              >
                Sign In to Choose Address
              </button>
            ) : savedAddresses.length > 0 && (
              <div className="mb-3">
                <p className="fw-bold mb-2">Your Saved Addresses</p>
                <div className="saved-address-list">
                  {savedAddresses.map((addr, idx) => (
                    <div
                      key={idx}
                      className="saved-address-box"
                      onClick={() => {
                        setSelectedAddress(addr);
                        localStorage.setItem('deliveryAddress', addr);
                        setShowModal(false);
                      }}
                    >
                      <p className="fw-bold mb-1">Address {idx + 1}</p>
                      <p className="mb-0 small">{addr}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-3">
              <label htmlFor="pincode" className="form-label fw-bold">
                Enter Pincode or City
              </label>
              <input
                id="pincode"
                type="text"
                className="form-control"
                maxLength={6}
                placeholder="Eg: 600001 or Chennai"
                value={pincode}
                onChange={(e) => {
                  setPincode(e.target.value);
                  setError('');
                }}
              />
              <button
                className="btn btn-outline-dark w-100 mt-2"
                onClick={handleApply}
              >
                Apply
              </button>
              {error && <div className="text-danger mt-2 small">{error}</div>}
            </div>

            {pincode && filteredLocations.length > 0 && (
              <div className="suggestions-box">
                <p className="fw-bold mb-2 small">Suggestions</p>
                {filteredLocations.map((loc, idx) => (
                  <button
                    key={idx}
                    className="btn btn-light w-100 mb-2 text-start shadow-sm"
                    onClick={() => {
                      const fullAddress = `${loc.city} ${loc.pincode}`;
                      setSelectedAddress(fullAddress);
                      localStorage.setItem('deliveryAddress', fullAddress);
                      setShowModal(false);
                      setPincode('');
                      setError('');
                    }}
                  >
                    {loc.city} - {loc.pincode}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
