import { motion } from 'framer-motion';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#0A0A0B' }}>
      <Sidebar />
      <main className="main-content" style={{ flex: 1, minHeight: '100vh', position: 'relative' }}>
        <div style={{ position: 'fixed', top: 0, right: 0, width: '40%', height: 250, background: 'radial-gradient(ellipse at top right,rgba(245,158,11,0.04),transparent)', pointerEvents: 'none', zIndex: 0 }} />
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          style={{ position: 'relative', zIndex: 1, padding: '32px 32px', maxWidth: 1300, margin: '0 auto' }}
          className="layout-inner">
          {children}
        </motion.div>
      </main>
      <style>{`
        @media (min-width: 768px) { .main-content { margin-left: 220px; } }
        @media (max-width: 767px) { .main-content { margin-left: 0; } .layout-inner { padding: 56px 16px 24px !important; } }
      `}</style>
    </div>
  );
}
