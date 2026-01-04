import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const sellerAuth = localStorage.getItem('sellerAuth');
  
  if (!sellerAuth) {
    return <Navigate to="/login" replace />;
  }

  try {
    const auth = JSON.parse(sellerAuth);
    if (!auth.loggedIn) {
      return <Navigate to="/login" replace />;
    }
  } catch (e) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
