import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiEyeLine, RiEyeOffLine, RiArrowRightLine, RiShieldCheckLine, RiBrainLine, RiBarChartLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const { login, loading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();
    if (!form.email || !form.password) { toast.error('Fill in all fields'); return; }
    const result = await login(form.email, form.password);
    if (result.success) { 
      navigate('/dashboard', { replace: true });
    } else {
      toast.error(result.message || 'Invalid email or password', { duration: 4000 });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: '#09090B',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>

      {/* ─── LEFT: Brand ─── */}
      <div style={{
        width: '48%', minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px 56px',
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg, #0F0E0A 0%, #09090B 60%)',
        borderRight: '1px solid rgba(245,158,11,0.1)',
      }}>
        {/* Background pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            radial-gradient(ellipse 70% 50% at 20% 20%, rgba(245,158,11,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 80%, rgba(245,158,11,0.04) 0%, transparent 60%)
          `,
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.07,
          backgroundImage: 'linear-gradient(rgba(245,158,11,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.4) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          pointerEvents: 'none',
        }} />

        {/* Logo */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 13,
              background: 'linear-gradient(135deg, #F59E0B 0%, #B45309 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, fontWeight: 900, color: '#09090B',
              boxShadow: '0 8px 28px rgba(245,158,11,0.35)',
            }}>P</div>
            <div>
              <p style={{ fontSize: 18, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-0.5px' }}>PrepPilot</p>
              <p style={{ fontSize: 11, color: '#F59E0B', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>Placement Intelligence</p>
            </div>
          </div>
        </motion.div>

        {/* Hero */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <h2 style={{
              fontSize: 62, fontWeight: 900, lineHeight: 1.05,
              letterSpacing: '-3px', marginBottom: 24, color: '#FAFAF9',
            }}>
              Your edge.<br />
              <span style={{
                background: 'linear-gradient(90deg, #F59E0B 0%, #FCD34D 50%, #F59E0B 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Quantified.</span>
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(250,250,249,0.5)', lineHeight: 1.75, maxWidth: 380, marginBottom: 40 }}>
              Stop guessing. PrepPilot tracks every problem you solve, detects exactly where you're weak, and tells you what to do before your next interview.
            </p>
          </motion.div>

          {/* Feature list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { icon: RiBrainLine, title: '4 Platforms, 1 Dashboard', sub: 'LeetCode · Codeforces · GFG · HackerRank synced live' },
              { icon: RiBarChartLine, title: 'AI Weakness Detection', sub: 'Scores 16 DSA topics by difficulty, hints, time & accuracy' },
              { icon: RiShieldCheckLine, title: 'Placement Readiness Score', sub: 'Know exactly where you stand before the interview' },
            ].map((f, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.12 }}
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: 14,
                  padding: '15px 18px', borderRadius: 14,
                  background: 'rgba(245,158,11,0.04)',
                  border: '1px solid rgba(245,158,11,0.1)',
                  backdropFilter: 'blur(10px)',
                }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: 'rgba(245,158,11,0.12)',
                  border: '1px solid rgba(245,158,11,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <f.icon style={{ color: '#F59E0B', fontSize: 17 }} />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#FAFAF9', marginBottom: 3 }}>{f.title}</p>
                  <p style={{ fontSize: 12, color: 'rgba(250,250,249,0.4)' }}>{f.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', gap: -4 }}>
            {['A','B','C','D','E'].map((l, i) => (
              <div key={l} style={{
                width: 28, height: 28, borderRadius: '50%',
                background: `hsl(${30 + i * 15}, 80%, 50%)`,
                border: '2px solid #09090B',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800, color: '#fff',
                marginLeft: i > 0 ? -8 : 0,
              }}>{l}</div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.35)' }}>
            Built for placement warriors
          </p>
        </div>
      </div>

      {/* ─── RIGHT: Form ─── */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 40px', position: 'relative', background: '#09090B',
      }}>
        {/* Subtle radial glow behind form */}
        <div style={{
          position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}
          style={{ width: '100%', maxWidth: 400, position: 'relative', zIndex: 1 }}
        >
          <h1 style={{ fontSize: 32, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1.5px', marginBottom: 8 }}>
            Welcome back
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)', marginBottom: 32 }}>
            New here?{' '}
            <Link to="/register" style={{ color: '#F59E0B', fontWeight: 700, textDecoration: 'none' }}>
              Create a free account →
            </Link>
          </p>

          {/* Form card */}
          <div style={{
            background: 'rgba(255,255,255,0.025)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20, padding: '28px 28px 24px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }} noValidate>
              {/* Email */}
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.5px', color: 'rgba(250,250,249,0.5)', marginBottom: 8, textTransform: 'uppercase' }}>
                  Email
                </label>
                <input
                  type="email" required value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  style={{
                    width: '100%', padding: '14px 16px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 12, outline: 'none',
                    color: '#FAFAF9', fontSize: 14, transition: 'all 0.2s',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'rgba(245,158,11,0.6)'; e.target.style.background = 'rgba(245,158,11,0.04)'; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }}
                />
              </div>

              {/* Password */}
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.5px', color: 'rgba(250,250,249,0.5)', marginBottom: 8, textTransform: 'uppercase' }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPass ? 'text' : 'password'} required value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="············"
                    style={{
                      width: '100%', padding: '14px 48px 14px 16px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 12, outline: 'none',
                      color: '#FAFAF9', fontSize: 14, transition: 'all 0.2s',
                    }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(245,158,11,0.6)'; e.target.style.background = 'rgba(245,158,11,0.04)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} style={{
                    position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(255,255,255,0.3)', fontSize: 17, display: 'flex',
                  }}>
                    {showPass ? <RiEyeOffLine /> : <RiEyeLine />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.015, boxShadow: '0 8px 32px rgba(245,158,11,0.45)' }}
                whileTap={{ scale: 0.975 }}
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  width: '100%', padding: '15px',
                  background: loading ? 'rgba(245,158,11,0.4)' : 'linear-gradient(135deg, #F59E0B 0%, #B45309 100%)',
                  border: 'none', borderRadius: 12, cursor: loading ? 'not-allowed' : 'pointer',
                  color: '#09090B', fontSize: 15, fontWeight: 800, letterSpacing: '-0.3px',
                  boxShadow: '0 4px 20px rgba(245,158,11,0.28)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  marginTop: 4, transition: 'box-shadow 0.2s',
                }}>
                {loading ? 'Signing in...' : (<>Sign in <RiArrowRightLine style={{ fontSize: 18 }} /></>)}
              </motion.button>
            </form>
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '16px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
          </div>

          {/* Demo */}
          <button onClick={() => setForm({ email: 'demo@preppilot.app', password: 'demo1234' })}
            style={{
              width: '100%', padding: '13px', borderRadius: 12, cursor: 'pointer',
              background: 'transparent', border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(250,250,249,0.4)', fontSize: 13, fontWeight: 600,
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'; e.currentTarget.style.color = 'rgba(250,250,249,0.7)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(250,250,249,0.4)'; }}
          >
            Fill demo credentials
          </button>
        </motion.div>
      </div>
    </div>
  );
}
