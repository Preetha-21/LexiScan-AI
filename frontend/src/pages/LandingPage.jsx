import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: '🔍',
    title: 'Smart AI Analysis',
    desc: 'Advanced Gemini AI extracts key clauses, terms, and obligations automatically from any complex legal document.',
    color: 'from-blue-500/20 to-blue-600/10',
    border: 'border-blue-500/20',
  },
  {
    icon: '⚠️',
    title: 'Risk Detection',
    desc: 'Identify risky clauses, hidden liabilities, and legal pitfalls instantly before they become expensive problems.',
    color: 'from-amber-500/20 to-amber-600/10',
    border: 'border-amber-500/20',
  },
  {
    icon: '📝',
    title: 'Plain English Summary',
    desc: 'Complex legal jargon translated into simple, actionable explanations that everyone can understand.',
    color: 'from-emerald-500/20 to-emerald-600/10',
    border: 'border-emerald-500/20',
  },
  {
    icon: '🛡️',
    title: 'Risk Score',
    desc: 'Get a clear Low / Medium / High risk score for every contract so you can prioritize your review.',
    color: 'from-purple-500/20 to-purple-600/10',
    border: 'border-purple-500/20',
  },
  {
    icon: '💡',
    title: 'Recommendations',
    desc: 'Receive specific, actionable recommendations for negotiating better terms and reducing legal exposure.',
    color: 'from-pink-500/20 to-pink-600/10',
    border: 'border-pink-500/20',
  },
  {
    icon: '📂',
    title: 'Contract History',
    desc: 'Organize and search through all your analyzed contracts with full history and re-analysis support.',
    color: 'from-cyan-500/20 to-cyan-600/10',
    border: 'border-cyan-500/20',
  },
];

const steps = [
  { step: '01', title: 'Upload PDF', desc: 'Securely upload your legal contract in PDF format.' },
  { step: '02', title: 'AI Analysis', desc: 'Our Gemini-powered engine scans every clause for risks.' },
  { step: '03', title: 'Get Report', desc: 'Receive a full risk report with plain-English explanations.' },
];

const stats = [
  { value: '10,000+', label: 'Contracts Analyzed' },
  { value: '98%', label: 'Accuracy Rate' },
  { value: '<30s', label: 'Average Analysis Time' },
  { value: 'Free', label: 'To Get Started' },
];

