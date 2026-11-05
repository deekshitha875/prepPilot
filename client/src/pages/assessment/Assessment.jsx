import { useState } from 'react';
import { motion } from 'framer-motion';
import { RiTimeLine, RiCheckLine, RiArrowRightLine, RiArrowLeftLine } from 'react-icons/ri';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import toast from 'react-hot-toast';
import Layout from '../../components/ui/Layout';
import { assessmentsAPI } from '../../services/api';

const SUBJECTS = ['DSA','DBMS','OS','CN','OOP','Aptitude'];

const subjectStyle = {
  DSA:      { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.25)' },
  DBMS:     { color: '#60A5FA', bg: 'rgba(96,165,250,0.1)',  border: 'rgba(96,165,250,0.25)' },
  OS:       { color: '#A78BFA', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.25)' },
  CN:       { color: '#34D399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.25)' },
  OOP:      { color: '#4ADE80', bg: 'rgba(74,222,128,0.1)',  border: 'rgba(74,222,128,0.25)' },
  Aptitude: { color: '#F87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.25)' },
};

const getScoreColor = (s) => s >= 75 ? '#4ADE80' : s >= 50 ? '#F59E0B' : '#F87171';

function Timer({ seconds }) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return (
    <span style={{ fontFamily: 'monospace', fontWeight: 900, fontSize: 20, color: seconds < 300 ? '#F87171' : '#FAFAF9' }}>
      {m}:{String(s).padStart(2, '0')}
    </span>
  );
}

