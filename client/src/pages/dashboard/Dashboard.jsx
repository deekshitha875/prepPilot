import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import { RiFireLine, RiCodeSSlashLine, RiTimeLine, RiTrophyLine, RiLightbulbLine, RiArrowRightLine, RiCalendarLine, RiCheckLine, RiExternalLinkLine, RiAddCircleLine, RiInformationLine } from 'react-icons/ri';
import Layout from '../../components/ui/Layout';
import StatCard from '../../components/ui/StatCard';
import useAuthStore from '../../store/authStore';
import { problemsAPI, performanceAPI, careerAPI, studyPlanAPI } from '../../services/api';
import { ROLE_ROADMAPS } from '../../data/roleRoadmaps';

const card = { background: '#111110', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '20px 22px' };
const tip = { contentStyle: { background: '#1A1A18', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#FAFAF9', fontSize: 12 } };
const ROLE_LABELS = { sde:'SDE',fullstack:'Full Stack',frontend:'Frontend',backend:'Backend',data_analyst:'Data Analyst',data_scientist:'Data Scientist',data_engineer:'Data Engineer',cybersecurity:'Cybersecurity',cloud_engineer:'Cloud',devops:'DevOps',mobile_dev:'Mobile Dev' };

function getPotd(career) {
  const roleKey = career?.primaryRole || career?.roles?.[0] || 'sde';
  const roadmap = ROLE_ROADMAPS[roleKey];
  if (!roadmap) return null;
  const all = roadmap.phases.flatMap(ph => ph.topics.flatMap(t => (t.problems||[]).filter(p=>p.mustDo)));
  if (!all.length) return null;
  const today = new Date();
  const seed = today.getFullYear()*10000 + (today.getMonth()+1)*100 + today.getDate();
  return all[seed % all.length];
}

export default function Dashboard() {
  const { user, refreshUser } = useAuthStore();
  const navigate = useNavigate();
  const [stats, setStats]         = useState(null);
  const [performance, setPerf]    = useState(null);
  const [career, setCareer]       = useState(null);
  const [todayPlan, setTodayPlan] = useState(null);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    refreshUser(); // always get latest streak + user data from server
    Promise.all([
      problemsAPI.getStats().catch(()=>null),
      performanceAPI.get().catch(()=>null),
      careerAPI.get().catch(()=>null),
      studyPlanAPI.getToday().catch(()=>null),
    ]).then(([s,p,c,t]) => {
      if (s) setStats(s.data.data);
      if (p) setPerf(p.data.data);
      const careerData = c?.data?.data;
      if (careerData) setCareer(careerData);
      if (t) setTodayPlan(t.data.data);
      if (!careerData?.completedSetup) navigate('/career-setup');
    }).finally(()=>setLoading(false));
  }, []);

  const radarData = performance
    ? Object.entries(performance.topicPerformance||{}).slice(0,8).map(([t,d])=>({ topic:t.length>9?t.slice(0,9)+'..':t, performance:d.performance }))
    : [];

  const readiness = performance?.readinessScore || 0;
  const readinessColor = readiness>=75?'#4ADE80':readiness>=50?'#F59E0B':'#F87171';

  const placementDaysLeft = career?.placementDate
    ? Math.max(0, Math.ceil((new Date(career.placementDate)-new Date())/86400000))
    : null;

  const completed = todayPlan?.tasks?.filter(t=>t.isCompleted).length||0;
  const totalT    = todayPlan?.tasks?.length||0;
  const planPct   = totalT>0 ? Math.round((completed/totalT)*100) : 0;

  const potd = getPotd(career);

  const totalSolved = stats?.total || 0;
  const targetProblems = 150;
  const dailyNeeded = placementDaysLeft>0 ? Math.max(1,Math.ceil((targetProblems-totalSolved)/placementDaysLeft)) : null;

  return (
    <Layout>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:12, marginBottom:24 }}>
        <div>
          <motion.h1 initial={{opacity:0,x:-14}} animate={{opacity:1,x:0}} style={{ fontSize:26, fontWeight:900, color:'#FAFAF9', letterSpacing:'-1px' }}>
            Good {new Date().getHours()<12?'morning':new Date().getHours()<17?'afternoon':'evening'}, {user?.name?.split(' ')[0]} 👋
          </motion.h1>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.1}} style={{ display:'flex', alignItems:'center', gap:8, marginTop:6, flexWrap:'wrap' }}>
            <span style={{ fontSize:13, color:'rgba(250,250,249,0.38)' }}>{new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</span>
            {placementDaysLeft!==null && <span style={{ padding:'2px 10px', borderRadius:20, fontSize:11, fontWeight:700, background:'rgba(245,158,11,0.12)', color:'#F59E0B', border:'1px solid rgba(245,158,11,0.2)' }}><RiCalendarLine style={{display:'inline',marginRight:3}}/>{placementDaysLeft}d to placement</span>}
            {career?.roles?.map(r=><span key={r} style={{ padding:'2px 10px', borderRadius:20, fontSize:10, fontWeight:700, background:'rgba(96,165,250,0.1)', color:'#60A5FA', border:'1px solid rgba(96,165,250,0.2)' }}>{ROLE_LABELS[r]||r}</span>)}
          </motion.div>
        </div>
        <motion.div initial={{opacity:0,scale:0.85}} animate={{opacity:1,scale:1}} transition={{delay:0.15}} style={{ ...card, textAlign:'center', minWidth:130 }}>
          <p style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:1.2, color:'rgba(250,250,249,0.35)', marginBottom:6 }}>Readiness</p>
          <p style={{ fontSize:40, fontWeight:900, color:readinessColor, letterSpacing:'-2px', lineHeight:1 }}>{readiness}</p>
          <p style={{ fontSize:10, color:'rgba(250,250,249,0.3)', marginTop:3 }}>out of 100</p>
          <div style={{ marginTop:8, height:3, borderRadius:3, background:'rgba(255,255,255,0.07)' }}>
            <motion.div initial={{width:0}} animate={{width:`${readiness}%`}} transition={{duration:1,delay:0.5}} style={{ height:'100%', borderRadius:3, background:readinessColor }} />
          </div>
        </motion.div>
      </div>

      {/* HOW IT WORKS banner — only show if < 5 problems */}
      {totalSolved < 5 && (
        <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}}
          style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'14px 18px', borderRadius:14, background:'rgba(96,165,250,0.06)', border:'1px solid rgba(96,165,250,0.15)', marginBottom:16 }}>
          <RiInformationLine style={{ color:'#60A5FA', fontSize:18, flexShrink:0, marginTop:1 }} />
          <div style={{ flex:1 }}>
            <p style={{ fontSize:13, fontWeight:700, color:'#60A5FA', marginBottom:4 }}>How PrepPilot tracks your progress</p>
            <p style={{ fontSize:12, color:'rgba(250,250,249,0.55)', lineHeight:1.6 }}>
              PrepPilot does <strong style={{color:'#FAFAF9'}}>not</strong> automatically detect what you solve on LeetCode/GFG.
              Here's the correct flow: <strong style={{color:'#F59E0B'}}>Go to Roadmap → find a problem → solve it on LeetCode → come back → check the checkbox</strong>.
              That marks it solved, updates your streak, difficulty count, and today's plan automatically.
            </p>
          </div>
          <button onClick={()=>navigate('/roadmap')} style={{ padding:'8px 14px', borderRadius:10, border:'none', cursor:'pointer', background:'rgba(96,165,250,0.15)', color:'#60A5FA', fontSize:12, fontWeight:700, whiteSpace:'nowrap', flexShrink:0 }}>
            Go to Roadmap →
          </button>
        </motion.div>
      )}

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:14 }}>
        <StatCard title="Total Solved" value={totalSolved} subtitle={`Easy:${stats?.byDifficulty?.Easy||0} Med:${stats?.byDifficulty?.Medium||0} Hard:${stats?.byDifficulty?.Hard||0}`} icon={RiCodeSSlashLine} color="gold" index={0} />
        <StatCard title="Today" value={stats?.todaySolved||0} subtitle={`Daily goal: ${user?.dailyGoal||3}`} icon={RiTimeLine} color="green" index={1} />
        <StatCard title="This Week" value={stats?.weekSolved||0} subtitle={`Weekly goal: ${user?.weeklyGoal||15}`} icon={RiTrophyLine} color="blue" index={2} />
        <StatCard title="Streak 🔥" value={`${user?.currentStreak||0} days`} subtitle={`Best: ${user?.longestStreak||0} days`} icon={RiFireLine} color="gold" index={3} />
      </div>

      {/* Difficulty breakdown */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:14 }}>
        {[
          { label:'Easy',   count:stats?.byDifficulty?.Easy||0,   color:'#4ADE80', bg:'rgba(74,222,128,0.07)',   note:'Fast to solve, good for warmup' },
          { label:'Medium', count:stats?.byDifficulty?.Medium||0, color:'#F59E0B', bg:'rgba(245,158,11,0.07)',  note:'Placement interview level' },
          { label:'Hard',   count:stats?.byDifficulty?.Hard||0,   color:'#F87171', bg:'rgba(248,113,113,0.07)', note:'Top company level' },
        ].map((item,i)=>(
          <motion.div key={item.label} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.3+i*0.07}}
            style={{ background:item.bg, border:`1px solid ${item.color}20`, borderRadius:14, padding:'16px 18px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:8 }}>
              <div style={{ width:7, height:7, borderRadius:'50%', background:item.color }} />
              <span style={{ fontSize:11, fontWeight:800, textTransform:'uppercase', letterSpacing:1.2, color:item.color }}>{item.label}</span>
            </div>
            <p style={{ fontSize:28, fontWeight:900, color:item.color, letterSpacing:'-1px' }}>{item.count}</p>
            <p style={{ fontSize:11, color:'rgba(250,250,249,0.35)', marginTop:4 }}>{item.note}</p>
            <div style={{ marginTop:8, height:2, borderRadius:2, background:'rgba(255,255,255,0.08)' }}>
              <motion.div initial={{width:0}} animate={{width:`${Math.min((item.count/Math.max(totalSolved,1))*100,100)}%`}}
                transition={{delay:0.7+i*0.1,duration:0.8}} style={{ height:'100%', borderRadius:2, background:item.color }} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Problem of the Day + Readiness Timeline */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:14 }}>
        {/* POTD */}
        {potd && (
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.4}}
            style={{ ...card, border:'1px solid rgba(245,158,11,0.2)', background:'rgba(245,158,11,0.03)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
              <span style={{ fontSize:16 }}>🎯</span>
              <p style={{ fontSize:13, fontWeight:700, color:'#F59E0B' }}>Problem of the Day</p>
              <span style={{ fontSize:10, color:'rgba(255,255,255,0.25)', marginLeft:'auto' }}>Changes daily</span>
            </div>
            <p style={{ fontSize:15, fontWeight:800, color:'#FAFAF9', marginBottom:8, lineHeight:1.4 }}>{potd.title}</p>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
              <span style={{ fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:20, background:potd.difficulty==='Easy'?'rgba(74,222,128,0.1)':potd.difficulty==='Hard'?'rgba(248,113,113,0.1)':'rgba(245,158,11,0.1)', color:potd.difficulty==='Easy'?'#4ADE80':potd.difficulty==='Hard'?'#F87171':'#F59E0B' }}>{potd.difficulty}</span>
              <span style={{ fontSize:11, color:'rgba(255,255,255,0.35)', textTransform:'capitalize' }}>{potd.platform}</span>
            </div>
            <div style={{ display:'flex', gap:8 }}>
              <a href={potd.url} target="_blank" rel="noreferrer"
                style={{ display:'flex', alignItems:'center', gap:6, padding:'9px 14px', borderRadius:10, background:'linear-gradient(135deg,#F59E0B,#B45309)', color:'#09090B', fontSize:12, fontWeight:800, textDecoration:'none' }}>
                Solve on {potd.platform==='gfg'?'GFG':'LeetCode'} <RiExternalLinkLine />
              </a>
              <button onClick={()=>navigate(`/roadmap?url=${encodeURIComponent(potd.url)}`)}
                style={{ padding:'9px 14px', borderRadius:10, border:'1px solid rgba(245,158,11,0.2)', background:'transparent', color:'#F59E0B', fontSize:12, fontWeight:700, cursor:'pointer' }}>
                Mark Done in Roadmap →
              </button>
            </div>
          </motion.div>
        )}

        {/* Timeline */}
        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.5}} style={card}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
            <span style={{ fontSize:16 }}>📅</span>
            <p style={{ fontSize:13, fontWeight:700, color:'rgba(250,250,249,0.8)' }}>Interview Readiness Timeline</p>
          </div>
          {placementDaysLeft !== null ? (
            <>
              <p style={{ fontSize:13, color:'rgba(250,250,249,0.6)', lineHeight:1.7, marginBottom:12 }}>
                <strong style={{color:'#F59E0B'}}>{placementDaysLeft} days</strong> to placement.
                Solved <strong style={{color:'#FAFAF9'}}>{totalSolved}</strong> / <strong style={{color:'#FAFAF9'}}>{targetProblems}</strong> recommended problems.
                {dailyNeeded && totalSolved < targetProblems && <> Need <strong style={{color:'#F59E0B'}}>{dailyNeeded}/day</strong> to be fully ready.</>}
              </p>
              <div style={{ height:6, borderRadius:6, background:'rgba(255,255,255,0.07)', marginBottom:8 }}>
                <motion.div initial={{width:0}} animate={{width:`${Math.min((totalSolved/targetProblems)*100,100)}%`}} transition={{duration:0.8}}
                  style={{ height:'100%', borderRadius:6, background:totalSolved>=targetProblems?'#4ADE80':'linear-gradient(90deg,#F59E0B,#B45309)' }} />
              </div>
              <p style={{ fontSize:12, color:stats?.todaySolved>0?'#4ADE80':'rgba(250,250,249,0.4)', fontWeight:700 }}>
                {stats?.todaySolved>0?`✅ Solved ${stats.todaySolved} today — on track!`:'⚠️ Haven\'t solved anything today yet'}
              </p>
            </>
          ) : (
            <>
              <p style={{ fontSize:13, color:'rgba(250,250,249,0.4)', lineHeight:1.6, marginBottom:12 }}>Set your placement date to get a personalized daily target.</p>
              <button onClick={()=>navigate('/career-setup')} style={{ fontSize:12, fontWeight:700, color:'#F59E0B', background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:5 }}>
                Set placement date <RiArrowRightLine />
              </button>
            </>
          )}
        </motion.div>
      </div>

      {/* Charts */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:14 }}>
        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.6}} style={card}>
          <p style={{ fontSize:13, fontWeight:700, color:'#FAFAF9', marginBottom:14 }}>Weekly Activity</p>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={stats?.weeklyData||[]}>
              <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F59E0B" stopOpacity={0.35}/><stop offset="100%" stopColor="#F59E0B" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
              <XAxis dataKey="day" tick={{fontSize:11,fill:'rgba(255,255,255,0.3)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:'rgba(255,255,255,0.3)'}} axisLine={false} tickLine={false}/>
              <Tooltip {...tip}/>
              <Area type="monotone" dataKey="count" stroke="#F59E0B" strokeWidth={2} fill="url(#ag)" dot={{fill:'#F59E0B',r:3}}/>
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.7}} style={card}>
          <p style={{ fontSize:13, fontWeight:700, color:'#FAFAF9', marginBottom:14 }}>Topic Performance</p>
          {radarData.length>0 ? (
            <ResponsiveContainer width="100%" height={150}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)"/>
                <PolarAngleAxis dataKey="topic" tick={{fontSize:9,fill:'rgba(255,255,255,0.4)'}}/>
                <PolarRadiusAxis angle={30} domain={[0,100]} tick={false} axisLine={false}/>
                <Radar dataKey="performance" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} strokeWidth={2}/>
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height:150, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:8 }}>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.2)', textAlign:'center' }}>Solve problems with topics tagged to see radar</p>
              <button onClick={()=>navigate('/roadmap')} style={{ fontSize:12, fontWeight:700, color:'#F59E0B', background:'none', border:'none', cursor:'pointer' }}>Open Roadmap →</button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Today's Plan */}
      <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.75}} style={{ ...card, marginBottom:14 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
          <p style={{ fontSize:13, fontWeight:700, color:'#FAFAF9' }}>Today's Study Plan</p>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ fontSize:12, color:'rgba(255,255,255,0.4)' }}>{completed}/{totalT} done</span>
            <span style={{ fontSize:14, fontWeight:900, color:planPct===100?'#4ADE80':'#F59E0B' }}>{planPct}%</span>
            <button onClick={()=>navigate('/planner')} style={{ fontSize:11, fontWeight:700, color:'#F59E0B', background:'none', border:'none', cursor:'pointer' }}>View all →</button>
          </div>
        </div>
        <div style={{ height:3, borderRadius:3, background:'rgba(255,255,255,0.07)', marginBottom:12 }}>
          <div style={{ width:`${planPct}%`, height:'100%', borderRadius:3, background:planPct===100?'#4ADE80':'linear-gradient(90deg,#F59E0B,#B45309)', transition:'width 0.5s' }} />
        </div>
        {(todayPlan?.tasks||[]).length===0 ? (
          <div style={{ textAlign:'center', padding:'12px 0' }}>
            <p style={{ fontSize:13, color:'rgba(255,255,255,0.25)', marginBottom:8 }}>No plan yet — solve some problems first</p>
            <button onClick={()=>navigate('/roadmap')} style={{ fontSize:12, fontWeight:700, color:'#F59E0B', background:'none', border:'none', cursor:'pointer' }}>Open Roadmap →</button>
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:8 }}>
            {(todayPlan.tasks||[]).slice(0,6).map((task,i)=>(
              <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 12px', borderRadius:10, background:task.isCompleted?'rgba(74,222,128,0.04)':'rgba(255,255,255,0.03)', border:`1px solid ${task.isCompleted?'rgba(74,222,128,0.15)':'rgba(255,255,255,0.06)'}` }}>
                <div style={{ width:18, height:18, borderRadius:5, border:`2px solid ${task.isCompleted?'#4ADE80':'rgba(255,255,255,0.2)'}`, background:task.isCompleted?'#4ADE80':'transparent', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  {task.isCompleted && <RiCheckLine style={{ color:'#09090B', fontSize:11 }} />}
                </div>
                <p style={{ fontSize:12, color:task.isCompleted?'rgba(250,250,249,0.4)':'rgba(250,250,249,0.75)', textDecoration:task.isCompleted?'line-through':'none', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{task.description}</p>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Heatmap */}
      <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.8}} style={{ ...card, marginBottom:14 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
          <p style={{ fontSize:13, fontWeight:700, color:'#FAFAF9' }}>Activity — Last 12 months</p>
          <span style={{ fontSize:11, color:'rgba(255,255,255,0.3)' }}>{totalSolved} total problems</span>
        </div>
        <CalendarHeatmap startDate={new Date(new Date().setFullYear(new Date().getFullYear()-1))} endDate={new Date()}
          values={stats?.heatmapData||[]}
          classForValue={v=>{ if(!v) return 'color-empty'; if(v.count>=8) return 'color-scale-4'; if(v.count>=5) return 'color-scale-3'; if(v.count>=3) return 'color-scale-2'; return 'color-scale-1'; }}
        />
      </motion.div>

      {/* AI Recommendations */}
      {performance?.recommendations?.length>0 && (
        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.9}}
          style={{ ...card, border:'1px solid rgba(245,158,11,0.15)', background:'rgba(245,158,11,0.03)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
            <RiLightbulbLine style={{ color:'#F59E0B', fontSize:16 }} />
            <p style={{ fontSize:13, fontWeight:700, color:'#FAFAF9' }}>AI Recommendations</p>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
            {performance.recommendations.slice(0,3).map((rec,i)=>(
              <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:10, padding:'10px 12px', borderRadius:10, background:'rgba(255,255,255,0.03)' }}>
                <RiArrowRightLine style={{ color:'#F59E0B', flexShrink:0, marginTop:2, fontSize:13 }} />
                <div style={{ flex:1 }}>
                  <p style={{ fontSize:13, fontWeight:700, color:'#FAFAF9' }}>{rec.topic}</p>
                  <p style={{ fontSize:12, color:'rgba(250,250,249,0.45)', marginTop:2 }}>{rec.message}</p>
                </div>
                <button onClick={()=>navigate('/topics')} style={{ fontSize:11, fontWeight:700, color:'#F59E0B', background:'none', border:'none', cursor:'pointer', whiteSpace:'nowrap' }}>Study notes →</button>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </Layout>
  );
}
