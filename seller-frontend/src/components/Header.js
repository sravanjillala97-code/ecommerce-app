import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('sellerAuth');
      navigate('/login');
    }
  };

  const getAdminEmail = () => {
    const auth = localStorage.getItem('sellerAuth');
    if (auth) {
      try {
        const authData = JSON.parse(auth);
        return authData.email || 'Admin';
      } catch (e) {
        return 'Admin';
      }
    }
    return 'Admin';
  };

  return (
    <header className="seller-header">
      <div className="header-content">
        <h1>🏪 Seller Portal</h1>
        <div className="header-info">
          <span className="admin-email">👤 {getAdminEmail()}</span>
          <button onClick={handleLogout} className="logout-btn">
            🚪 Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
