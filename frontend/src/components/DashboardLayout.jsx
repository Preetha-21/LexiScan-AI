import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{
      minHeight: '100vh', background: '#0f172a', color: '#f8fafc',
      fontFamily: "'Inter', system-ui, sans-serif",
      display: 'flex',
    }}>
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main content — offset by sidebar width on desktop */}
      <main style={{
        flex: 1,
        marginLeft: 260,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
      }}
        // On mobile, no margin
        className="main-content"
      >
        {/* Mobile top bar */}
        <header style={{
          height: 64,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 20px',
          borderBottom: '1px solid rgba(148,163,184,0.07)',
          background: 'rgba(15,23,42,0.8)',
          backdropFilter: 'blur(16px)',
          position: 'sticky', top: 0, zIndex: 30,
        }}
          className="mobile-header"
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#94a3b8', fontSize: 24, padding: '4px 8px',
              borderRadius: 8, display: 'flex', alignItems: 'center',
            }}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <span style={{
            fontSize: 18, fontWeight: 800,
            background: 'linear-gradient(135deg,#818cf8,#c084fc)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>LexiScan AI</span>
          <div style={{ width: 40 }} />
        </header>

        {/* Page content */}
        <div style={{ flex: 1, padding: '32px 32px', overflowY: 'auto', maxWidth: 1400, width: '100%' }}>
          <Outlet />
        </div>
      </main>

      <style>{`
        @media (min-width: 768px) {
          .mobile-header { display: none !important; }
        }
        @media (max-width: 767px) {
          .main-content { margin-left: 0 !important; }
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