const LandingPage = () => {
  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif" }} className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden">

      {/* ─── NAVBAR ─────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(15,23,42,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(148,163,184,0.08)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(99,102,241,0.4)',
            }}>
              <span style={{ fontWeight: 800, fontSize: 18, color: '#fff' }}>L</span>
            </div>
            <span style={{
              fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px',
              background: 'linear-gradient(135deg,#818cf8,#c084fc,#f472b6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>LexiScan AI</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Link to="/login" style={{ color: '#94a3b8', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = '#94a3b8'}>
              Log In
            </Link>
            <Link to="/register" style={{
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              color: '#fff', fontWeight: 600, padding: '10px 22px', borderRadius: 10,
              textDecoration: 'none', fontSize: 15,
              boxShadow: '0 4px 15px rgba(99,102,241,0.35)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(99,102,241,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(99,102,241,0.35)'; }}>
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── HERO ───────────────────────────────────────────── */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        paddingTop: 100, paddingBottom: 80, paddingLeft: 24, paddingRight: 24,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Background blobs */}
        <div style={{
          position: 'absolute', top: '20%', left: '10%', width: 600, height: 600,
          borderRadius: '50%', background: 'radial-gradient(circle,rgba(99,102,241,0.12) 0%,transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '5%', width: 400, height: 400,
          borderRadius: '50%', background: 'radial-gradient(circle,rgba(192,132,252,0.1) 0%,transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 800, textAlign: 'center', position: 'relative', zIndex: 1 }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 18px', borderRadius: 999,
            background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)',
            color: '#a5b4fc', fontSize: 13, fontWeight: 600, letterSpacing: '0.05em',
            marginBottom: 32,
          }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#818cf8', display: 'inline-block', boxShadow: '0 0 8px #818cf8' }} />
            Powered by Google Gemini AI
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 'clamp(42px, 7vw, 80px)', fontWeight: 900,
            lineHeight: 1.05, letterSpacing: '-2px', marginBottom: 28,
            color: '#f8fafc',
          }}>
            AI-Powered<br />
            <span style={{
              background: 'linear-gradient(135deg,#818cf8 0%,#c084fc 50%,#f472b6 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Contract Analysis</span>
          </h1>

          {/* Sub */}
          <p style={{
            fontSize: 20, color: '#94a3b8', lineHeight: 1.7,
            maxWidth: 580, margin: '0 auto 48px',
          }}>
            Upload any legal contract and get instant risk assessment, clause extraction,
            and plain-English summaries — in under 30 seconds.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
            <Link to="/register" style={{
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              color: '#fff', fontWeight: 700, padding: '16px 36px',
              borderRadius: 14, textDecoration: 'none', fontSize: 17,
              boxShadow: '0 8px 30px rgba(99,102,241,0.45)',
              display: 'flex', alignItems: 'center', gap: 8,
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(99,102,241,0.55)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(99,102,241,0.45)'; }}>
              Start Analyzing Free
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
            <Link to="/login" style={{
              color: '#94a3b8', fontWeight: 600, padding: '16px 36px',
              borderRadius: 14, textDecoration: 'none', fontSize: 17,
              border: '1px solid rgba(148,163,184,0.2)',
              background: 'rgba(30,41,59,0.5)',
              transition: 'background 0.2s, color 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(51,65,85,0.7)'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(30,41,59,0.5)'; e.currentTarget.style.color = '#94a3b8'; }}>
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ──────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg,rgba(99,102,241,0.08),rgba(139,92,246,0.05))',
        borderTop: '1px solid rgba(148,163,184,0.08)',
        borderBottom: '1px solid rgba(148,163,184,0.08)',
        padding: '40px 24px',
      }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 32, textAlign: 'center',
        }}>
          {stats.map((s, i) => (
            <div key={i}>
              <div style={{
                fontSize: 38, fontWeight: 900, letterSpacing: '-1px',
                background: 'linear-gradient(135deg,#818cf8,#c084fc)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>{s.value}</div>
              <div style={{ color: '#64748b', fontSize: 14, fontWeight: 500, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FEATURES ───────────────────────────────────────── */}
      <section style={{ padding: '100px 24px', background: 'rgba(15,23,42,0.8)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, marginBottom: 16 }}>
              Everything You Need
            </h2>
            <p style={{ color: '#64748b', fontSize: 18, maxWidth: 500, margin: '0 auto' }}>
              Professional contract analysis tools built for businesses and individuals.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 24,
          }}>
            {features.map((f, i) => (
              <div key={i} style={{
                background: `linear-gradient(135deg,${f.color.split(' ')[0].replace('from-', '').replace(/\//g, ' / ')})`,
                background: 'rgba(30,41,59,0.6)',
                border: '1px solid rgba(148,163,184,0.1)',
                borderRadius: 20, padding: '32px 28px',
                backdropFilter: 'blur(12px)',
                transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
                cursor: 'default',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(148,163,184,0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                <div style={{ fontSize: 40, marginBottom: 20 }}>{f.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: '#f1f5f9' }}>{f.title}</h3>
                <p style={{ color: '#94a3b8', lineHeight: 1.6, fontSize: 15 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ───────────────────────────────────── */}
      <section style={{ padding: '100px 24px', background: 'rgba(15,23,42,0.95)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, marginBottom: 16 }}>
              How It Works
            </h2>
            <p style={{ color: '#64748b', fontSize: 18 }}>Three simple steps to peace of mind.</p>
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 48,
          }}>
            {steps.map((s, i) => (
              <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
                <div style={{
                  width: 80, height: 80, borderRadius: '50%', margin: '0 auto 24px',
                  background: 'rgba(99,102,241,0.12)',
                  border: '2px solid rgba(99,102,241,0.35)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28, fontWeight: 900,
                  background: 'linear-gradient(135deg,#818cf8,#c084fc)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  boxShadow: '0 0 20px rgba(99,102,241,0.2)',
                }}>
                  <span style={{
                    background: 'linear-gradient(135deg,#818cf8,#c084fc)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    fontWeight: 900, fontSize: 26,
                  }}>{s.step}</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, color: '#f1f5f9' }}>{s.title}</h3>
                <p style={{ color: '#64748b', lineHeight: 1.6, fontSize: 15 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BAND ───────────────────────────────────────── */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(135deg,rgba(99,102,241,0.15),rgba(139,92,246,0.1))',
        borderTop: '1px solid rgba(99,102,241,0.2)',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: 'clamp(26px,4vw,40px)', fontWeight: 800, marginBottom: 16 }}>
          Ready to Analyze Your First Contract?
        </h2>
        <p style={{ color: '#94a3b8', fontSize: 18, marginBottom: 40 }}>
          Join thousands of users who trust LexiScan AI for smarter contract review.
        </p>
        <Link to="/register" style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
          color: '#fff', fontWeight: 700, padding: '18px 44px',
          borderRadius: 14, textDecoration: 'none', fontSize: 18,
          boxShadow: '0 8px 30px rgba(99,102,241,0.45)',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}>
          Get Started — It's Free
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
        </Link>
      </section>

      {/* ─── FOOTER ─────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(148,163,184,0.08)',
        padding: '40px 24px',
        textAlign: 'center',
        background: '#0a1020',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontWeight: 800, fontSize: 14, color: '#fff' }}>L</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 16, color: '#94a3b8' }}>LexiScan AI</span>
        </div>
        <p style={{ color: '#475569', fontSize: 14 }}>
          © {new Date().getFullYear()} LexiScan AI. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
