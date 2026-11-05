import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiRefreshLine, RiCheckLine, RiCloseLine, RiExternalLinkLine, RiLinkM } from 'react-icons/ri';
import { SiLeetcode, SiCodeforces, SiHackerrank, SiGeeksforgeeks } from 'react-icons/si';
import toast from 'react-hot-toast';
import Layout from '../../components/ui/Layout';
import useAuthStore from '../../store/authStore';
import { platformsAPI } from '../../services/api';

const PLATFORMS = [
  { id: 'leetcode',   name: 'LeetCode',      Icon: SiLeetcode,     color: '#F97316', bg: 'rgba(249,115,22,0.08)',  border: 'rgba(249,115,22,0.2)',  url: 'https://leetcode.com',      method: 'GraphQL API',   desc: 'Most popular DSA platform' },
  { id: 'codeforces', name: 'Codeforces',    Icon: SiCodeforces,   color: '#60A5FA', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)',  url: 'https://codeforces.com',    method: 'Official API',  desc: 'Competitive programming' },
  { id: 'hackerrank', name: 'HackerRank',    Icon: SiHackerrank,   color: '#4ADE80', bg: 'rgba(74,222,128,0.08)', border: 'rgba(74,222,128,0.2)',  url: 'https://hackerrank.com',    method: 'OAuth connect', desc: 'Skill-based challenges' },
  { id: 'gfg',        name: 'GeeksforGeeks', Icon: SiGeeksforgeeks,color: '#4ADE80', bg: 'rgba(74,222,128,0.06)', border: 'rgba(74,222,128,0.15)', url: 'https://geeksforgeeks.org', method: 'Manual entry',  desc: 'Interview prep & articles' },
];

const card = { background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18 };

