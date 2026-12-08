import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { RiCheckLine, RiTimeLine, RiArrowRightLine, RiYoutubeLine, RiArticleLine, RiExternalLinkLine, RiArrowLeftLine, RiLoader4Line } from 'react-icons/ri';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import Layout from '../../components/ui/Layout';
import { careerAPI, roadmapProgressAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';
import { ROLE_ROADMAPS } from '../../data/roleRoadmaps';
import toast from 'react-hot-toast';

const diffColor = { easy:'#4ADE80', medium:'#F59E0B', hard:'#F87171' };
const diffBg = { easy:'rgba(74,222,128,0.08)', medium:'rgba(245,158,11,0.08)', hard:'rgba(248,113,113,0.08)' };

const resIcon = { youtube: RiYoutubeLine, notes: RiArticleLine, practice: RiExternalLinkLine };
const resColor = { youtube:'#F87171', notes:'#60A5FA', practice:'#F59E0B' };

function TopicDetail({ topic, role, onBack, progress, onToggleProblem, toggling, targetUrl }) {
  // progress keys are now just the URL
  const isSolved = (url) => !!(progress[url]?.solved);
  const totalProblems = topic.problems?.length || 0;
  const doneProblems = topic.problems?.filter(p => isSolved(p.url)).length || 0;

  return (
    <motion.div initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}>
      <button onClick={onBack} style={{ background:'none', border:'none', cursor:'pointer', color:'rgba(250,250,249,0.45)', fontSize:13, marginBottom:20, display:'flex', alignItems:'center', gap:6, padding:0 }}
        onMouseEnter={e=>e.currentTarget.style.color='#FAFAF9'} onMouseLeave={e=>e.currentTarget.style.color='rgba(250,250,249,0.45)'}>
        <RiArrowLeftLine /> Back to Roadmap
      </button>

      {/* Topic header */}
      <div style={{ background:'#111110', border:`1px solid ${diffColor[topic.difficulty]}25`, borderRadius:18, padding:'22px 26px', marginBottom:14 }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
              <span style={{ fontSize:24 }}>{topic.icon}</span>
              <h2 style={{ fontSize:22, fontWeight:900, color:'#FAFAF9', letterSpacing:'-0.5px' }}>{topic.label}</h2>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
              <span style={{ fontSize:12, fontWeight:700, padding:'3px 10px', borderRadius:20, background:diffBg[topic.difficulty], color:diffColor[topic.difficulty] }}>
                {topic.difficulty}
              </span>
              <span style={{ fontSize:12, color:'rgba(250,250,249,0.4)', display:'flex', alignItems:'center', gap:4 }}>
                <RiTimeLine /> ~{topic.estimatedHours}h
              </span>
            </div>
          </div>
          {totalProblems > 0 && (
            <div style={{ textAlign:'right' }}>
              <p style={{ fontSize:28, fontWeight:900, color: doneProblems===totalProblems ? '#4ADE80' : '#F59E0B', letterSpacing:'-1px' }}>{doneProblems}/{totalProblems}</p>
              <p style={{ fontSize:11, color:'rgba(250,250,249,0.35)' }}>problems done</p>
            </div>
          )}
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:14 }}>
        {/* Subtopics */}
        <div style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'20px 22px' }}>
          <p style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:1.2, color:'rgba(250,250,249,0.4)', marginBottom:14 }}>📌 What to Study</p>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {topic.subtopics?.map((s,i) => (
              <motion.div key={i} initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.05 }}
                style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 12px', borderRadius:10, background:'rgba(255,255,255,0.03)' }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:diffColor[topic.difficulty], flexShrink:0 }} />
                <p style={{ fontSize:13, color:'rgba(250,250,249,0.7)' }}>{s}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'20px 22px' }}>
          <p style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:1.2, color:'rgba(250,250,249,0.4)', marginBottom:14 }}>📚 Best Resources</p>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {topic.resources?.map((r,i) => {
              const Icon = resIcon[r.type] || RiExternalLinkLine;
              const color = resColor[r.type] || '#60A5FA';
              return (
                <a key={i} href={r.url} target="_blank" rel="noreferrer"
                  style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:10, background:`${color}10`, border:`1px solid ${color}20`, textDecoration:'none', transition:'opacity 0.15s' }}
                  onMouseEnter={e=>e.currentTarget.style.opacity='0.75'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
                  <Icon style={{ color, fontSize:16, flexShrink:0 }} />
                  <span style={{ fontSize:12, fontWeight:600, color, lineHeight:1.4 }}>{r.label}</span>
                  <RiExternalLinkLine style={{ color:'rgba(255,255,255,0.2)', marginLeft:'auto', fontSize:12 }} />
                </a>
              );
            })}
            {(!topic.resources || topic.resources.length===0) && (
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.25)', textAlign:'center', paddingTop:16 }}>Resources coming soon</p>
            )}
          </div>
        </div>
      </div>

      {/* Problems */}
      {topic.problems?.length > 0 && (
        <div style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'20px 22px' }}>
          <p style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:1.2, color:'rgba(250,250,249,0.4)', marginBottom:14 }}>🎯 Practice Problems — Click to Open</p>
          <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
            {topic.problems.map((p,i) => {
              const done = isSolved(p.url);
              const isToggling = toggling === p.url;
              const dc = p.difficulty==='Easy'?'#4ADE80':p.difficulty==='Hard'?'#F87171':'#F59E0B';
              return (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'11px 14px', borderRadius:12,
                  background: p.url===targetUrl ? 'rgba(245,158,11,0.08)' : done?'rgba(74,222,128,0.04)':'rgba(255,255,255,0.03)',
                  border:`1px solid ${p.url===targetUrl ? 'rgba(245,158,11,0.4)' : done?'rgba(74,222,128,0.15)':'rgba(255,255,255,0.05)'}`,
                  transition:'all 0.15s' }}>
                  <button onClick={() => onToggleProblem(role, p)}
                    disabled={isToggling}
                    style={{ width:22, height:22, borderRadius:7, border:`2px solid ${done?'#4ADE80':isToggling?'rgba(245,158,11,0.4)':'rgba(255,255,255,0.2)'}`, background: done?'#4ADE80':isToggling?'rgba(245,158,11,0.2)':'transparent', cursor: isToggling?'wait':'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all 0.15s' }}>
                    {done && <RiCheckLine style={{ color:'#09090B', fontSize:13 }} />}
                  </button>
                  <a href={p.url} target="_blank" rel="noreferrer"
                    style={{ flex:1, fontSize:13, fontWeight: done?400:600, color: done?'rgba(250,250,249,0.38)':'#FAFAF9', textDecoration: done?'line-through':'none', display:'flex', alignItems:'center', gap:6 }}
                    onMouseEnter={e=>{ if(!done) e.currentTarget.style.color='#F59E0B'; }} onMouseLeave={e=>{ if(!done) e.currentTarget.style.color='#FAFAF9'; }}>
                    {p.platform==='gfg' ? <SiGeeksforgeeks style={{ color:'#4ADE80', fontSize:13, flexShrink:0 }} /> : <SiLeetcode style={{ color:'#F97316', fontSize:13, flexShrink:0 }} />}
                    {p.title}
                    <RiExternalLinkLine style={{ fontSize:11, opacity:0.4 }} />
                  </a>
                  {p.mustDo && <span style={{ fontSize:10, fontWeight:700, padding:'2px 7px', borderRadius:20, background:'rgba(245,158,11,0.1)', color:'#F59E0B', border:'1px solid rgba(245,158,11,0.2)', flexShrink:0 }}>🔥 Must</span>}
                  <span style={{ fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:20, background:`${dc}10`, color:dc, border:`1px solid ${dc}20`, flexShrink:0 }}>{p.difficulty}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function Roadmap() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const targetUrl = searchParams.get('url');
  const { refreshUser } = useAuthStore();
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState({});
  const [progLoading, setProgLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [expandedPhase, setExpandedPhase] = useState('phase1');
  const [toggling, setToggling] = useState('');

  const fetchProgress = async (role) => {
    setProgLoading(true);
    try {
      const { data } = await roadmapProgressAPI.get(role);
      setProgress(data.data || {});
    } catch {}
    finally { setProgLoading(false); }
  };

  useEffect(() => {
    careerAPI.get().then(r => {
      const c = r.data.data;
      setCareer(c);
      const role = c?.primaryRole || c?.roles?.[0];
      if (role) { setSelectedRole(role); fetchProgress(role); }
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  // Auto-open topic containing targetUrl (from POTD "Mark Done" button)
  useEffect(() => {
    if (!targetUrl || !selectedRole) return;
    const roadmap = ROLE_ROADMAPS[selectedRole];
    if (!roadmap) return;
    for (const phase of roadmap.phases) {
      for (const topic of phase.topics) {
        const found = (topic.problems || []).find(p => p.url === targetUrl);
        if (found) {
          setExpandedPhase(phase.id);
          setSelectedTopic(topic);
          return;
        }
      }
    }
  }, [targetUrl, selectedRole]);

  const switchRole = (role) => {
    setSelectedRole(role);
    setSelectedTopic(null);
    setExpandedPhase('phase1');
    fetchProgress(role);
  };

  const toggleProblem = async (role, problemData, topicLabel) => {
    if (toggling === problemData.url) return;
    setToggling(problemData.url);
    try {
      const { data } = await roadmapProgressAPI.toggle(role, {
        url: problemData.url,
        title: problemData.title,
        platform: problemData.platform,
        difficulty: problemData.difficulty,
        topics: topicLabel ? [topicLabel] : [],
      });
      setProgress(prev => ({
        ...prev,
        [problemData.url]: { solved: data.data.solved, solvedAt: new Date() },
      }));
      if (data.data.solved) {
        toast.success(`✅ "${problemData.title}" marked solved & added to Tracker!`);
        refreshUser(); // refresh streak in sidebar/dashboard
      }
    } catch {
      toast.error('Failed to update. Try again.');
    } finally {
      setToggling('');
    }
  };

  if (loading) return <Layout><div style={{ padding:64, textAlign:'center', color:'rgba(255,255,255,0.2)' }}>Loading your roadmap...</div></Layout>;

  if (!career?.completedSetup) return (
    <Layout>
      <div style={{ textAlign:'center', padding:'64px 20px' }}>
        <p style={{ fontSize:48, marginBottom:16 }}>🎯</p>
        <h2 style={{ fontSize:22, fontWeight:800, color:'#FAFAF9', marginBottom:8 }}>Set your career goal first</h2>
        <p style={{ fontSize:14, color:'rgba(255,255,255,0.4)', marginBottom:24 }}>Your roadmap is personalized based on your target role.</p>
        <button onClick={()=>navigate('/career-setup')} style={{ padding:'13px 28px', borderRadius:12, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#F59E0B,#B45309)', color:'#09090B', fontSize:14, fontWeight:800 }}>
          Set Career Goals →
        </button>
      </div>
    </Layout>
  );

  const roleKey = selectedRole || career?.primaryRole || career?.roles?.[0];
  const roadmap = ROLE_ROADMAPS[roleKey] || ROLE_ROADMAPS.sde;
  const allProblems = roadmap.phases.flatMap(ph => ph.topics.flatMap(t => t.problems||[]));
  const totalProblems = allProblems.length;
  const doneProblems = allProblems.filter(p => progress[p.url]?.solved).length;
  const pct = totalProblems > 0 ? Math.round((doneProblems/totalProblems)*100) : 0;

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {selectedTopic ? (
          <TopicDetail key="detail" topic={selectedTopic} role={roleKey} onBack={()=>setSelectedTopic(null)} progress={progress} onToggleProblem={toggleProblem} toggling={toggling} targetUrl={targetUrl} />
        ) : (
          <motion.div key="list" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
            {/* Header */}
            <div style={{ marginBottom:24 }}>
              <h1 style={{ fontSize:26, fontWeight:900, color:'#FAFAF9', letterSpacing:'-1px', marginBottom:6 }}>Placement Roadmap</h1>
              <p style={{ fontSize:14, color:'rgba(250,250,249,0.4)' }}>Structured learning path for your target role</p>
            </div>

            {/* Role selector (if multiple roles) */}
            {career.roles?.length > 1 && (
              <div style={{ display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' }}>
                {career.roles.map(r => {
                  const rm = ROLE_ROADMAPS[r];
                  return (
                    <button key={r} onClick={()=>switchRole(r)}
                      style={{ padding:'8px 16px', borderRadius:20, border:`1px solid ${selectedRole===r?'rgba(245,158,11,0.4)':'rgba(255,255,255,0.1)'}`, background: selectedRole===r?'rgba(245,158,11,0.1)':'transparent', color: selectedRole===r?'#F59E0B':'rgba(250,250,249,0.5)', fontSize:12, fontWeight:700, cursor:'pointer' }}>
                      {rm?.label || r}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Overall progress */}
            <div style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'20px 24px', marginBottom:20 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
                <div>
                  <p style={{ fontSize:15, fontWeight:800, color:'#FAFAF9', marginBottom:4 }}>{roadmap.label}</p>
                  <p style={{ fontSize:13, color:'rgba(250,250,249,0.4)' }}>{doneProblems} of {totalProblems} problems completed</p>
                </div>
                <div style={{ textAlign:'right' }}>
                  <p style={{ fontSize:36, fontWeight:900, color: pct===100?'#4ADE80':'#F59E0B', letterSpacing:'-1px' }}>{pct}%</p>
                  <p style={{ fontSize:11, color:'rgba(250,250,249,0.35)' }}>complete</p>
                </div>
              </div>
              <div style={{ height:6, borderRadius:6, background:'rgba(255,255,255,0.07)' }}>
                <motion.div initial={{ width:0 }} animate={{ width:`${pct}%` }} transition={{ duration:0.8 }}
                  style={{ height:'100%', borderRadius:6, background: pct===100?'#4ADE80':'linear-gradient(90deg,#F59E0B,#B45309)' }} />
              </div>
            </div>

            {/* Phases */}
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {roadmap.phases.map((phase, pi) => {
                const phaseProblems = phase.topics.flatMap(t=>t.problems||[]);
                const phaseDone = phaseProblems.filter(p=>progress[p.url]?.solved).length;
                const phaseTotal = phaseProblems.length;
                const phasePct = phaseTotal > 0 ? Math.round((phaseDone/phaseTotal)*100) : 0;
                const isOpen = expandedPhase === phase.id;

                return (
                  <motion.div key={phase.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:pi*0.08 }}
                    style={{ background:'#111110', border:`1px solid ${isOpen?phase.color+'30':'rgba(255,255,255,0.07)'}`, borderRadius:16, overflow:'hidden', transition:'border-color 0.2s' }}>
                    
                    {/* Phase header */}
                    <button onClick={()=>setExpandedPhase(isOpen?null:phase.id)}
                      style={{ width:'100%', padding:'18px 22px', background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:14 }}>
                      <div style={{ width:12, height:12, borderRadius:'50%', background: phasePct===100?'#4ADE80':phase.color, flexShrink:0 }} />
                      <div style={{ flex:1, textAlign:'left' }}>
                        <p style={{ fontSize:15, fontWeight:800, color:'#FAFAF9', marginBottom:2 }}>{phase.label}</p>
                        <p style={{ fontSize:12, color:'rgba(250,250,249,0.4)' }}>Week {phase.weeks} · {phase.topics.length} topics{phaseTotal>0?` · ${phaseDone}/${phaseTotal} problems`:''}</p>
                      </div>
                      {phaseTotal > 0 && (
                        <div style={{ textAlign:'right', minWidth:52 }}>
                          <p style={{ fontSize:18, fontWeight:900, color: phasePct===100?'#4ADE80':phase.color }}>{phasePct}%</p>
                        </div>
                      )}
                      <div style={{ width:28, height:28, borderRadius:8, background:'rgba(255,255,255,0.05)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, color:'rgba(255,255,255,0.4)', transform: isOpen?'rotate(90deg)':'rotate(0deg)', transition:'transform 0.2s' }}>
                        <RiArrowRightLine />
                      </div>
                    </button>

                    {/* Topics */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }}
                          style={{ overflow:'hidden', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
                          <div style={{ padding:'12px 16px', display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(240px, 1fr))', gap:10 }}>
                            {phase.topics.map((topic, ti) => {
                              const topicProblems = topic.problems||[];
                              const topicDone = topicProblems.filter(p=>progress[p.url]?.solved).length;
                              const topicTotal = topicProblems.length;
                              const topicPct = topicTotal > 0 ? Math.round((topicDone/topicTotal)*100) : 0;
                              const complete = topicTotal > 0 && topicDone === topicTotal;

                              return (
                                <motion.button key={topic.id}
                                  initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:ti*0.06 }}
                                  whileHover={{ y:-2 }}
                                  onClick={()=>setSelectedTopic(topic)}
                                  style={{ padding:'16px', borderRadius:14, border:`1px solid ${complete?'rgba(74,222,128,0.25)':diffColor[topic.difficulty]+'20'}`, background: complete?'rgba(74,222,128,0.05)':'rgba(255,255,255,0.03)', cursor:'pointer', textAlign:'left', transition:'all 0.15s' }}>
                                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
                                    <span style={{ fontSize:20 }}>{topic.icon}</span>
                                    {complete && <RiCheckLine style={{ color:'#4ADE80', fontSize:16 }} />}
                                  </div>
                                  <p style={{ fontSize:13, fontWeight:700, color:'#FAFAF9', marginBottom:4 }}>{topic.label}</p>
                                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                                    <span style={{ fontSize:11, fontWeight:700, padding:'2px 8px', borderRadius:20, background:diffBg[topic.difficulty], color:diffColor[topic.difficulty] }}>{topic.difficulty}</span>
                                    <span style={{ fontSize:11, color:'rgba(255,255,255,0.3)', display:'flex', alignItems:'center', gap:3 }}><RiTimeLine style={{ fontSize:11 }} />{topic.estimatedHours}h</span>
                                  </div>
                                  {topicTotal > 0 && (
                                    <div style={{ marginTop:10 }}>
                                      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                                        <span style={{ fontSize:10, color:'rgba(255,255,255,0.3)' }}>Problems</span>
                                        <span style={{ fontSize:10, fontWeight:700, color: complete?'#4ADE80':diffColor[topic.difficulty] }}>{topicDone}/{topicTotal}</span>
                                      </div>
                                      <div style={{ height:3, borderRadius:3, background:'rgba(255,255,255,0.07)' }}>
                                        <div style={{ width:`${topicPct}%`, height:'100%', borderRadius:3, background: complete?'#4ADE80':diffColor[topic.difficulty], transition:'width 0.5s' }} />
                                      </div>
                                    </div>
                                  )}
                                  <div style={{ display:'flex', alignItems:'center', gap:4, marginTop:10, color:'rgba(250,250,249,0.35)', fontSize:11 }}>
                                    <span>View topic →</span>
                                  </div>
                                </motion.button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
