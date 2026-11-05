import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiDashboardLine, RiCodeSSlashLine, RiBookOpenLine,
  RiBarChartLine, RiFileCodeLine, RiTestTubeLine,
  RiCalendarLine, RiBellLine, RiUserLine, RiLogoutBoxLine,
  RiLinkM, RiRoadMapLine, RiBookShelfLine, RiTargetLine,
  RiMenuLine, RiCloseLine,
} from 'react-icons/ri';
import useAuthStore from '../../store/authStore';

const navGroups = [
  {
    label: 'Overview',
    items: [
      { path: '/dashboard',    icon: RiDashboardLine, label: 'Dashboard' },
      { path: '/career-setup', icon: RiTargetLine,    label: 'Career Goals' },
    ]
  },
  {
    label: 'Prepare',
    items: [
      { path: '/roadmap',  icon: RiRoadMapLine,    label: 'Roadmap' },
      { path: '/topics',   icon: RiBookShelfLine,  label: 'Topic Notes' },
      { path: '/tracker',  icon: RiCodeSSlashLine, label: 'Problem Tracker' },
      { path: '/revision', icon: RiBookOpenLine,   label: 'Revision' },
    ]
  },
  {
    label: 'Practice',
    items: [
      { path: '/assessment', icon: RiTestTubeLine, label: 'Mock Tests' },
      { path: '/vault',      icon: RiFileCodeLine, label: 'Solution Vault' },
      { path: '/planner',    icon: RiCalendarLine, label: 'Study Planner' },
    ]
  },
  {
    label: 'Insights',
    items: [
      { path: '/platforms',    icon: RiLinkM,        label: 'Platforms' },
      { path: '/performance',  icon: RiBarChartLine, label: 'Performance' },
      { path: '/notifications',icon: RiBellLine,     label: 'Notifications' },
      { path: '/profile',      icon: RiUserLine,     label: 'Profile' },
    ]
  },
];

function SidebarContent({ onClose }) {
  const { logout, user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <div style={{ padding: '18px 16px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#F59E0B,#D97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 14, color: '#09090B', boxShadow: '0 4px 12px rgba(245,158,11,0.25)' }}>P</div>
          <div>
            <p style={{ fontWeight: 900, fontSize: 14, color: '#FAFAF9', letterSpacing: '-0.3px' }}>PrepPilot</p>
            <p style={{ fontSize: 10, color: 'rgba(250,250,249,0.3)', marginTop: 1 }}>Placement Intelligence</p>
          </div>
        </div>
        {onClose && <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.35)', cursor: 'pointer', fontSize: 18 }}><RiCloseLine /></button>}
      </div>

      {/* User */}
      <div style={{ padding: '10px 12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg,#F59E0B,#D97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#09090B', fontWeight: 800, fontSize: 13, flexShrink: 0 }}>
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#FAFAF9', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name || 'Student'}</p>
            <div style={{ display:'flex', alignItems:'center', gap:5 }}>
              <p style={{ fontSize: 10, color: 'rgba(250,250,249,0.3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.college || 'VFSTR'}</p>
              {(user?.currentStreak > 0) && <span style={{ fontSize:10, fontWeight:800, color:'#F59E0B', flexShrink:0 }}>{user.currentStreak}🔥</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Nav groups */}
      <nav style={{ flex: 1, padding: '8px 10px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 0 }}>
        {navGroups.map(group => (
          <div key={group.label} style={{ marginBottom: 6 }}>
            <p style={{ fontSize: 9, fontWeight: 800, color: 'rgba(250,250,249,0.2)', textTransform: 'uppercase', letterSpacing: 1.5, padding: '6px 10px 4px' }}>{group.label}</p>
            {group.items.map(({ path, icon: Icon, label }) => (
              <NavLink key={path} to={path} style={{ textDecoration: 'none' }} onClick={onClose}>
                {({ isActive }) => (
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 10px', borderRadius: 9, marginBottom: 1, background: isActive ? 'rgba(245,158,11,0.1)' : 'transparent', border: `1px solid ${isActive ? 'rgba(245,158,11,0.18)' : 'transparent'}`, color: isActive ? '#F59E0B' : 'rgba(250,250,249,0.45)', fontSize: 12, fontWeight: isActive ? 700 : 500, cursor: 'pointer', transition: 'all 0.12s' }}
                    onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#FAFAF9'; } }}
                    onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(250,250,249,0.45)'; } }}>
                    <Icon style={{ fontSize: 15, flexShrink: 0 }} />
                    <span>{label}</span>
                  </div>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: '8px 10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <button onClick={() => { logout(); navigate('/login'); }}
          style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '8px 10px', borderRadius: 9, background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(250,250,249,0.3)', fontSize: 12, fontWeight: 500, transition: 'all 0.12s' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#F87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.06)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(250,250,249,0.3)'; e.currentTarget.style.background = 'none'; }}>
          <RiLogoutBoxLine style={{ fontSize: 15 }} />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, []);

  return (
    <>
      {/* Desktop */}
      <div className="desktop-sidebar" style={{ display: 'none', position: 'fixed', left: 0, top: 0, height: '100%', width: 220, background: '#0D0D0C', borderRight: '1px solid rgba(255,255,255,0.05)', zIndex: 40, flexDirection: 'column' }}>
        <SidebarContent />
      </div>

      {/* Mobile hamburger */}
      <button onClick={() => setMobileOpen(true)} className="mobile-menu-btn"
        style={{ display: 'none', position: 'fixed', top: 12, left: 12, zIndex: 50, width: 38, height: 38, borderRadius: 10, background: '#111110', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', color: '#FAFAF9', fontSize: 18, alignItems: 'center', justifyContent: 'center' }}>
        <RiMenuLine />
      </button>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 45 }} className="mobile-overlay" />
            <motion.div initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{ position: 'fixed', left: 0, top: 0, height: '100%', width: 240, background: '#0D0D0C', zIndex: 50, flexDirection: 'column' }} className="mobile-sidebar">
              <SidebarContent onClose={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) {
          .desktop-sidebar { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
          .mobile-overlay,.mobile-sidebar { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-sidebar { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .mobile-overlay { display: block !important; }
          .mobile-sidebar { display: flex !important; }
        }
      `}</style>
    </>
  );
}