function PlatformCard({ p, connected, username, onConnect, onSync, onDisconnect, syncing }) {
  const [input, setInput] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleConnect = () => {
    if (!input.trim()) { toast.error('Enter username'); return; }
    onConnect(p.id, input.trim());
    setShowInput(false); setInput('');
  };

  return (
    <motion.div layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, borderColor: p.border }}
      style={{ ...card, overflow: 'hidden', transition: 'border-color 0.2s, transform 0.2s' }}
    >
      {/* Header stripe */}
      <div style={{ padding: '22px 22px 18px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: p.bg }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <p.Icon style={{ color: p.color, fontSize: 22 }} />
            </div>
            <div>
              <p style={{ fontSize: 15, fontWeight: 800, color: '#FAFAF9' }}>{p.name}</p>
              <p style={{ fontSize: 12, color: 'rgba(250,250,249,0.4)', marginTop: 2 }}>{p.desc}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 20, background: connected ? 'rgba(74,222,128,0.12)' : 'rgba(255,255,255,0.05)', border: `1px solid ${connected ? 'rgba(74,222,128,0.25)' : 'rgba(255,255,255,0.08)'}` }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: connected ? '#4ADE80' : 'rgba(255,255,255,0.2)' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: connected ? '#4ADE80' : 'rgba(255,255,255,0.4)' }}>{connected ? 'Connected' : 'Not connected'}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '18px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, padding: '8px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.03)' }}>
          <span style={{ fontSize: 12, color: 'rgba(250,250,249,0.4)' }}>Method</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: p.color }}>{p.method}</span>
        </div>

        {connected ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <RiCheckLine style={{ color: '#4ADE80', fontSize: 15 }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#FAFAF9' }}>@{username}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => onSync(p.id)} disabled={syncing}
                style={{ flex: 1, padding: '10px', borderRadius: 10, border: 'none', cursor: 'pointer', background: p.bg, color: p.color, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <RiRefreshLine style={{ animation: syncing ? 'spin 1s linear infinite' : 'none' }} />
                {syncing ? 'Syncing...' : 'Sync Now'}
              </motion.button>
              <button onClick={() => onDisconnect(p.id)}
                style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(248,113,113,0.2)', cursor: 'pointer', background: 'transparent', color: '#F87171' }}>
                <RiCloseLine />
              </button>
            </div>
          </div>
        ) : (
          <div>
            <AnimatePresence>
              {showInput && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 0.999, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden', marginBottom: 10 }}>
                  <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleConnect()}
                    placeholder={`Your ${p.name} username`} autoFocus
                    style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, outline: 'none', color: '#FAFAF9', fontSize: 13 }}
                    onFocus={e => e.target.style.borderColor = p.color + '80'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            <div style={{ display: 'flex', gap: 8 }}>
              {showInput ? (
                <>
                  <button onClick={handleConnect} style={{ flex: 1, padding: '10px', borderRadius: 10, border: 'none', cursor: 'pointer', background: p.bg, color: p.color, fontSize: 13, fontWeight: 700 }}>Connect</button>
                  <button onClick={() => setShowInput(false)} style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', background: 'transparent', color: 'rgba(255,255,255,0.4)' }}><RiCloseLine /></button>
                </>
              ) : (
                <button onClick={() => setShowInput(true)}
                  style={{ flex: 1, padding: '10px', borderRadius: 10, border: '1px dashed rgba(255,255,255,0.12)', cursor: 'pointer', background: 'transparent', color: 'rgba(250,250,249,0.5)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = p.color + '60'; e.currentTarget.style.color = p.color; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(250,250,249,0.5)'; }}>
                  <RiLinkM /> Connect Account
                </button>
              )}
              <a href={p.url} target="_blank" rel="noreferrer"
                style={{ padding: '10px 13px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                <RiExternalLinkLine />
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Platforms() {
  const { user, updateUser } = useAuthStore();
  const [platformStats, setPlatformStats] = useState({});
  const [syncing, setSyncing] = useState('');

  useEffect(() => {
    platformsAPI.getStats().then(r => setPlatformStats(r.data.data || {})).catch(() => {});
  }, []);

  const handleConnect = async (platform, username) => {
    const id = toast.loading(`Verifying @${username}...`);
    try {
      const { data } = await platformsAPI.connect(platform, username);
      updateUser(data.user);
      toast.success(`${platform} connected!`, { id });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed', { id }); }
  };

  const handleSync = async (platform) => {
    setSyncing(platform);
    const id = toast.loading(`Syncing ${platform}...`);
    try {
      const { data } = await platformsAPI.sync(platform);
      toast.success(`${data.newCount} new problems synced!`, { id });
    } catch { toast.error('Sync failed', { id }); }
    finally { setSyncing(''); }
  };

  const connectedCount = PLATFORMS.filter(p => user?.platforms?.[p.id]?.connected).length;

  return (
    <Layout>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px', marginBottom: 6 }}>Platform Connections</h1>
        <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)' }}>Connect your coding profiles — PrepPilot does the rest</p>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 14, padding: '8px 16px', borderRadius: 24, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: i < connectedCount ? '#F59E0B' : 'rgba(255,255,255,0.1)', transition: 'background 0.3s' }} />
            ))}
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#F59E0B' }}>{connectedCount}/4 platforms connected</span>
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        {PLATFORMS.map(p => (
          <PlatformCard key={p.id} p={p}
            connected={user?.platforms?.[p.id]?.connected || false}
            username={user?.platforms?.[p.id]?.username || ''}
            onConnect={handleConnect} onSync={handleSync}
            onDisconnect={async (pl) => { await platformsAPI.disconnect(pl); toast.success('Disconnected'); }}
            syncing={syncing === p.id}
          />
        ))}
      </div>

      {/* Live stats */}
      {Object.keys(platformStats).length > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          style={{ ...card, marginTop: 20, padding: '22px 24px' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9', marginBottom: 16 }}>Live Platform Stats</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
            {Object.entries(platformStats).map(([platform, data]) => (
              <div key={platform} style={{ padding: '16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>{platform}</p>
                {platform === 'leetcode' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                    {[['Easy', data.easy, '#4ADE80'], ['Medium', data.medium, '#F59E0B'], ['Hard', data.hard, '#F87171']].map(([d, v, c]) => (
                      <div key={d} style={{ textAlign: 'center', padding: '8px', borderRadius: 8, background: 'rgba(255,255,255,0.03)' }}>
                        <p style={{ fontSize: 20, fontWeight: 900, color: c }}>{v}</p>
                        <p style={{ fontSize: 11, color: 'rgba(250,250,249,0.35)', marginTop: 2 }}>{d}</p>
                      </div>
                    ))}
                  </div>
                )}
                {platform === 'codeforces' && (
                  <div style={{ display: 'flex', gap: 20 }}>
                    <div><p style={{ fontSize: 26, fontWeight: 900, color: '#60A5FA' }}>{data.rating}</p><p style={{ fontSize: 11, color: 'rgba(250,250,249,0.35)' }}>Rating</p></div>
                    <div><p style={{ fontSize: 14, fontWeight: 700, color: '#FAFAF9', textTransform: 'capitalize', marginTop: 4 }}>{data.rank}</p><p style={{ fontSize: 11, color: 'rgba(250,250,249,0.35)' }}>Rank</p></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </Layout>
  );
}
