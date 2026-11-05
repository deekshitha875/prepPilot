import { motion } from 'framer-motion';

const palette = {
  gold:    { accent: '#F59E0B', glow: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.18)' },
  green:   { accent: '#4ADE80', glow: 'rgba(74,222,128,0.08)', border: 'rgba(74,222,128,0.15)' },
  blue:    { accent: '#60A5FA', glow: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.15)' },
  red:     { accent: '#F87171', glow: 'rgba(248,113,113,0.08)',border: 'rgba(248,113,113,0.15)' },
  // legacy names mapped
  indigo:  { accent: '#F59E0B', glow: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.18)' },
  emerald: { accent: '#4ADE80', glow: 'rgba(74,222,128,0.08)', border: 'rgba(74,222,128,0.15)' },
  violet:  { accent: '#60A5FA', glow: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.15)' },
  amber:   { accent: '#F59E0B', glow: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.18)' },
};

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'gold', trend, index = 0 }) {
  const c = palette[color] || palette.gold;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      whileHover={{ y: -3, borderColor: c.border }}
      style={{
        background: '#111110',
        border: `1px solid rgba(255,255,255,0.06)`,
        borderRadius: 16, padding: '20px 22px',
        cursor: 'default', position: 'relative', overflow: 'hidden',
        transition: 'border-color 0.2s, transform 0.2s',
      }}
    >
      {/* Corner glow */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 80, height: 80, borderRadius: '50%',
        background: c.accent, opacity: 0.08, filter: 'blur(20px)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.2, color: 'rgba(250,250,249,0.35)', marginBottom: 10 }}>
            {title}
          </p>
          <motion.p
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.07 + 0.18, type: 'spring', stiffness: 180 }}
            style={{ fontSize: 30, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px', lineHeight: 1 }}
          >
            {value}
          </motion.p>
          {subtitle && (
            <p style={{ fontSize: 12, color: 'rgba(250,250,249,0.3)', marginTop: 6 }}>{subtitle}</p>
          )}
          {trend !== undefined && (
            <p style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: trend >= 0 ? '#4ADE80' : '#F87171' }}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)} vs last week
            </p>
          )}
        </div>
        <div style={{
          padding: 10, borderRadius: 12,
          background: c.glow, border: `1px solid ${c.border}`,
          marginLeft: 16,
        }}>
          <Icon style={{ fontSize: 22, color: c.accent }} />
        </div>
      </div>
    </motion.div>
  );
}
