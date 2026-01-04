import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <Link to="/" className={`nav-item ${isActive('/')}`}>
          <span className="icon">📊</span>
          Dashboard
        </Link>
        <Link to="/products" className={`nav-item ${isActive('/products')}`}>
          <span className="icon">📦</span>
          Products
        </Link>
        <Link to="/orders" className={`nav-item ${isActive('/orders')}`}>
          <span className="icon">🛒</span>
          Orders
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
