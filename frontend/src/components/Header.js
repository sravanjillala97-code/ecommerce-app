import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ cartCount }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="logo">
            <h1>🛒 E-Shop</h1>
          </Link>
          {user && (
            <span className="user-name user-name-left">👤 {user.fullName || user.email}</span>
          )}
        </div>
        <nav className="nav">
          <Link to="/" className="nav-btn btn-products">Products</Link>
          <Link to="/cart" className="nav-btn btn-cart">
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          {user ? (
            <div className="user-menu">
              <Link to="/dashboard" className="nav-btn btn-orders">My Orders</Link>
              <button onClick={handleLogout} className="nav-btn btn-logout">Logout</button>
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-btn btn-login">Login</Link>
              <Link to="/signup" className="nav-btn btn-signup">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
