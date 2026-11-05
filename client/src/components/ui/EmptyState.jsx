import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiArrowRightLine } from 'react-icons/ri';

export default function EmptyState({ emoji = '📭', title, message, ctaLabel, ctaPath, ctaAction }) {
  const navigate = useNavigate();

  const handleCta = () => {
    if (ctaAction) ctaAction();
    else if (ctaPath) navigate(ctaPath);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '64px 24px', minHeight: 280 }}>
      <div style={{ fontSize: 52, marginBottom: 16, lineHeight: 1 }}>{emoji}</div>
      <h3 style={{ fontSize: 18, fontWeight: 800, color: '#FAFAF9', marginBottom: 8, letterSpacing: '-0.5px' }}>{title}</h3>
      <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)', marginBottom: 24, maxWidth: 340, lineHeight: 1.6 }}>{message}</p>
      {(ctaLabel && (ctaPath || ctaAction)) && (
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={handleCta}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 22px', borderRadius: 12, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#F59E0B,#B45309)', color: '#09090B', fontSize: 14, fontWeight: 800, boxShadow: '0 4px 16px rgba(245,158,11,0.25)' }}>
          {ctaLabel} <RiArrowRightLine />
        </motion.button>
      )}
    </motion.div>
  );
}
