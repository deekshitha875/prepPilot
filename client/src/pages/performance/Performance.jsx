import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { RiAlertLine, RiCheckLine, RiArrowRightLine } from 'react-icons/ri';
import Layout from '../../components/ui/Layout';
import EmptyState from '../../components/ui/EmptyState';
import { performanceAPI } from '../../services/api';

const card = { background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '22px 24px' };
const tip  = { contentStyle: { background: '#1A1A18', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#FAFAF9', fontSize: 12 } };

const getColor = (score) => score >= 75 ? '#4ADE80' : score >= 50 ? '#F59E0B' : '#F87171';

export default function Performance() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    performanceAPI.get().then(r => { setData(r.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <Layout><div style={{ padding: 64, textAlign: 'center', color: 'rgba(255,255,255,0.2)' }}>Analyzing performance...</div></Layout>;

  const topicEntries = Object.entries(data?.topicPerformance || {});

  if (topicEntries.length === 0) return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px', marginBottom: 6 }}>Performance Intelligence</h1>
        <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)' }}>Where you're strong, where you're weak, and what to fix</p>
      </div>
      <div style={{ background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '64px 24px', textAlign: 'center' }}>
          <span style={{ fontSize: 52, marginBottom: 16 }}>📊</span>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: '#FAFAF9', marginBottom: 8 }}>No performance data yet</h3>
          <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)', marginBottom: 24, maxWidth: 380, lineHeight: 1.6 }}>
            Add problems to your tracker with topics tagged (Arrays, Trees, DP etc). PrepPilot will score your performance per topic and show exactly what to improve.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <a href="/tracker" style={{ padding: '11px 20px', borderRadius: 12, background: 'linear-gradient(135deg,#F59E0B,#B45309)', color: '#09090B', fontSize: 13, fontWeight: 800, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
              Add Problems →
            </a>
            <a href="/roadmap" style={{ padding: '11px 20px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(250,250,249,0.6)', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
              View Roadmap
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
  const radarData = topicEntries.slice(0, 10).map(([t, d]) => ({ topic: t.length > 9 ? t.slice(0,9)+'..' : t, performance: d.performance }));
  const barData = topicEntries.map(([t, d]) => ({ topic: t, performance: d.performance })).sort((a,b) => b.performance - a.performance).slice(0,10);

  const breakdown = [
    { label: 'Volume',       value: data?.readinessBreakdown?.volume || 0,       max: 20, color: '#F59E0B' },
    { label: 'Difficulty',   value: data?.readinessBreakdown?.difficulty || 0,   max: 20, color: '#60A5FA' },
    { label: 'Topic Cover',  value: data?.readinessBreakdown?.coverage || 0,     max: 25, color: '#4ADE80' },
    { label: 'Consistency',  value: data?.readinessBreakdown?.consistency || 0,  max: 15, color: '#F87171' },
    { label: 'Assessments',  value: data?.readinessBreakdown?.assessments || 0,  max: 20, color: '#A78BFA' },
  ];

  const readiness = data?.readinessScore || 0;
  const readinessColor = getColor(readiness);

  return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px', marginBottom: 6 }}>Performance Intelligence</h1>
        <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)' }}>Where you're strong, where you're weak, and what to fix</p>
      </div>

      {/* Readiness breakdown */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        style={{ ...card, border: `1px solid ${readinessColor}25`, background: `${readinessColor}05`, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: 'rgba(250,250,249,0.4)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Placement Readiness</p>
            <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)' }}>Based on solving history, topic coverage & assessments</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 64, fontWeight: 900, color: readinessColor, letterSpacing: '-3px', lineHeight: 1 }}>{readiness}</p>
            <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.35)', marginTop: 4 }}>out of 100</p>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {breakdown.map((b, i) => (
            <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: 'rgba(250,250,249,0.4)', width: 100, flexShrink: 0 }}>{b.label}</span>
              <div style={{ flex: 1, height: 6, borderRadius: 6, background: 'rgba(255,255,255,0.06)' }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${(b.value / b.max) * 100}%` }} transition={{ delay: i * 0.1, duration: 0.7 }}
                  style={{ height: '100%', borderRadius: 6, background: b.color }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: b.color, width: 45, textAlign: 'right' }}>{b.value}/{b.max}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={card}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9', marginBottom: 16 }}>Topic Radar</p>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="topic" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
              <PolarRadiusAxis angle={30} domain={[0,100]} tick={false} axisLine={false} />
              <Radar dataKey="performance" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={card}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9', marginBottom: 16 }}>By Topic</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} layout="vertical" margin={{ left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.04)" />
              <XAxis type="number" domain={[0,100]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)' }} axisLine={false} />
              <YAxis type="category" dataKey="topic" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} width={88} axisLine={false} tickLine={false} />
              <Tooltip {...tip} formatter={v => [`${v}%`, 'Score']} />
              <Bar dataKey="performance" radius={[0, 6, 6, 0]}>
                {barData.map((e, i) => <Cell key={i} fill={getColor(e.performance)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Topic list + Recommendations */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ ...card, maxHeight: 400, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9', marginBottom: 16, flexShrink: 0 }}>All Topic Scores</p>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {topicEntries.map(([topic, d]) => {
              const c = getColor(d.performance);
              return (
                <div key={topic} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ fontSize: 12, color: 'rgba(250,250,249,0.55)', width: 130, flexShrink: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{topic}</span>
                  <div style={{ flex: 1, height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.06)' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${d.performance}%` }} transition={{ duration: 0.7 }}
                      style={{ height: '100%', borderRadius: 4, background: c }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: c, width: 38, textAlign: 'right' }}>{d.performance}%</span>
                </div>
              );
            })}
            {topicEntries.length === 0 && <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.2)', textAlign: 'center', paddingTop: 32 }}>Solve tagged problems to see scores</p>}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ ...card, maxHeight: 400, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9', marginBottom: 16, flexShrink: 0 }}>AI Recommendations</p>
          <div style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(data?.recommendations || []).map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.08 }}
                style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5 }}>
                  <RiArrowRightLine style={{ color: '#F59E0B', fontSize: 13, flexShrink: 0 }} />
                  <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9', flex: 1 }}>{r.topic}</p>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: r.priority === 'urgent' ? 'rgba(248,113,113,0.15)' : r.priority === 'high' ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.06)', color: r.priority === 'urgent' ? '#F87171' : r.priority === 'high' ? '#F59E0B' : 'rgba(255,255,255,0.4)' }}>{r.priority}</span>
                </div>
                <p style={{ fontSize: 12, color: 'rgba(250,250,249,0.4)', paddingLeft: 20 }}>{r.message}</p>
              </motion.div>
            ))}
            {(!data?.recommendations || data.recommendations.length === 0) && (
              <div style={{ textAlign: 'center', paddingTop: 32 }}>
                <RiCheckLine style={{ fontSize: 32, color: '#4ADE80', margin: '0 auto 8px' }} />
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>All topics look good. Keep practicing.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
