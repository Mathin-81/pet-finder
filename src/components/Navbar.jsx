import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, logout, isAdmin } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">🐾 Pet Finder</Link>
        <div className="navbar-links">
          <Link to="/pets">Browse Pets</Link>
          {user ? (
            <>
              {isAdmin && <Link to="/add-pet">Add Pet</Link>}
              {isAdmin && <Link to="/admin/requests">Requests</Link>}
              {!isAdmin && <Link to="/my-requests">My Requests</Link>}
              <div className="navbar-user">
                <span>👤 {user.name}</span>
                <button onClick={logout}>Logout</button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
