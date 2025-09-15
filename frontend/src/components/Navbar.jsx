import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">ToDo List Web Pro</div>
      <div className="navbar-links">
        <Link to="/" className="navbar-link">Tasks</Link>
        <Link to="/statistics" className="navbar-link">Statistics</Link>
      </div>
      <div className="navbar-user">
        <span>Welcome, {user?.username}</span>
        <button className="navbar-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;