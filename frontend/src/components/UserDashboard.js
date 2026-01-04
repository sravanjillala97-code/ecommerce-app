import React from 'react';
import UserOrders from './UserOrders';

function UserDashboard({ user }) {
  if (!user) return <div>Please log in to view your orders.</div>;
  return (
    <div className="user-dashboard">
      <h2>Welcome, {user.fullName || user.email}</h2>
      <UserOrders email={user.email} />
    </div>
  );
}

export default UserDashboard;
