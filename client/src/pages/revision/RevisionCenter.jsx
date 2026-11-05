import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiTimeLine, RiBookOpenLine, RiCheckLine, RiCloseLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import Layout from '../../components/ui/Layout';
import { problemsAPI } from '../../services/api';

const diffStyle = {
  Easy:   { color:'#4ADE80', bg:'rgba(74,222,128,0.08)',  border:'rgba(74,222,128,0.15)' },
  Medium: { color:'#F59E0B', bg:'rgba(245,158,11,0.08)',  border:'rgba(245,158,11,0.15)' },
  Hard:   { color:'#F87171', bg:'rgba(248,113,113,0.08)', border:'rgba(248,113,113,0.15)' },
};

const RECALL = [
  { id:'easy',      label:'Easy',                 desc:'Solved instantly, remember clearly', color:'#4ADE80', nextDays:14 },
  { id:'moderate',  label:'Moderate',             desc:'Solved with minor thinking', color:'#F59E0B', nextDays:7 },
  { id:'difficult', label:'Difficult',            desc:'Needed hints or struggled', color:'#F87171', nextDays:3 },
  { id:'forgot',    label:'Couldn\'t Recall',     desc:'Had to look at solution', color:'#A78BFA', nextDays:1 },
];

function RecallModal({ problem, onClose, onRate }) {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      onClick={e=>e.target===e.currentTarget&&onClose()}
      style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.7)', backdropFilter:'blur(4px)', zIndex:50, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
      <motion.div initial={{ scale:0.92 }} animate={{ scale:1 }} exit={{ scale:0.92 }}
        style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.09)', borderRadius:20, padding:'28px 28px 24px', width:'100%', maxWidth:460 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
          <h3 style={{ fontSize:17, fontWeight:800, color:'#FAFAF9' }}>How well did you recall this?</h3>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'rgba(255,255,255,0.4)', cursor:'pointer', fontSize:18 }}><RiCloseLine /></button>
        </div>
        <p style={{ fontSize:13, color:'rgba(250,250,249,0.5)', marginBottom:20 }}>{problem.title}</p>
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          {RECALL.map(r => (
            <button key={r.id} onClick={()=>onRate(r)}
              style={{ padding:'14px 16px', borderRadius:14, border:`1px solid ${r.color}25`, background:`${r.color}08`, cursor:'pointer', textAlign:'left', display:'flex', alignItems:'center', gap:12, transition:'all 0.15s' }}
              onMouseEnter={e=>{e.currentTarget.style.background=`${r.color}14`; e.currentTarget.style.borderColor=`${r.color}40`;}}
              onMouseLeave={e=>{e.currentTarget.style.background=`${r.color}08`; e.currentTarget.style.borderColor=`${r.color}25`;}}>
              <div style={{ width:10, height:10, borderRadius:'50%', background:r.color, flexShrink:0 }} />
              <div style={{ flex:1 }}>
                <p style={{ fontSize:13, fontWeight:700, color:r.color, marginBottom:2 }}>{r.label}</p>
                <p style={{ fontSize:12, color:'rgba(250,250,249,0.45)' }}>{r.desc}</p>
              </div>
              <span style={{ fontSize:11, color:'rgba(255,255,255,0.3)', flexShrink:0 }}>Next: {r.nextDays}d</span>
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function RevisionCard({ problem, onRevise }) {
  const ds = diffStyle[problem.difficulty] || diffStyle.Medium;
  const daysOverdue = Math.max(0, Math.ceil((new Date() - new Date(problem.nextRevisionDate)) / 86400000));
  return (
    <motion.div layout initial={{ opacity:0, scale:0.96 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, x:80 }}
      whileHover={{ y:-2 }}
      style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'18px 20px', transition:'border-color 0.2s' }}
      onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(245,158,11,0.25)'} onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'}>
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:10 }}>
        <div style={{ flex:1 }}>
          <p style={{ fontSize:14, fontWeight:700, color:'#FAFAF9', marginBottom:7 }}>{problem.title}</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
            <span style={{ padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700, background:ds.bg, color:ds.color, border:`1px solid ${ds.border}` }}>{problem.difficulty}</span>
            <span style={{ padding:'3px 10px', borderRadius:20, fontSize:11, background:'rgba(255,255,255,0.05)', color:'rgba(250,250,249,0.5)', textTransform:'capitalize' }}>{problem.platform}</span>
            {(problem.topics||[]).slice(0,2).map(t=><span key={t} style={{ padding:'3px 7px', borderRadius:6, fontSize:11, background:'rgba(245,158,11,0.08)', color:'#F59E0B' }}>{t}</span>)}
          </div>
        </div>
        <span style={{ fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:20, flexShrink:0, marginLeft:8, background: daysOverdue>0?'rgba(248,113,113,0.12)':'rgba(245,158,11,0.12)', color: daysOverdue>0?'#F87171':'#F59E0B' }}>
          {daysOverdue>0?`${daysOverdue}d overdue`:'Due today'}
        </span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:12 }}>
        <span style={{ fontSize:12, color:'rgba(255,255,255,0.3)', display:'flex', alignItems:'center', gap:4 }}><RiTimeLine />Solved {new Date(problem.solvedAt).toLocaleDateString()}</span>
        <span style={{ fontSize:12, color:'rgba(255,255,255,0.3)' }}>Revised {problem.revisionCount}×</span>
      </div>
      <button onClick={()=>onRevise(problem)}
        style={{ width:'100%', padding:'10px', borderRadius:12, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#F59E0B,#B45309)', color:'#09090B', fontSize:13, fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
        <RiCheckLine /> Mark as Revised
      </button>
    </motion.div>
  );
}

