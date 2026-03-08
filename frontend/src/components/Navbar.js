import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  };

  const userInitials = user && user.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const firstName = user && user.name ? user.name.split(' ')[0] : 'Profile';

  return (
    <nav style={{
      background: 'linear-gradient(90deg, #312e81 0%, #4F46E5 100%)',
      padding: '0 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: '64px',
      boxShadow: '0 2px 12px rgba(79,70,229,0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Brand */}
      <Link to="/" style={{ ...navLinkStyle, fontSize: '20px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
        🛍️ ProductStore
      </Link>

      {/* Links */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {(token || user) ? (
          <>
            <Link to="/" style={{ ...navLinkStyle, padding: '8px 14px', borderRadius: '8px' }}>Dashboard</Link>
            <Link to="/add" style={{ ...navLinkStyle, padding: '8px 14px', borderRadius: '8px' }}>Add Product</Link>

            {/* Profile Badge */}
            <Link to="/profile" style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              backgroundColor: 'rgba(255,255,255,0.15)',
              padding: '6px 14px 6px 6px',
              borderRadius: '24px',
              textDecoration: 'none',
              color: 'white',
              fontWeight: '600',
              fontSize: '15px',
              transition: 'background 0.2s',
            }}>
              <div style={{
                width: '30px', height: '30px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #fff 0%, #e0e7ff 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '12px', fontWeight: '800', color: '#4F46E5',
                flexShrink: 0,
              }}>
                {userInitials}
              </div>
              {firstName}
            </Link>

            <button
              onClick={handleLogout}
              style={{
                backgroundColor: 'rgba(239,68,68,0.85)', color: 'white', border: '1px solid rgba(255,255,255,0.2)',
                padding: '8px 16px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer',
                fontFamily: 'Outfit, sans-serif', fontSize: '14px', transition: 'all 0.2s',
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ ...navLinkStyle, padding: '8px 14px', borderRadius: '8px' }}>Login</Link>
            <Link to="/signup" style={{
              ...navLinkStyle,
              backgroundColor: 'white', color: '#4F46E5',
              padding: '8px 18px', borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(255,255,255,0.2)'
            }}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;