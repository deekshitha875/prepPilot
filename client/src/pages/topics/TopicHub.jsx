import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiArrowLeftLine, RiYoutubeLine, RiArticleLine, RiCodeSSlashLine, RiArrowRightLine, RiCheckboxCircleLine } from 'react-icons/ri';
import Layout from '../../components/ui/Layout';
import { TOPIC_CATEGORIES, NOTES } from '../../data/topicNotes';

const resourceStyle = {
  youtube:  { color: '#F87171', bg: 'rgba(248,113,113,0.1)',  border: 'rgba(248,113,113,0.2)',  icon: RiYoutubeLine,     label: 'YouTube' },
  notes:    { color: '#60A5FA', bg: 'rgba(96,165,250,0.1)',   border: 'rgba(96,165,250,0.2)',   icon: RiArticleLine,     label: 'Notes' },
  practice: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)',   border: 'rgba(245,158,11,0.2)',   icon: RiCodeSSlashLine,  label: 'Practice' },
};

// ── TOPIC LIST ──
function TopicList({ onSelect }) {
  const [activeCategory, setActiveCategory] = useState('dsa');
  const category = TOPIC_CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px', marginBottom: 6 }}>
          Topic Study Hub
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)' }}>
          Click any topic → get in-depth notes, subtopics, YouTube links and practice problems
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {TOPIC_CATEGORIES.map(cat => (
          <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
            style={{
              padding: '10px 20px', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: activeCategory === cat.id ? `${cat.color}15` : 'rgba(255,255,255,0.04)',
              color: activeCategory === cat.id ? cat.color : 'rgba(250,250,249,0.5)',
              fontSize: 13, fontWeight: 700,
              outline: `1px solid ${activeCategory === cat.id ? cat.color + '35' : 'rgba(255,255,255,0.07)'}`,
              transition: 'all 0.15s',
            }}>
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 10 }}>
        {category?.topics.map((topic, i) => {
          const note = NOTES[topic];
          const hasNotes = !!(note?.subtopics?.length);
          return (
            <motion.button key={topic}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -3 }}
              onClick={() => onSelect(topic)}
              style={{
                padding: '18px 16px', borderRadius: 14,
                border: `1px solid rgba(255,255,255,0.08)`,
                background: '#111110', cursor: 'pointer', textAlign: 'left',
                transition: 'border-color 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = (note?.color || category.color) + '40'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: note?.color || category.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9' }}>{topic}</span>
              </div>
              {note?.tagline && (
                <p style={{ fontSize: 11, color: 'rgba(250,250,249,0.38)', lineHeight: 1.45 }}>{note.tagline}</p>
              )}
              <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                {hasNotes
                  ? <span style={{ fontSize: 11, color: note?.color || category.color, fontWeight: 600 }}>📖 {note.subtopics.length} topics →</span>
                  : <span style={{ fontSize: 11, color: 'rgba(250,250,249,0.25)' }}>Coming soon</span>
                }
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ── TOPIC DETAIL ──
function TopicDetail({ topic, onBack }) {
  const note = NOTES[topic];
  const [openSubtopic, setOpenSubtopic] = useState(0);

  if (!note?.subtopics) return (
    <div>
      <BackBtn onBack={onBack} />
      <p style={{ color: 'rgba(255,255,255,0.3)', marginTop: 20 }}>Notes coming soon for {topic}</p>
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <BackBtn onBack={onBack} />

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: note.color }} />
          <h1 style={{ fontSize: 30, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px' }}>{topic}</h1>
        </div>
        <p style={{ fontSize: 15, color: 'rgba(250,250,249,0.5)', fontStyle: 'italic' }}>{note.tagline}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16, alignItems: 'start' }}>

        {/* Left: Subtopic menu */}
        <div style={{ position: 'sticky', top: 20 }}>
          <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, color: 'rgba(250,250,249,0.3)', marginBottom: 10 }}>Subtopics</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {note.subtopics.map((sub, i) => (
              <button key={i} onClick={() => setOpenSubtopic(i)}
                style={{
                  padding: '10px 14px', borderRadius: 12, border: 'none', cursor: 'pointer', textAlign: 'left',
                  background: openSubtopic === i ? `${note.color}12` : 'transparent',
                  outline: `1px solid ${openSubtopic === i ? note.color + '30' : 'transparent'}`,
                  color: openSubtopic === i ? note.color : 'rgba(250,250,249,0.5)',
                  fontSize: 12, fontWeight: openSubtopic === i ? 700 : 500,
                  transition: 'all 0.15s',
                }}>
                {sub.name}
              </button>
            ))}
          </div>

          {/* Resources */}
          {note.resources?.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, color: 'rgba(250,250,249,0.3)', marginBottom: 10 }}>Resources</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {note.resources.map((r, i) => {
                  const rs = resourceStyle[r.type] || resourceStyle.notes;
                  const Icon = rs.icon;
                  return (
                    <a key={i} href={r.url} target="_blank" rel="noreferrer"
                      style={{
                        display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px',
                        borderRadius: 10, background: rs.bg, border: `1px solid ${rs.border}`,
                        textDecoration: 'none', transition: 'opacity 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                      onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                      <Icon style={{ color: rs.color, fontSize: 15, flexShrink: 0 }} />
                      <span style={{ fontSize: 11, fontWeight: 600, color: rs.color, lineHeight: 1.3 }}>{r.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Notes content */}
        <div>
          <AnimatePresence mode="wait">
            {note.subtopics[openSubtopic] && (
              <motion.div key={openSubtopic}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}>

                {/* Subtopic header */}
                <div style={{ background: `${note.color}08`, border: `1px solid ${note.color}20`, borderRadius: 16, padding: '20px 24px', marginBottom: 14 }}>
                  <h2 style={{ fontSize: 18, fontWeight: 800, color: '#FAFAF9', marginBottom: 12 }}>
                    {note.subtopics[openSubtopic].name}
                  </h2>
                  <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.65)', lineHeight: 1.7 }}>
                    {note.subtopics[openSubtopic].theory}
                  </p>
                </div>

                {/* Key points */}
                <div style={{ background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '20px 24px', marginBottom: 14 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.2, color: 'rgba(250,250,249,0.4)', marginBottom: 14 }}>
                    📌 Key Points
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {note.subtopics[openSubtopic].points?.map((point, i) => (
                      <motion.div key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <RiCheckboxCircleLine style={{ color: note.color, flexShrink: 0, marginTop: 1, fontSize: 16 }} />
                        <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.75)', lineHeight: 1.6, fontFamily: point.startsWith('Step') ? 'monospace' : 'inherit' }}>
                          {point}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Navigation arrows */}
                <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between' }}>
                  <button
                    onClick={() => setOpenSubtopic(p => Math.max(0, p - 1))}
                    disabled={openSubtopic === 0}
                    style={{ flex: 1, padding: '11px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', background: 'transparent', color: 'rgba(250,250,249,0.5)', cursor: 'pointer', fontSize: 13, fontWeight: 600, opacity: openSubtopic === 0 ? 0.3 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <RiArrowLeftLine /> Previous
                  </button>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    {note.subtopics.map((_, i) => (
                      <div key={i} style={{ width: i === openSubtopic ? 20 : 6, height: 6, borderRadius: 3, background: i === openSubtopic ? note.color : 'rgba(255,255,255,0.15)', transition: 'all 0.2s', cursor: 'pointer' }} onClick={() => setOpenSubtopic(i)} />
                    ))}
                  </div>
                  <button
                    onClick={() => setOpenSubtopic(p => Math.min(note.subtopics.length - 1, p + 1))}
                    disabled={openSubtopic === note.subtopics.length - 1}
                    style={{ flex: 1, padding: '11px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', background: openSubtopic === note.subtopics.length - 1 ? 'transparent' : `${note.color}15`, color: openSubtopic === note.subtopics.length - 1 ? 'rgba(250,250,249,0.3)' : note.color, cursor: 'pointer', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    Next <RiArrowRightLine />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function BackBtn({ onBack }) {
  return (
    <button onClick={onBack}
      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(250,250,249,0.45)', fontSize: 13, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 6, padding: 0 }}
      onMouseEnter={e => e.currentTarget.style.color = '#FAFAF9'}
      onMouseLeave={e => e.currentTarget.style.color = 'rgba(250,250,249,0.45)'}>
      <RiArrowLeftLine /> All Topics
    </button>
  );
}

export default function TopicHub() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  return (
    <Layout>
      <AnimatePresence mode="wait">
        {selectedTopic ? (
          <motion.div key="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <TopicDetail topic={selectedTopic} onBack={() => setSelectedTopic(null)} />
          </motion.div>
        ) : (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <TopicList onSelect={setSelectedTopic} />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
