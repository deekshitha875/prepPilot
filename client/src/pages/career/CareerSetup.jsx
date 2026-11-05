import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { RiArrowRightLine, RiCheckLine, RiBrainLine, RiCalendarLine, RiTimeLine, RiUserLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import { careerAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';

const ROLES = [
  { id: 'sde',            label: 'Software Dev (SDE)',    icon: '💻', desc: 'DSA + CS fundamentals + system design' },
  { id: 'fullstack',      label: 'Full Stack Developer',  icon: '🌐', desc: 'DSA + frontend + backend + databases' },
  { id: 'frontend',       label: 'Frontend Developer',    icon: '🎨', desc: 'HTML/CSS/JS + React + DSA basics' },
  { id: 'backend',        label: 'Backend Developer',     icon: '⚙️', desc: 'APIs + databases + system design + DSA' },
  { id: 'data_analyst',   label: 'Data Analyst',          icon: '📊', desc: 'SQL + Python + statistics + Excel' },
  { id: 'data_scientist', label: 'Data Scientist',        icon: '🤖', desc: 'ML + Python + statistics + DSA' },
  { id: 'data_engineer',  label: 'Data Engineer',         icon: '🔧', desc: 'SQL + Spark + pipelines + DSA' },
  { id: 'cybersecurity',  label: 'Cybersecurity Analyst', icon: '🔒', desc: 'Networks + OS + security protocols' },
  { id: 'cloud_engineer', label: 'Cloud Engineer',        icon: '☁️', desc: 'AWS/GCP/Azure + networking + DevOps' },
  { id: 'devops',         label: 'DevOps Engineer',       icon: '🚀', desc: 'CI/CD + Docker + Kubernetes + Linux' },
  { id: 'mobile_dev',     label: 'Mobile App Developer',  icon: '📱', desc: 'React Native / Flutter + DSA basics' },
];

const EXPERIENCE = [
  { id: 'beginner',     label: 'Beginner',     desc: 'Just starting out, little programming experience' },
  { id: 'intermediate', label: 'Intermediate', desc: 'Know basics, solved some problems' },
  { id: 'advanced',     label: 'Advanced',     desc: 'Confident in DSA, preparing for top companies' },
];

const COMPANIES = ['Google','Microsoft','Amazon','Flipkart','Infosys','TCS','Wipro','Cognizant','Accenture','Adobe','Uber','Swiggy','Zomato'];

export default function CareerSetup() {
  const [step, setStep] = useState(1); // 1=roles, 2=experience, 3=goals
  const [form, setForm] = useState({
    roles: [],
    primaryRole: '',
    experienceLevel: '',
    targetCompanies: [],
    placementDate: '',
    studyHoursPerDay: 3,
    currentYear: 3,
  });
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const toggleRole = (id) => {
    setForm(f => ({
      ...f,
      roles: f.roles.includes(id) ? f.roles.filter(r => r !== id) : [...f.roles, id],
      primaryRole: f.primaryRole || id,
    }));
  };

  const toggleCompany = (c) => {
    setForm(f => ({
      ...f,
      targetCompanies: f.targetCompanies.includes(c) ? f.targetCompanies.filter(x => x !== c) : [...f.targetCompanies, c],
    }));
  };

  const handleSubmit = async () => {
    if (form.roles.length === 0) { toast.error('Select at least one role'); return; }
    if (!form.experienceLevel) { toast.error('Select your experience level'); return; }
    setLoading(true);
    try {
      await careerAPI.save({ ...form, primaryRole: form.primaryRole || form.roles[0] });
      toast.success('Career goals saved! Let\'s build your roadmap 🎯');
      navigate('/dashboard');
    } catch (e) {
      toast.error('Failed to save. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { num: 1, label: 'Career Role' },
    { num: 2, label: 'Experience' },
    { num: 3, label: 'Goals' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#09090B', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 16px' }}>
      {/* Ambient glow */}
      <div style={{ position: 'fixed', top: '10%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(245,158,11,0.05), transparent)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 720, position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, #F59E0B, #B45309)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 22, fontWeight: 900, color: '#09090B' }}>P</div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px', marginBottom: 6 }}>
            Set up your preparation
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)' }}>
            Hey {user?.name?.split(' ')[0]} — let's personalize your roadmap. Takes 2 minutes.
          </p>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 32 }}>
          {steps.map((s, i) => (
            <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800,
                  background: step > s.num ? '#4ADE80' : step === s.num ? '#F59E0B' : 'rgba(255,255,255,0.08)',
                  color: step >= s.num ? '#09090B' : 'rgba(255,255,255,0.4)',
                }}>
                  {step > s.num ? <RiCheckLine /> : s.num}
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: step === s.num ? '#F59E0B' : 'rgba(255,255,255,0.35)' }}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div style={{ width: 40, height: 1, background: 'rgba(255,255,255,0.1)' }} />}
            </div>
          ))}
        </div>

        {/* Card */}
        <div style={{ background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '32px', minHeight: 400 }}>
          <AnimatePresence mode="wait">

            {/* STEP 1 — Role Selection */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 800, color: '#FAFAF9', marginBottom: 6 }}>Which role are you targeting?</h2>
                <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.4)', marginBottom: 20 }}>Select all that apply. You can change this later.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
                  {ROLES.map(role => {
                    const selected = form.roles.includes(role.id);
                    return (
                      <motion.button key={role.id} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
                        onClick={() => toggleRole(role.id)}
                        style={{
                          padding: '14px 16px', borderRadius: 14, border: `1px solid ${selected ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.08)'}`,
                          background: selected ? 'rgba(245,158,11,0.08)' : 'rgba(255,255,255,0.02)',
                          cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                          <span style={{ fontSize: 20 }}>{role.icon}</span>
                          {selected && <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><RiCheckLine style={{ color: '#09090B', fontSize: 11 }} /></div>}
                        </div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: selected ? '#F59E0B' : '#FAFAF9', marginBottom: 4 }}>{role.label}</p>
                        <p style={{ fontSize: 11, color: 'rgba(250,250,249,0.38)', lineHeight: 1.4 }}>{role.desc}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2 — Experience */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 800, color: '#FAFAF9', marginBottom: 6 }}>What's your current level?</h2>
                <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.4)', marginBottom: 24 }}>This helps us set the right difficulty for your roadmap.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                  {EXPERIENCE.map(e => {
                    const selected = form.experienceLevel === e.id;
                    return (
                      <button key={e.id} onClick={() => setForm(f => ({ ...f, experienceLevel: e.id }))}
                        style={{ padding: '16px 20px', borderRadius: 14, border: `1px solid ${selected ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.08)'}`, background: selected ? 'rgba(245,158,11,0.08)' : 'rgba(255,255,255,0.02)', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 16, transition: 'all 0.15s' }}>
                        <div style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${selected ? '#F59E0B' : 'rgba(255,255,255,0.2)'}`, background: selected ? '#F59E0B' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          {selected && <RiCheckLine style={{ color: '#09090B', fontSize: 13 }} />}
                        </div>
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 700, color: selected ? '#F59E0B' : '#FAFAF9', marginBottom: 3 }}>{e.label}</p>
                          <p style={{ fontSize: 12, color: 'rgba(250,250,249,0.45)' }}>{e.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(250,250,249,0.4)', display: 'block', marginBottom: 8 }}>Current Year</label>
                    <select value={form.currentYear} onChange={e => setForm(f => ({ ...f, currentYear: parseInt(e.target.value) }))}
                      style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.04)', color: '#FAFAF9', fontSize: 13, outline: 'none' }}>
                      {[1,2,3,4,'Final','Graduate'].map(y => <option key={y} value={y} style={{ background: '#111110' }}>Year {y}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(250,250,249,0.4)', display: 'block', marginBottom: 8 }}>Study Hours/Day: {form.studyHoursPerDay}h</label>
                    <input type="range" min="1" max="12" value={form.studyHoursPerDay} onChange={e => setForm(f => ({ ...f, studyHoursPerDay: parseInt(e.target.value) }))}
                      style={{ width: '100%', accentColor: '#F59E0B', marginTop: 8 }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}><span>1h</span><span>12h</span></div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3 — Goals */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 800, color: '#FAFAF9', marginBottom: 6 }}>Final details</h2>
                <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.4)', marginBottom: 24 }}>Optional but helps us make better recommendations.</p>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(250,250,249,0.4)', display: 'block', marginBottom: 10 }}>Target Companies</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {COMPANIES.map(c => {
                      const sel = form.targetCompanies.includes(c);
                      return (
                        <button key={c} onClick={() => toggleCompany(c)}
                          style={{ padding: '7px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: `1px solid ${sel ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.1)'}`, background: sel ? 'rgba(245,158,11,0.1)' : 'transparent', color: sel ? '#F59E0B' : 'rgba(250,250,249,0.55)', transition: 'all 0.15s' }}>
                          {c}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(250,250,249,0.4)', display: 'block', marginBottom: 8 }}>
                    <RiCalendarLine style={{ display: 'inline', marginRight: 6 }} />Placement / Interview Date (optional)
                  </label>
                  <input type="date" value={form.placementDate} onChange={e => setForm(f => ({ ...f, placementDate: e.target.value }))}
                    style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.04)', color: '#FAFAF9', fontSize: 13, outline: 'none', colorScheme: 'dark', width: '100%' }}
                    onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'} />
                </div>

                {/* Summary */}
                <div style={{ marginTop: 24, padding: '16px 18px', borderRadius: 14, background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: '#F59E0B', marginBottom: 8 }}>Your Setup Summary</p>
                  <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.6)' }}>
                    {form.roles.length} role{form.roles.length !== 1 ? 's' : ''} selected · {form.experienceLevel} level · {form.studyHoursPerDay}h/day
                    {form.targetCompanies.length > 0 ? ` · Targeting ${form.targetCompanies.slice(0,3).join(', ')}${form.targetCompanies.length > 3 ? '...' : ''}` : ''}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
          <button onClick={() => step > 1 ? setStep(s => s - 1) : navigate('/dashboard')}
            style={{ padding: '12px 20px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', background: 'transparent', color: 'rgba(250,250,249,0.5)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
            {step === 1 ? 'Skip for now' : '← Back'}
          </button>

          {step < 3 ? (
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => {
                if (step === 1 && form.roles.length === 0) { toast.error('Select at least one role'); return; }
                if (step === 2 && !form.experienceLevel) { toast.error('Select your experience level'); return; }
                setStep(s => s + 1);
              }}
              style={{ padding: '12px 28px', borderRadius: 12, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, #F59E0B, #B45309)', color: '#09090B', fontSize: 14, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 16px rgba(245,158,11,0.25)' }}>
              Continue <RiArrowRightLine />
            </motion.button>
          ) : (
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={handleSubmit} disabled={loading}
              style={{ padding: '12px 28px', borderRadius: 12, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, #F59E0B, #B45309)', color: '#09090B', fontSize: 14, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 16px rgba(245,158,11,0.25)', opacity: loading ? 0.6 : 1 }}>
              {loading ? 'Saving...' : <>Build My Roadmap <RiArrowRightLine /></>}
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
