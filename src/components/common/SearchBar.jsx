import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './SearchBar.css'; // custom CSS file

export default function SearchBar({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearch = () => {
    if (searchQuery.trim() !== '') {
      onSearch(searchQuery);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="search-bar-container">
      <div className="input-group stylish-search">
        <input
          type="search"
          className="form-control search-input"
          placeholder="Search for groceries, electronics, and more..."
          aria-label="Search"
          value={searchQuery}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
        />
        <button className="btn search-btn" onClick={handleSearch}>
          <i className="bi bi-search"></i>
        </button>
      </div>
    </div>
  );
}
