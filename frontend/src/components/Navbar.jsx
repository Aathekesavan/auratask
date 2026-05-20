import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Shield, User, ListTodo } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    borderBottom: '1px solid var(--border-glass)',
    backgroundColor: 'rgba(10, 14, 23, 0.7)',
    backdropFilter: 'blur(12px)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  };

  return (
    <header style={navStyles}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
        <ListTodo size={24} color="var(--color-neon-blue)" />
        <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
          AuraTask
        </span>
      </Link>

      <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-glass)',
              }}>
                <User size={16} color="var(--text-secondary)" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                  {user.name}
                </span>
                <span style={{ display: 'flex', gap: '4px' }}>
                  {user.role === 'admin' ? (
                    <span className="badge badge-admin" style={{ fontSize: '0.6rem', padding: '1px 6px' }}>
                      <Shield size={8} style={{ marginRight: '3px' }} /> Admin
                    </span>
                  ) : (
                    <span className="badge" style={{
                      fontSize: '0.6rem',
                      padding: '1px 6px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'var(--text-secondary)'
                    }}>
                      User
                    </span>
                  )}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="btn-outline"
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.85rem',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <LogOut size={14} />
              <span>Logout</span>
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button className="btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>
                Sign In
              </button>
            </Link>
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <button className="btn-gradient" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>
                Register
              </button>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
