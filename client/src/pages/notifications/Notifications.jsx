import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RiFireLine, RiCalendarLine, RiCheckLine, RiBellLine, RiAlertLine, RiCloseLine } from 'react-icons/ri';
import Layout from '../../components/ui/Layout';
import useAuthStore from '../../store/authStore';

const typeConfig = {
  streak:   { icon: RiFireLine,     color:'#F59E0B', bg:'rgba(245,158,11,0.1)',  border:'rgba(245,158,11,0.2)' },
  revision: { icon: RiCalendarLine, color:'#A78BFA', bg:'rgba(167,139,250,0.1)', border:'rgba(167,139,250,0.2)' },
  goal:     { icon: RiCheckLine,    color:'#4ADE80', bg:'rgba(74,222,128,0.1)',  border:'rgba(74,222,128,0.2)' },
  progress: { icon: RiBellLine,     color:'#60A5FA', bg:'rgba(96,165,250,0.1)',  border:'rgba(96,165,250,0.2)' },
  warning:  { icon: RiAlertLine,    color:'#F87171', bg:'rgba(248,113,113,0.1)', border:'rgba(248,113,113,0.2)' },
};

const generateNotifications = (user) => {
  const notes = [];
  const now = new Date();
  if (user) {
    notes.push({ id:1, type:'streak', title:`Keep your ${user.currentStreak||0}-day streak! 🔥`, message:"Don't break your streak. Solve at least 1 problem today to maintain consistency.", time:'Just now', read:false });
    notes.push({ id:2, type:'revision', title:'Revisions due today', message:'You have problems scheduled for revision. Visit the Revision Center to review them.', time:'2h ago', read:false });
    notes.push({ id:3, type:'goal', title:"Daily goal progress", message:`You're making progress toward your daily goal. Keep it up!`, time:'4h ago', read:true });
    notes.push({ id:4, type:'progress', title:'Weekly report', message:'Your weekly activity is being tracked. Check Performance page for detailed analysis.', time:'1d ago', read:true });
    notes.push({ id:5, type:'warning', title:'Weak topic detected', message:'Based on your solving history, Graphs needs attention. Add more Graph problems to your tracker.', time:'2d ago', read:true });
  }
  return notes;
};

export default function Notifications() {
  const { user } = useAuthStore();
  const [notifications, setNotifications] = useState([]);
  const [permission, setPermission] = useState(typeof Notification !== 'undefined' ? Notification.permission : 'default');

  useEffect(() => { setNotifications(generateNotifications(user)); }, [user]);

  const unread = notifications.filter(n=>!n.read).length;
  const markRead = id => setNotifications(p=>p.map(n=>n.id===id?{...n,read:true}:n));
  const markAll = () => setNotifications(p=>p.map(n=>({...n,read:true})));
  const dismiss = id => setNotifications(p=>p.filter(n=>n.id!==id));

  const requestPermission = async () => {
    if ('Notification' in window) {
      const p = await Notification.requestPermission();
      setPermission(p);
      if (p === 'granted') {
        new Notification('PrepPilot 🚀', { body: 'Notifications enabled! You\'ll get study reminders and streak alerts.' });
        toast?.success?.('Notifications enabled!');
      }
    }
  };

  return (
    <Layout>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:26, fontWeight:900, color:'#FAFAF9', letterSpacing:'-1px', marginBottom:6 }}>Notifications</h1>
          <p style={{ fontSize:14, color:'rgba(250,250,249,0.4)' }}>{unread>0?`${unread} unread`:'All caught up'}</p>
        </div>
        {unread>0 && (
          <button onClick={markAll} style={{ background:'none', border:'none', cursor:'pointer', color:'#F59E0B', fontSize:13, fontWeight:700 }}>Mark all read</button>
        )}
      </div>

      {/* Push notification banner */}
      {permission !== 'granted' && (
        <motion.div initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }}
          style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, padding:'16px 20px', borderRadius:16, background:'rgba(245,158,11,0.06)', border:'1px solid rgba(245,158,11,0.18)', marginBottom:20, flexWrap:'wrap' }}>
          <div>
            <p style={{ fontSize:14, fontWeight:700, color:'#FAFAF9', marginBottom:4 }}>Enable Push Notifications</p>
            <p style={{ fontSize:13, color:'rgba(250,250,249,0.45)' }}>Get streak reminders, revision alerts and weekly reports directly in your browser</p>
          </div>
          <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }} onClick={requestPermission}
            style={{ padding:'10px 20px', borderRadius:10, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#F59E0B,#B45309)', color:'#09090B', fontSize:13, fontWeight:800, whiteSpace:'nowrap' }}>
            Enable
          </motion.button>
        </motion.div>
      )}

      {/* Notification list */}
      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        {notifications.length === 0 ? (
          <div style={{ textAlign:'center', padding:'64px 20px' }}>
            <RiBellLine style={{ fontSize:48, color:'rgba(255,255,255,0.1)', margin:'0 auto 16px', display:'block' }} />
            <p style={{ fontSize:16, color:'rgba(255,255,255,0.3)' }}>No notifications yet</p>
          </div>
        ) : notifications.map((n, i) => {
          const cfg = typeConfig[n.type] || typeConfig.goal;
          const Icon = cfg.icon;
          return (
            <motion.div key={n.id}
              initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.05 }}
              onClick={()=>markRead(n.id)}
              style={{ display:'flex', alignItems:'flex-start', gap:14, padding:'14px 16px', borderRadius:14, cursor:'pointer', background: n.read?'#111110':'rgba(245,158,11,0.03)', border:`1px solid ${n.read?'rgba(255,255,255,0.07)':'rgba(245,158,11,0.12)'}`, transition:'all 0.15s' }}
              onMouseEnter={e=>e.currentTarget.style.borderColor=n.read?'rgba(255,255,255,0.12)':'rgba(245,158,11,0.25)'}
              onMouseLeave={e=>e.currentTarget.style.borderColor=n.read?'rgba(255,255,255,0.07)':'rgba(245,158,11,0.12)'}>
              <div style={{ width:38, height:38, borderRadius:10, flexShrink:0, background:cfg.bg, border:`1px solid ${cfg.border}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon style={{ color:cfg.color, fontSize:17 }} />
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                  <p style={{ fontSize:13, fontWeight:700, color: n.read?'rgba(250,250,249,0.7)':'#FAFAF9' }}>{n.title}</p>
                  {!n.read && <div style={{ width:6, height:6, borderRadius:'50%', background:'#F59E0B', flexShrink:0 }} />}
                </div>
                <p style={{ fontSize:13, color:'rgba(250,250,249,0.45)', lineHeight:1.5 }}>{n.message}</p>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
                <span style={{ fontSize:12, color:'rgba(255,255,255,0.25)' }}>{n.time}</span>
                <button onClick={e=>{e.stopPropagation();dismiss(n.id);}}
                  style={{ background:'none', border:'none', cursor:'pointer', color:'rgba(255,255,255,0.2)', fontSize:16, padding:2 }}
                  onMouseEnter={e=>e.currentTarget.style.color='#F87171'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.2)'}>
                  <RiCloseLine />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Layout>
  );
}
