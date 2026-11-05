import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RiCheckLine, RiBookOpenLine, RiCodeSSlashLine, RiCalendarLine, RiTestTubeLine, RiTimeLine, RiArrowRightLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import Layout from '../../components/ui/Layout';
import { studyPlanAPI } from '../../services/api';

const taskConfig = {
  revise:  { icon: RiBookOpenLine,   color: '#A78BFA', bg: 'rgba(167,139,250,0.1)' },
  solve:   { icon: RiCodeSSlashLine, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  topic:   { icon: RiCalendarLine,   color: '#60A5FA', bg: 'rgba(96,165,250,0.1)' },
  test:    { icon: RiTestTubeLine,   color: '#F87171', bg: 'rgba(248,113,113,0.1)' },
  custom:  { icon: RiTimeLine,       color: 'rgba(250,250,249,0.5)', bg: 'rgba(255,255,255,0.05)' },
};

export default function StudyPlanner() {
  const [plan, setPlan] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([studyPlanAPI.getToday(), studyPlanAPI.getHistory()])
      .then(([t, h]) => { setPlan(t.data.data); setHistory(h.data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const toggle = async (taskId, done) => {
    try {
      const { data } = await studyPlanAPI.updateTask(plan._id, taskId, { isCompleted: done });
      setPlan(data.data);
      if (done) toast.success('Task done! 🎯');
    } catch { toast.error('Failed'); }
  };

  const completed = plan?.tasks?.filter(t => t.isCompleted).length || 0;
  const total = plan?.tasks?.length || 0;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Layout>
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:20, flexWrap:'wrap', gap:12 }}>
        <div>
          <h1 style={{ fontSize:26, fontWeight:900, color:'#FAFAF9', letterSpacing:'-1px', marginBottom:6 }}>Study Planner</h1>
          <p style={{ fontSize:14, color:'rgba(250,250,249,0.4)' }}>{new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p>
        </div>
        <div style={{ textAlign:'right' }}>
          <p style={{ fontSize:44, fontWeight:900, color: progress===100?'#4ADE80':'#F59E0B', letterSpacing:'-2px', lineHeight:1 }}>{progress}%</p>
          <p style={{ fontSize:12, color:'rgba(250,250,249,0.35)', marginTop:3 }}>{completed}/{total} tasks</p>
        </div>
      </div>

      <div style={{ height:4, borderRadius:4, background:'rgba(255,255,255,0.07)', marginBottom:20 }}>
        <motion.div initial={{ width:0 }} animate={{ width:`${progress}%` }} transition={{ duration:0.8 }}
          style={{ height:'100%', borderRadius:4, background: progress===100?'#4ADE80':'linear-gradient(90deg,#F59E0B,#B45309)' }} />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 280px', gap:16, alignItems:'start' }}>
        <div>
          <p style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:1.5, color:'rgba(250,250,249,0.3)', marginBottom:10 }}>Today's Tasks</p>
          {loading ? (
            <p style={{ color:'rgba(255,255,255,0.2)', fontSize:14, padding:32, textAlign:'center' }}>Loading...</p>
          ) : (plan?.tasks || []).length === 0 ? (
            <div style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'48px 24px', textAlign:'center' }}>
              <p style={{ fontSize:28, marginBottom:10 }}>📋</p>
              <p style={{ fontSize:15, fontWeight:700, color:'#FAFAF9', marginBottom:8 }}>No tasks yet</p>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.35)', marginBottom:20, lineHeight:1.5 }}>
                Add tagged problems to your tracker. PrepPilot auto-generates your daily plan based on weak topics and pending revisions.
              </p>
              <a href="/roadmap" style={{ padding:'10px 20px', borderRadius:10, background:'linear-gradient(135deg,#F59E0B,#B45309)', color:'#09090B', fontSize:13, fontWeight:800, textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6 }}>
                View Roadmap <RiArrowRightLine />
              </a>
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {plan.tasks.map((task, i) => {
                const cfg = taskConfig[task.type] || taskConfig.custom;
                const Icon = cfg.icon;
                return (
                  <motion.div key={task._id||i}
                    initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.06 }}
                    style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 16px', borderRadius:14,
                      background: task.isCompleted?'rgba(74,222,128,0.04)':'#111110',
                      border:`1px solid ${task.isCompleted?'rgba(74,222,128,0.15)':'rgba(255,255,255,0.07)'}`,
                      opacity: task.isCompleted?0.65:1, transition:'all 0.2s' }}>
                    <div style={{ width:38, height:38, borderRadius:10, flexShrink:0,
                      background: task.isCompleted?'rgba(74,222,128,0.1)':cfg.bg,
                      display:'flex', alignItems:'center', justifyContent:'center' }}>
                      {task.isCompleted
                        ? <RiCheckLine style={{ color:'#4ADE80', fontSize:17 }} />
                        : <Icon style={{ color:cfg.color, fontSize:17 }} />}
                    </div>
                    <div style={{ flex:1 }}>
                      <p style={{ fontSize:13, fontWeight:600, color: task.isCompleted?'rgba(250,250,249,0.4)':'#FAFAF9',
                        textDecoration: task.isCompleted?'line-through':'none' }}>{task.description}</p>
                      <div style={{ display:'flex', gap:8, marginTop:3 }}>
                        {task.topic && <span style={{ fontSize:11, color:'rgba(255,255,255,0.3)' }}>{task.topic}</span>}
                        {task.difficulty && <span style={{ fontSize:11, color:task.difficulty==='Easy'?'#4ADE80':task.difficulty==='Hard'?'#F87171':'#F59E0B' }}>{task.difficulty}</span>}
                      </div>
                    </div>
                    <button onClick={() => toggle(task._id, !task.isCompleted)}
                      style={{ width:28, height:28, borderRadius:8, flexShrink:0, cursor:'pointer', transition:'all 0.2s',
                        border:`2px solid ${task.isCompleted?'#4ADE80':'rgba(255,255,255,0.15)'}`,
                        background: task.isCompleted?'#4ADE80':'transparent', display:'flex', alignItems:'center', justifyContent:'center' }}>
                      {task.isCompleted && <RiCheckLine style={{ color:'#09090B', fontSize:14 }} />}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <p style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:1.5, color:'rgba(250,250,249,0.3)', marginBottom:10 }}>Recent Days</p>
          {history.length === 0 ? (
            <div style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'24px 16px', textAlign:'center' }}>
              <p style={{ fontSize:12, color:'rgba(255,255,255,0.25)' }}>No history yet. Complete today's tasks!</p>
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {history.slice(0,12).map((day, i) => {
                const c = day.completionRate>=80?'#4ADE80':day.completionRate>=50?'#F59E0B':'#F87171';
                return (
                  <motion.div key={day._id} initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.05 }}
                    style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:12, background:'#111110', border:'1px solid rgba(255,255,255,0.07)' }}>
                    <div style={{ width:36, height:36, borderRadius:10, background:`${c}15`, border:`1px solid ${c}25`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <span style={{ fontSize:11, fontWeight:900, color:c }}>{day.completionRate}%</span>
                    </div>
                    <div style={{ flex:1 }}>
                      <p style={{ fontSize:12, fontWeight:600, color:'#FAFAF9' }}>{new Date(day.date).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</p>
                      <p style={{ fontSize:11, color:'rgba(255,255,255,0.3)', marginTop:1 }}>{day.completedTasks}/{day.totalTasks} done</p>
                    </div>
                    <div style={{ width:30, height:3, borderRadius:3, background:'rgba(255,255,255,0.07)' }}>
                      <div style={{ width:`${day.completionRate}%`, height:'100%', borderRadius:3, background:c }} />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
