import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ user, logout }) {
  return (
    <nav className="navbar">
      <h2 className="logo">Intern Portal</h2>
      {user && (
        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;