export default function Assessment() {
  const [phase, setPhase] = useState('config');
  const [config, setConfig] = useState({ subjects: [...SUBJECTS], questionCount: 30 });
  const [assessment, setAssessment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerRef, setTimerRef] = useState(null);
  const [results, setResults] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleSubject = (s) => setConfig(c => ({
    ...c,
    subjects: c.subjects.includes(s) ? c.subjects.filter(x => x !== s) : [...c.subjects, s],
  }));

  const startTest = async () => {
    if (config.subjects.length === 0) { toast.error('Select at least one subject'); return; }
    setLoading(true);
    try {
      const { data } = await assessmentsAPI.generate(config);
      setAssessment(data.data);
      setTimeLeft(data.data.timeLimit);
      setAnswers({});
      setCurrentQ(0);
      setStartTime(Date.now());
      setPhase('test');
      const ref = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) { clearInterval(ref); return 0; }
          return prev - 1;
        });
      }, 1000);
      setTimerRef(ref);
    } catch (err) {
      toast.error('Failed to generate assessment');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (timerRef) clearInterval(timerRef);
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    const answerArray = assessment.questions.map((_, i) => answers[i] ?? null);
    setLoading(true);
    try {
      const { data } = await assessmentsAPI.submit(assessment._id, answerArray, timeTaken);
      setResults(data.data);
      setPhase('results');
    } catch {
      toast.error('Submission failed');
    } finally {
      setLoading(false);
    }
  };

  // ── CONFIG PHASE ──
  if (phase === 'config') return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px', marginBottom: 6 }}>Mock Assessment</h1>
        <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.4)' }}>Simulate a real placement test and know exactly where you stand</p>
      </div>

      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <div style={{ background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '28px 30px' }}>
          
          <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, color: 'rgba(250,250,249,0.4)', marginBottom: 14 }}>Select Subjects</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {SUBJECTS.map(s => {
              const active = config.subjects.includes(s);
              const st = subjectStyle[s];
              return (
                <button key={s} onClick={() => toggleSubject(s)}
                  style={{
                    padding: '10px 18px', borderRadius: 12, cursor: 'pointer',
                    background: active ? st.bg : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${active ? st.border : 'rgba(255,255,255,0.09)'}`,
                    color: active ? st.color : 'rgba(250,250,249,0.45)',
                    fontSize: 13, fontWeight: 700, transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.borderColor = st.border; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'; }}>
                  {s}
                </button>
              );
            })}
          </div>

          <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, color: 'rgba(250,250,249,0.4)', marginBottom: 10 }}>
            Questions: <span style={{ color: '#F59E0B' }}>{config.questionCount}</span>
          </p>
          <input type="range" min="10" max="50" step="5"
            value={config.questionCount}
            onChange={e => setConfig({ ...config, questionCount: parseInt(e.target.value) })}
            style={{ width: '100%', accentColor: '#F59E0B', marginBottom: 6 }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(250,250,249,0.3)', marginBottom: 24 }}>
            <span>10</span><span>50</span>
          </div>

          <div style={{ padding: '16px 18px', borderRadius: 14, background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)', marginBottom: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#F59E0B', marginBottom: 4 }}>Test Summary</p>
            <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.5)' }}>
              {config.questionCount} questions · {config.subjects.join(', ')} · ~{Math.round(config.questionCount * 1.5)} minutes
            </p>
          </div>

          <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.97 }} onClick={startTest} disabled={loading}
            style={{ width: '100%', padding: '15px', borderRadius: 14, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, #F59E0B, #B45309)', color: '#09090B', fontSize: 15, fontWeight: 900, boxShadow: '0 4px 20px rgba(245,158,11,0.3)', opacity: loading ? 0.6 : 1 }}>
            {loading ? 'Generating...' : '🚀 Start Assessment'}
          </motion.button>
        </div>
      </div>
    </Layout>
  );

  // ── TEST PHASE ──
  if (phase === 'test' && assessment) {
    const q = assessment.questions[currentQ];
    const progress = ((currentQ + 1) / assessment.questions.length) * 100;
    const ss = subjectStyle[q.subject] || subjectStyle.DSA;

    return (
      <div style={{ minHeight: '100vh', background: '#09090B' }}>
        {/* Top bar */}
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, background: '#0D0D0C', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(250,250,249,0.6)' }}>Question {currentQ + 1}/{assessment.questions.length}</span>
            <span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: ss.bg, color: ss.color, border: `1px solid ${ss.border}` }}>{q.subject}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <RiTimeLine style={{ color: 'rgba(255,255,255,0.4)' }} />
              <Timer seconds={timeLeft} />
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={handleSubmit} disabled={loading}
              style={{ padding: '9px 18px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, #F59E0B, #B45309)', color: '#09090B', fontSize: 13, fontWeight: 800 }}>
              {loading ? 'Submitting...' : 'Submit Test'}
            </motion.button>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ position: 'fixed', top: 57, left: 0, right: 0, height: 3, background: 'rgba(255,255,255,0.06)', zIndex: 49 }}>
          <motion.div animate={{ width: `${progress}%` }} style={{ height: '100%', background: 'linear-gradient(90deg, #F59E0B, #B45309)' }} />
        </div>

        {/* Question */}
        <div style={{ paddingTop: 80, paddingBottom: 100, maxWidth: 720, margin: '0 auto', padding: '80px 24px 100px' }}>
          <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            style={{ background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '28px 30px', marginTop: 16 }}>
            <p style={{ fontSize: 12, color: 'rgba(250,250,249,0.4)', marginBottom: 14 }}>{q.topic} · {q.difficulty}</p>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#FAFAF9', marginBottom: 24, lineHeight: 1.6 }}>{q.question}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.options.map((opt, i) => {
                const selected = answers[currentQ] === i;
                return (
                  <motion.button key={i} whileHover={{ scale: 1.005 }} whileTap={{ scale: 0.995 }}
                    onClick={() => setAnswers(prev => ({ ...prev, [currentQ]: i }))}
                    style={{
                      padding: '15px 18px', borderRadius: 14, border: `1px solid ${selected ? 'rgba(245,158,11,0.5)' : 'rgba(255,255,255,0.08)'}`,
                      background: selected ? 'rgba(245,158,11,0.08)' : 'rgba(255,255,255,0.03)',
                      cursor: 'pointer', textAlign: 'left', fontSize: 14, fontWeight: selected ? 600 : 400,
                      color: selected ? '#F59E0B' : '#FAFAF9', transition: 'all 0.15s',
                    }}>
                    <span style={{ fontWeight: 800, marginRight: 10, color: selected ? '#F59E0B' : 'rgba(255,255,255,0.3)' }}>
                      {['A', 'B', 'C', 'D'][i]}.
                    </span>
                    {opt}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom nav */}
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#0D0D0C', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 50 }}>
          <button onClick={() => setCurrentQ(q => Math.max(0, q - 1))} disabled={currentQ === 0}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: 'rgba(250,250,249,0.5)', cursor: 'pointer', fontSize: 13, opacity: currentQ === 0 ? 0.3 : 1 }}>
            <RiArrowLeftLine /> Prev
          </button>

          {/* Question dots */}
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 500, overflow: 'hidden' }}>
            {assessment.questions.slice(0, 30).map((_, i) => (
              <button key={i} onClick={() => setCurrentQ(i)}
                style={{
                  width: 28, height: 28, borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 700,
                  background: i === currentQ ? '#F59E0B' : answers[i] !== undefined ? 'rgba(74,222,128,0.2)' : 'rgba(255,255,255,0.07)',
                  color: i === currentQ ? '#09090B' : answers[i] !== undefined ? '#4ADE80' : 'rgba(255,255,255,0.4)',
                }}>
                {i + 1}
              </button>
            ))}
          </div>

          <button onClick={() => setCurrentQ(q => Math.min(assessment.questions.length - 1, q + 1))}
            disabled={currentQ === assessment.questions.length - 1}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: 'rgba(250,250,249,0.5)', cursor: 'pointer', fontSize: 13, opacity: currentQ === assessment.questions.length - 1 ? 0.3 : 1 }}>
            Next <RiArrowRightLine />
          </button>
        </div>
      </div>
    );
  }

  // ── RESULTS PHASE ──
  if (phase === 'results' && results) {
    const tip = { contentStyle: { background: '#1A1A18', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#FAFAF9', fontSize: 12 } };
    return (
      <Layout>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: '#FAFAF9', letterSpacing: '-1px' }}>Assessment Results</h1>
        </div>

        {/* Score hero */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: '#111110', border: `1px solid ${getScoreColor(results.score)}30`, borderRadius: 20, padding: '28px 30px', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.4)', marginBottom: 8 }}>Your Score</p>
              <p style={{ fontSize: 72, fontWeight: 900, letterSpacing: '-3px', lineHeight: 1, color: getScoreColor(results.score) }}>
                {results.score}<span style={{ fontSize: 24, color: 'rgba(250,250,249,0.3)' }}>%</span>
              </p>
              <p style={{ fontSize: 14, color: 'rgba(250,250,249,0.5)', marginTop: 8 }}>
                {results.correct}/{results.total} correct · {results.attempted} attempted
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.4)', marginBottom: 8 }}>Readiness Score</p>
              <p style={{ fontSize: 52, fontWeight: 900, color: getScoreColor(results.readinessScore), letterSpacing: '-2px' }}>
                {results.readinessScore}
              </p>
              <p style={{ fontSize: 12, color: 'rgba(250,250,249,0.35)', marginTop: 4 }}>out of 100</p>
            </div>
          </div>
        </motion.div>

        {/* Subject breakdown */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '22px 24px' }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9', marginBottom: 16 }}>Subject-wise Performance</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={results.subjectWise}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="subject" tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)' }} axisLine={false} />
                <Tooltip {...tip} formatter={v => [`${v}%`, 'Accuracy']} />
                <Bar dataKey="accuracy" radius={[6, 6, 0, 0]}>
                  {results.subjectWise.map((s, i) => <Cell key={i} fill={getScoreColor(s.accuracy)} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '22px 24px' }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#FAFAF9', marginBottom: 14 }}>Breakdown</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {results.subjectWise.map(s => {
                const st = subjectStyle[s.subject];
                return (
                  <div key={s.subject} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: st?.bg || 'rgba(255,255,255,0.06)', color: st?.color || '#FAFAF9', border: `1px solid ${st?.border || 'rgba(255,255,255,0.1)'}`, width: 70, textAlign: 'center', flexShrink: 0 }}>{s.subject}</span>
                    <div style={{ flex: 1, height: 6, borderRadius: 6, background: 'rgba(255,255,255,0.07)' }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${s.accuracy}%` }} transition={{ duration: 0.7 }}
                        style={{ height: '100%', borderRadius: 6, background: getScoreColor(s.accuracy) }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: getScoreColor(s.accuracy), width: 38, textAlign: 'right' }}>{s.accuracy}%</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.97 }} onClick={() => setPhase('config')}
          style={{ width: '100%', padding: '15px', borderRadius: 14, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, #F59E0B, #B45309)', color: '#09090B', fontSize: 15, fontWeight: 900, boxShadow: '0 4px 20px rgba(245,158,11,0.25)' }}>
          Take Another Test
        </motion.button>
      </Layout>
    );
  }

  return <Layout><div style={{ padding: 48, textAlign: 'center', color: 'rgba(255,255,255,0.2)' }}>Loading...</div></Layout>;
}
