import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiEyeLine, RiEyeOffLine, RiArrowRightLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', college: '' });
  const [showPass, setShowPass] = useState(false);
  const { register, loading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();
    if (form.password.length < 6) { toast.error('Password must be 6+ characters'); return; }
    const result = await register(form.name, form.email, form.password, form.college);
    if (result.success) { toast.success('Account created! 🎯'); navigate('/career-setup', { replace: true }); }
    else toast.error(result.message);
  };

  const fields = [
    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Arjun Sharma', required: true },
    { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true },
    { key: 'college', label: 'College (optional)', type: 'text', placeholder: 'VFSTR, IIT, NIT...', required: false },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#0A0A0B', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
      {/* Glow */}
      <div style={{ position: 'fixed', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 400, background: 'radial-gradient(ellipse, rgba(245,158,11,0.06), transparent)', pointerEvents: 'none' }} />

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 10 }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, #F59E0B, #D97706)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: 17, color: '#0A0A0B',
            boxShadow: '0 4px 16px rgba(245,158,11,0.3)',
          }}>P</div>
          <span style={{ color: '#FAFAF9', fontWeight: 900, fontSize: 18 }}>PrepPilot</span>
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px', marginBottom: 6 }}>
          Start your prep
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)', marginBottom: 28 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#F59E0B', fontWeight: 600 }}>Sign in</Link>
        </p>

        <div style={{ background: '#111110', borderRadius: 20, border: '1px solid rgba(255,255,255,0.07)', padding: 28 }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }} noValidate>
            {fields.map(({ key, label, type, placeholder, required }) => (
              <div key={key}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'rgba(250,250,249,0.5)', marginBottom: 7 }}>{label}</label>
                <input type={type} required={required} value={form[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })}
                  placeholder={placeholder}
                  style={{ width: '100%', padding: '13px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 12, outline: 'none', color: '#FAFAF9', fontSize: 14, transition: 'border-color 0.2s' }}
                  onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
                />
              </div>
            ))}

            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'rgba(250,250,249,0.5)', marginBottom: 7 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPass ? 'text' : 'password'} required value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="Min 6 characters"
                  style={{ width: '100%', padding: '13px 44px 13px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 12, outline: 'none', color: '#FAFAF9', fontSize: 14 }}
                  onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>
                  {showPass ? <RiEyeOffLine /> : <RiEyeLine />}
                </button>
              </div>
            </div>

            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="button" onClick={handleSubmit} disabled={loading}
              style={{
                width: '100%', padding: '14px', marginTop: 4,
                background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                border: 'none', borderRadius: 12, cursor: 'pointer',
                color: '#0A0A0B', fontSize: 15, fontWeight: 800,
                boxShadow: '0 4px 20px rgba(245,158,11,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                opacity: loading ? 0.6 : 1,
              }}>
              {loading ? 'Creating...' : (<>Create Account <RiArrowRightLine /></>)}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
