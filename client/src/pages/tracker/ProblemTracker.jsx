import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiAddLine, RiSearchLine, RiDeleteBin6Line, RiExternalLinkLine, RiCloseLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import Layout from '../../components/ui/Layout';
import { problemsAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';

const TOPICS = ['Arrays','Strings','Linked List','Stack','Queue','Trees','Graphs','Dynamic Programming','Recursion','Backtracking','Greedy','Binary Search','Hashing','Heap','Trie','Bit Manipulation','Two Pointers','Sliding Window','Math'];
const DIFFICULTIES = ['Easy','Medium','Hard'];
const PLATFORMS = ['leetcode','codeforces','hackerrank','gfg','manual'];

const diffStyle = {
  Easy:   { color: '#4ADE80', bg: 'rgba(74,222,128,0.1)',   border: 'rgba(74,222,128,0.2)' },
  Medium: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)',   border: 'rgba(245,158,11,0.2)' },
  Hard:   { color: '#F87171', bg: 'rgba(248,113,113,0.1)',  border: 'rgba(248,113,113,0.2)' },
  Basic:  { color: '#60A5FA', bg: 'rgba(96,165,250,0.1)',   border: 'rgba(96,165,250,0.2)' },
};

const card = { background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16 };
const inp = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 10, outline: 'none', color: '#FAFAF9', fontSize: 13, padding: '11px 14px', width: '100%', transition: 'border-color 0.2s' };

function AddModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ title: '', platform: 'manual', difficulty: 'Medium', topics: [], url: '', notes: '', timeTaken: '', hintsUsed: 0 });
  const toggle = t => setForm(f => ({ ...f, topics: f.topics.includes(t) ? f.topics.filter(x => x !== t) : [...f.topics, t] }));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
        style={{ background: '#111110', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 20, width: '100%', maxWidth: 520, maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 16, fontWeight: 800, color: '#FAFAF9' }}>Add Problem</p>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 18 }}><RiCloseLine /></button>
        </div>
        <div style={{ padding: '20px 24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 7 }}>Problem Title *</label>
            <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Two Sum" style={inp}
              onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[['Platform', 'platform', PLATFORMS], ['Difficulty', 'difficulty', DIFFICULTIES]].map(([label, key, opts]) => (
              <div key={key}>
                <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 7 }}>{label}</label>
                <select value={form[key]} onChange={e => setForm({...form, [key]: e.target.value})}
                  style={{ ...inp, appearance: 'none', cursor: 'pointer' }}>
                  {opts.map(o => <option key={o} value={o} style={{ background: '#111110' }}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 7 }}>Time (mins)</label>
              <input type="number" value={form.timeTaken} onChange={e => setForm({...form, timeTaken: e.target.value})} placeholder="30" style={inp}
                onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'} />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 7 }}>Hints Used</label>
              <input type="number" min="0" max="5" value={form.hintsUsed} onChange={e => setForm({...form, hintsUsed: parseInt(e.target.value)})} style={inp}
                onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'} />
            </div>
          </div>
          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 7 }}>URL</label>
            <input value={form.url} onChange={e => setForm({...form, url: e.target.value})} placeholder="https://..." style={inp}
              onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'} />
          </div>
          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 8 }}>Topics</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {TOPICS.map(t => (
                <button key={t} type="button" onClick={() => toggle(t)}
                  style={{ padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', border: `1px solid ${form.topics.includes(t) ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.08)'}`, background: form.topics.includes(t) ? 'rgba(245,158,11,0.12)' : 'transparent', color: form.topics.includes(t) ? '#F59E0B' : 'rgba(250,250,249,0.45)' }}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 7 }}>Notes</label>
            <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} rows={2} placeholder="Key observations..."
              style={{ ...inp, resize: 'none' }}
              onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'} />
          </div>
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => { if (!form.title) { toast.error('Add title'); return; } onAdd(form); }}
            style={{ width: '100%', padding: '13px', borderRadius: 12, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, #F59E0B, #B45309)', color: '#09090B', fontSize: 14, fontWeight: 800, boxShadow: '0 4px 16px rgba(245,158,11,0.25)' }}>
            Add Problem
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProblemTracker() {
  const { refreshUser } = useAuthStore();
  const [problems, setProblems] = useState([]);
  const [allProblems, setAllProblems] = useState([]);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState({ platform: '', difficulty: '', search: '' });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('table'); // 'table' or 'topics'

  const fetchProblems = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 15, ...Object.fromEntries(Object.entries(filters).filter(([,v]) => v)) };
      const { data } = await problemsAPI.getAll(params);
      setProblems(data.data); setTotal(data.total);
    } catch {} finally { setLoading(false); }
  };

  // Fetch ALL problems (no pagination) for topic breakdown
  const fetchAll = async () => {
    try {
      const { data } = await problemsAPI.getAll({ limit: 1000 });
      setAllProblems(data.data || []);
    } catch {}
  };

  useEffect(() => { fetchProblems(); }, [page, filters]);
  useEffect(() => { fetchAll(); }, []);

  // Build topic breakdown from all problems
  const topicBreakdown = TOPICS.map(topic => {
    const topicProblems = allProblems.filter(p => (p.topics || []).includes(topic));
    const solved = topicProblems.filter(p => p.status === 'solved' || p.status === 'mastered').length;
    return { topic, solved, total: topicProblems.length };
  }).filter(t => t.total > 0);

  const fetch = fetchProblems;

  const handleAdd = async (form) => {
    try {
      await problemsAPI.add(form);
      toast.success('Problem added!');
      setShowModal(false);
      fetchProblems();
      fetchAll();
      refreshUser(); // update streak in header
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleDelete = async (id) => {
    try { await problemsAPI.delete(id); toast.success('Deleted'); fetch(); }
    catch { toast.error('Failed'); }
  };

  const pages = Math.ceil(total / 15);

  return (
    <Layout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px' }}>Problem Tracker</h1>
          <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)', marginTop: 4 }}>{total} problems tracked</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {/* View toggle */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 3, border: '1px solid rgba(255,255,255,0.07)' }}>
            {[['table','📋 Table'],['topics','📊 Topics']].map(([v,l]) => (
              <button key={v} onClick={() => setView(v)}
                style={{ padding: '7px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700, background: view===v ? 'rgba(245,158,11,0.15)' : 'transparent', color: view===v ? '#F59E0B' : 'rgba(250,250,249,0.4)', transition: 'all 0.15s' }}>
                {l}
              </button>
            ))}
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => setShowModal(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '11px 20px', borderRadius: 12, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#F59E0B,#B45309)', color: '#09090B', fontSize: 14, fontWeight: 800, boxShadow: '0 4px 16px rgba(245,158,11,0.25)' }}>
            <RiAddLine style={{ fontSize: 17 }} /> Add Problem
          </motion.button>
        </div>
      </div>

      {/* ── TOPIC PROGRESS VIEW ── */}
      {view === 'topics' && (
        <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}>
          {topicBreakdown.length === 0 ? (
            <div style={{ ...card, padding: 48, textAlign: 'center' }}>
              <p style={{ fontSize: 32, marginBottom: 12 }}>📚</p>
              <p style={{ fontSize: 15, color: '#FAFAF9', fontWeight: 700, marginBottom: 8 }}>No topics tracked yet</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>Add problems with topics to see your progress here.</p>
              <button onClick={() => setShowModal(true)} style={{ padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#F59E0B,#B45309)', color: '#09090B', fontSize: 13, fontWeight: 800 }}>Add Your First Problem</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
              {topicBreakdown.map((t, i) => {
                const pct = t.total > 0 ? Math.round((t.solved / t.total) * 100) : 0;
                const color = pct >= 70 ? '#4ADE80' : pct >= 40 ? '#F59E0B' : '#F87171';
                return (
                  <motion.div key={t.topic} initial={{ opacity:0, scale:0.96 }} animate={{ opacity:1, scale:1 }} transition={{ delay: i*0.04 }}
                    style={{ ...card, cursor: 'pointer' }}
                    onClick={() => { setView('table'); setFilters(f => ({...f, search: t.topic})); }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = color+'40'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9' }}>{t.topic}</p>
                      <span style={{ fontSize: 18, fontWeight: 900, color, letterSpacing: '-0.5px' }}>{pct}%</span>
                    </div>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>{t.solved} / {t.total} solved</p>
                    <div style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.07)' }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.2 + i*0.04, duration: 0.6 }}
                        style={{ height: '100%', borderRadius: 4, background: color }} />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      )}

      {/* ── TABLE VIEW ── */}
      {view === 'table' && (<>

      {/* Filters */}
      <div style={{ ...card, padding: '14px 18px', marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 180 }}>
          <RiSearchLine style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />
          <input value={filters.search} onChange={e => { setFilters({...filters, search: e.target.value}); setPage(1); }}
            placeholder="Search problems..." style={{ background: 'none', border: 'none', outline: 'none', color: '#FAFAF9', fontSize: 14, width: '100%' }} />
        </div>
        {[['platform', PLATFORMS, 'All Platforms'], ['difficulty', DIFFICULTIES, 'All Difficulty']].map(([key, opts, def]) => (
          <select key={key} value={filters[key]} onChange={e => { setFilters({...filters, [key]: e.target.value}); setPage(1); }}
            style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: 'rgba(250,250,249,0.7)', fontSize: 13, outline: 'none', cursor: 'pointer' }}>
            <option value="" style={{ background: '#111110' }}>{def}</option>
            {opts.map(o => <option key={o} value={o} style={{ background: '#111110' }}>{o}</option>)}
          </select>
        ))}
      </div>

      {/* Table */}
      <div style={{ ...card, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: 48, textAlign: 'center', color: 'rgba(255,255,255,0.2)' }}>Loading...</div>
        ) : problems.length === 0 ? (
          <div style={{ padding: '56px 24px', textAlign: 'center' }}>
            <p style={{ fontSize: 36, marginBottom: 12 }}>📚</p>
            <p style={{ fontSize: 15, fontWeight: 700, color: '#FAFAF9', marginBottom: 8 }}>No problems found</p>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, marginBottom: 20 }}>
              {filters.search || filters.platform || filters.difficulty ? 'Try clearing your filters.' : 'Add your first problem to start tracking progress.'}
            </p>
            {!filters.search && !filters.platform && !filters.difficulty && (
              <button onClick={() => setShowModal(true)} style={{ padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#F59E0B,#B45309)', color: '#09090B', fontSize: 13, fontWeight: 800 }}>
                Add First Problem
              </button>
            )}
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {['Title', 'Platform', 'Difficulty', 'Topics', 'Time', 'Date', ''].map(h => (
                  <th key={h} style={{ padding: '12px 18px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'rgba(250,250,249,0.3)', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {problems.map((p, i) => {
                  const ds = diffStyle[p.difficulty] || diffStyle.Medium;
                  return (
                    <motion.tr key={p._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '13px 18px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: '#FAFAF9' }}>{p.title}</span>
                          {p.url && <a href={p.url} target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.2)', fontSize: 13 }}><RiExternalLinkLine /></a>}
                        </div>
                      </td>
                      <td style={{ padding: '13px 18px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, textTransform: 'capitalize', background: 'rgba(255,255,255,0.05)', color: 'rgba(250,250,249,0.6)' }}>{p.platform}</span>
                      </td>
                      <td style={{ padding: '13px 18px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: ds.bg, color: ds.color, border: `1px solid ${ds.border}` }}>{p.difficulty}</span>
                      </td>
                      <td style={{ padding: '13px 18px' }}>
                        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                          {(p.topics || []).slice(0, 2).map(t => (
                            <span key={t} style={{ padding: '3px 8px', borderRadius: 6, fontSize: 11, background: 'rgba(245,158,11,0.08)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.15)' }}>{t}</span>
                          ))}
                          {(p.topics || []).length > 2 && <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>+{p.topics.length - 2}</span>}
                        </div>
                      </td>
                      <td style={{ padding: '13px 18px', fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>{p.timeTaken ? `${p.timeTaken}m` : '—'}</td>
                      <td style={{ padding: '13px 18px', fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>{new Date(p.solvedAt).toLocaleDateString()}</td>
                      <td style={{ padding: '13px 18px' }}>
                        <button onClick={() => handleDelete(p._id)}
                          style={{ padding: 6, borderRadius: 8, border: 'none', cursor: 'pointer', background: 'transparent', color: 'rgba(248,113,113,0.3)', opacity: 0, transition: 'opacity 0.2s' }}
                          onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.color = '#F87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; }}
                          onMouseLeave={e => { e.currentTarget.style.opacity = 0; }}>
                          <RiDeleteBin6Line />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 16 }}>
          <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
            style={{ padding: '7px 16px', borderRadius: 9, border: '1px solid rgba(255,255,255,0.08)', background: 'transparent', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: 13 }}>← Prev</button>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>Page {page} of {pages}</span>
          <button onClick={() => setPage(p => p+1)} disabled={page >= pages}
            style={{ padding: '7px 16px', borderRadius: 9, border: '1px solid rgba(255,255,255,0.08)', background: 'transparent', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: 13 }}>Next →</button>
        </div>
      )}

      <AnimatePresence>
        {showModal && <AddModal onClose={() => setShowModal(false)} onAdd={handleAdd} />}
      </AnimatePresence>
      </>)}
    </Layout>
  );
}
