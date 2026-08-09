import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: '📊' },
  { name: 'Upload Contract', path: '/upload', icon: '☁️' },
  { name: 'My Contracts', path: '/contracts', icon: '📄' },
  { name: 'Profile', path: '/profile', icon: '👤' },
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const items = isAdmin
    ? [...navItems, { name: 'Admin', path: '/admin', icon: '🛡️' }]
    : navItems;

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <>
      {/* Overlay on mobile */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
            zIndex: 40, display: 'block',
          }}
          className="md:hidden"
        />
      )}

      <aside style={{
        position: 'fixed', top: 0, left: 0, bottom: 0, width: 260,
        background: 'rgba(15,23,42,0.97)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(148,163,184,0.08)',
        display: 'flex', flexDirection: 'column',
        zIndex: 50,
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.3s ease',
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
        className="md:translate-x-0"
        style={{
          position: 'fixed', top: 0, left: 0, bottom: 0, width: 260,
          background: 'rgba(15,23,42,0.97)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(148,163,184,0.08)',
          display: 'flex', flexDirection: 'column',
          zIndex: 50,
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        {/* Logo */}
        <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid rgba(148,163,184,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 16px rgba(99,102,241,0.4)', flexShrink: 0,
            }}>
              <span style={{ fontWeight: 900, fontSize: 19, color: '#fff' }}>L</span>
            </div>
            <span style={{
              fontSize: 19, fontWeight: 800, letterSpacing: '-0.5px',
              background: 'linear-gradient(135deg,#818cf8,#c084fc)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>LexiScan AI</span>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4, overflowY: 'auto' }}>
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => { if (isOpen) toggleSidebar(); }}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 16px', borderRadius: 12,
                textDecoration: 'none',
                fontWeight: 600, fontSize: 15,
                transition: 'all 0.15s',
                ...(isActive ? {
                  background: 'rgba(99,102,241,0.15)',
                  color: '#818cf8',
                  border: '1px solid rgba(99,102,241,0.25)',
                  boxShadow: '0 0 12px rgba(99,102,241,0.1)',
                } : {
                  background: 'transparent',
                  color: '#64748b',
                  border: '1px solid transparent',
                }),
              })}
            >
              <span style={{ fontSize: 18, width: 22, textAlign: 'center' }}>{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(148,163,184,0.06)' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 14px', borderRadius: 12,
            background: 'rgba(30,41,59,0.5)',
            marginBottom: 10,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, fontWeight: 800, color: '#fff',
            }}>
              {getInitials(user?.full_name || user?.email)}
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontWeight: 700, fontSize: 14, color: '#e2e8f0', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.full_name || 'User'}
              </p>
              <p style={{ fontSize: 12, color: '#475569', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.email}
              </p>
            </div>
          </div>

          <button
            onClick={logout}
            id="logout-btn"
            style={{
              width: '100%', padding: '10px 16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              background: 'rgba(239,68,68,0.08)',
              border: '1px solid rgba(239,68,68,0.15)',
              borderRadius: 10, cursor: 'pointer',
              color: '#f87171', fontWeight: 600, fontSize: 14,
              transition: 'all 0.2s', fontFamily: 'inherit',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.15)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.15)'; }}>
            🚪 Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
