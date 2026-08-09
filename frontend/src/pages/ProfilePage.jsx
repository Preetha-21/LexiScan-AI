import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [fullName, setFullName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync fullName when user loads
  useEffect(() => {
    if (user?.full_name) setFullName(user.full_name);
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || fullName === user?.full_name) return;
    setIsSubmitting(true);
    try {
      await updateProfile({ full_name: fullName.trim() });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const card = {
    background: 'rgba(30,41,59,0.7)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(148,163,184,0.1)',
    borderRadius: 20,
    overflow: 'hidden',
  };

  const inputStyle = {
    width: '100%', padding: '13px 16px',
    background: 'rgba(15,23,42,0.6)',
    border: '1px solid rgba(148,163,184,0.15)',
    borderRadius: 12, color: '#f1f5f9', fontSize: 15,
    outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  };

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '32px 0' }}>
      <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: '#f1f5f9' }}>Your Profile</h1>
      <p style={{ color: '#64748b', marginBottom: 32, fontSize: 16 }}>Manage your account information</p>

      <div style={card}>
        {/* Banner */}
        <div style={{
          height: 120,
          background: 'linear-gradient(135deg,rgba(79,70,229,0.6),rgba(139,92,246,0.4),rgba(217,70,239,0.3))',
          position: 'relative',
        }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: -30, right: -30, width: 160, height: 160, borderRadius: '50%', background: 'rgba(139,92,246,0.15)' }} />
          <div style={{ position: 'absolute', bottom: -20, left: '30%', width: 80, height: 80, borderRadius: '50%', background: 'rgba(99,102,241,0.15)' }} />
        </div>

        <div style={{ padding: '0 40px 40px', position: 'relative' }}>
          {/* Avatar */}
          <div style={{ marginTop: -50, marginBottom: 24 }}>
            <div style={{
              width: 96, height: 96, borderRadius: '50%',
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 36, fontWeight: 900, color: '#fff',
              border: '4px solid #0f172a',
              boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
            }}>
              {getInitials(user?.full_name || user?.email)}
            </div>
          </div>

          {/* Role badge */}
          <div style={{ marginBottom: 32 }}>
            <span style={{
              padding: '5px 14px', borderRadius: 999, fontSize: 12,
              fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
              background: user?.role === 'admin' ? 'rgba(139,92,246,0.15)' : 'rgba(99,102,241,0.15)',
              border: user?.role === 'admin' ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(99,102,241,0.3)',
              color: user?.role === 'admin' ? '#c084fc' : '#818cf8',
            }}>
              {user?.role || 'User'}
            </span>
            {user?.created_at && (
              <span style={{ color: '#475569', fontSize: 13, marginLeft: 12 }}>
                Joined {new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Full Name */}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8, letterSpacing: '0.02em' }}>
                  FULL NAME
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.6)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(148,163,184,0.15)'}
                />
              </div>

              {/* Email (read-only) */}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8, letterSpacing: '0.02em' }}>
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  style={{ ...inputStyle, background: 'rgba(15,23,42,0.3)', color: '#475569', cursor: 'not-allowed' }}
                />
                <p style={{ color: '#334155', fontSize: 12, marginTop: 6 }}>Email address cannot be changed.</p>
              </div>

              {/* Account ID */}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8, letterSpacing: '0.02em' }}>
                  ACCOUNT ID
                </label>
                <input
                  type="text"
                  value={`#${user?.id || '—'}`}
                  disabled
                  style={{ ...inputStyle, background: 'rgba(15,23,42,0.3)', color: '#475569', cursor: 'not-allowed' }}
                />
              </div>

              {/* Save button */}
              <div style={{ paddingTop: 12, borderTop: '1px solid rgba(148,163,184,0.1)', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  id="save-profile-btn"
                  type="submit"
                  disabled={isSubmitting || !fullName.trim() || fullName === user?.full_name}
                  style={{
                    padding: '12px 32px',
                    background: (isSubmitting || !fullName.trim() || fullName === user?.full_name)
                      ? 'rgba(99,102,241,0.3)'
                      : 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                    color: '#fff', fontWeight: 700, fontSize: 15,
                    border: 'none', borderRadius: 12,
                    cursor: (isSubmitting || !fullName.trim() || fullName === user?.full_name) ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 15px rgba(99,102,241,0.25)',
                    transition: 'transform 0.2s',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}
                  onMouseEnter={e => { if (!isSubmitting && fullName !== user?.full_name) e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}>
                  {isSubmitting ? (
                    <>
                      <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                      Saving…
                    </>
                  ) : '✓ Save Changes'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default ProfilePage;