export default function RevisionCenter() {
  const [revisions, setRevisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ratingProblem, setRatingProblem] = useState(null);

  useEffect(() => {
    problemsAPI.getRevisions().then(r=>{ setRevisions(r.data.data); setLoading(false); }).catch(()=>setLoading(false));
  }, []);

  const handleRevise = (problem) => setRatingProblem(problem);

  const handleRate = async (recall) => {
    try {
      const { data } = await problemsAPI.markRevised(ratingProblem._id);
      toast.success(`✅ Next review in ${recall.nextDays} day${recall.nextDays>1?'s':''}!`);
      setRevisions(p=>p.filter(x=>x._id!==ratingProblem._id));
      setRatingProblem(null);
    } catch { toast.error('Failed'); }
  };

  const total = revisions.length;

  return (
    <Layout>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:26, fontWeight:900, color:'#FAFAF9', letterSpacing:'-1px', marginBottom:6 }}>Revision Center</h1>
        <p style={{ fontSize:14, color:'rgba(250,250,249,0.4)' }}>SM-2 spaced repetition — problems appear right when you're about to forget</p>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:20 }}>
        {[
          { label:'Due Today', value:total, color:'#F59E0B' },
          { label:'Streak', value:`${0}🔥`, color:'#F59E0B' },
          { label:'Total Revised', value:0, color:'#4ADE80' },
        ].map((s,i)=>(
          <motion.div key={s.label} initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.08 }}
            style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'18px 20px', textAlign:'center' }}>
            <p style={{ fontSize:30, fontWeight:900, color:s.color, letterSpacing:'-1px' }}>{s.value}</p>
            <p style={{ fontSize:12, color:'rgba(250,250,249,0.4)', marginTop:4 }}>{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* SM-2 info */}
      <div style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'14px 18px', borderRadius:14, background:'rgba(245,158,11,0.05)', border:'1px solid rgba(245,158,11,0.12)', marginBottom:20 }}>
        <RiBookOpenLine style={{ color:'#F59E0B', fontSize:18, flexShrink:0, marginTop:1 }} />
        <div>
          <p style={{ fontSize:13, fontWeight:700, color:'#F59E0B', marginBottom:3 }}>SM-2 Spaced Repetition</p>
          <p style={{ fontSize:12, color:'rgba(250,250,249,0.45)' }}>Rate your recall after each revision — Easy problems are spaced 14 days, Difficult ones come back in 1 day. Keeps knowledge fresh with minimum effort.</p>
        </div>
      </div>

      {loading ? (
        <p style={{ color:'rgba(255,255,255,0.2)', textAlign:'center', padding:48 }}>Loading revisions...</p>
      ) : revisions.length === 0 ? (
        <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}
          style={{ textAlign:'center', padding:'64px 20px' }}>
          <p style={{ fontSize:48, marginBottom:16 }}>🎉</p>
          <p style={{ fontSize:20, fontWeight:800, color:'#FAFAF9', marginBottom:8 }}>All caught up!</p>
          <p style={{ fontSize:14, color:'rgba(255,255,255,0.3)' }}>No revisions due. Come back tomorrow.</p>
        </motion.div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:12 }}>
          <AnimatePresence>
            {revisions.map(p => <RevisionCard key={p._id} problem={p} onRevise={handleRevise} />)}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {ratingProblem && <RecallModal problem={ratingProblem} onClose={()=>setRatingProblem(null)} onRate={handleRate} />}
      </AnimatePresence>
    </Layout>
  );
}
