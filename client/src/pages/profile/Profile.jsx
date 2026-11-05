import { useState } from 'react';
import { motion } from 'framer-motion';
import { RiSaveLine, RiCalendarLine, RiTargetLine, RiBuildingLine, RiUserLine, RiArrowRightLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import Layout from '../../components/ui/Layout';
import useAuthStore from '../../store/authStore';
import api from '../../services/api';

const inp = { width:'100%', padding:'12px 16px', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.09)', borderRadius:12, outline:'none', color:'#FAFAF9', fontSize:14, transition:'border-color 0.2s' };
const focus = (e) => e.target.style.borderColor = 'rgba(245,158,11,0.5)';
const blur  = (e) => e.target.style.borderColor = 'rgba(255,255,255,0.09)';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  const [form, setForm] = useState({
    name: user?.name || '',
    college: user?.college || '',
    placementDate: user?.placementDate ? new Date(user.placementDate).toISOString().split('T')[0] : '',
    dailyGoal: user?.dailyGoal || 3,
    weeklyGoal: user?.weeklyGoal || 15,
    targetCompanies: (user?.targetCompanies || []).join(', '),
  });
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const { data } = await api.put('/auth/profile', {
        ...form, targetCompanies: form.targetCompanies.split(',').map(c=>c.trim()).filter(Boolean)
      });
      updateUser(data.user); toast.success('Saved!');
    } catch { toast.error('Failed'); }
    finally { setLoading(false); }
  };

  const stats = [
    { label:'Current Streak', value:`${user?.currentStreak||0}d`, color:'#F59E0B' },
    { label:'Best Streak',    value:`${user?.longestStreak||0}d`, color:'#F59E0B' },
    { label:'Daily Goal',     value:`${user?.dailyGoal||3}`,      color:'#4ADE80' },
    { label:'Weekly Goal',    value:`${user?.weeklyGoal||15}`,    color:'#60A5FA' },
  ];

  return (
    <Layout>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:26, fontWeight:900, color:'#FAFAF9', letterSpacing:'-1px', marginBottom:6 }}>Profile & Settings</h1>
        <p style={{ fontSize:14, color:'rgba(250,250,249,0.4)' }}>Manage your account and preparation goals</p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'260px 1fr', gap:16, alignItems:'start' }}>
        {/* Left card */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
          style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:18, overflow:'hidden' }}>
          <div style={{ height:72, background:'linear-gradient(135deg,rgba(245,158,11,0.2),rgba(180,83,9,0.15))' }} />
          <div style={{ padding:'0 20px 20px', marginTop:-28, textAlign:'center' }}>
            <div style={{ width:56, height:56, borderRadius:16, background:'linear-gradient(135deg,#F59E0B,#B45309)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, fontWeight:900, color:'#09090B', border:'3px solid #111110', margin:'0 auto 12px' }}>
              {user?.name?.[0]?.toUpperCase()||'U'}
            </div>
            <p style={{ fontSize:16, fontWeight:800, color:'#FAFAF9', marginBottom:4 }}>{user?.name}</p>
            <p style={{ fontSize:12, color:'rgba(250,250,249,0.4)', marginBottom:2 }}>{user?.email}</p>
            {user?.college && <p style={{ fontSize:11, color:'rgba(250,250,249,0.3)' }}>{user.college}</p>}
          </div>
          <div style={{ borderTop:'1px solid rgba(255,255,255,0.07)', padding:'16px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
              {stats.map(s => (
                <div key={s.label} style={{ padding:'10px', borderRadius:10, background:'rgba(255,255,255,0.03)', textAlign:'center' }}>
                  <p style={{ fontSize:16, fontWeight:900, color:s.color, letterSpacing:'-0.5px' }}>{s.value}</p>
                  <p style={{ fontSize:10, color:'rgba(250,250,249,0.35)', marginTop:2 }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop:'1px solid rgba(255,255,255,0.07)', padding:'14px 16px' }}>
            <a href="/career-setup" style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 12px', borderRadius:10, background:'rgba(245,158,11,0.08)', border:'1px solid rgba(245,158,11,0.2)', textDecoration:'none' }}>
              <RiTargetLine style={{ color:'#F59E0B', fontSize:16 }} />
              <span style={{ fontSize:12, fontWeight:700, color:'#F59E0B', flex:1 }}>Update Career Goals</span>
              <RiArrowRightLine style={{ color:'#F59E0B', fontSize:14 }} />
            </a>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
          style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:18, padding:'24px 26px' }}>
          <p style={{ fontSize:15, fontWeight:800, color:'#FAFAF9', marginBottom:20 }}>Edit Profile</p>
          <form onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              {[
                {key:'name',   label:'Full Name',  placeholder:'Your name',    icon:RiUserLine},
                {key:'college',label:'College',     placeholder:'Your college', icon:RiBuildingLine},
              ].map(({key,label,placeholder,icon:Icon}) => (
                <div key={key}>
                  <label style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:1, color:'rgba(250,250,249,0.4)', display:'block', marginBottom:8 }}>{label}</label>
                  <div style={{ position:'relative' }}>
                    <Icon style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.3)', fontSize:15 }} />
                    <input value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={placeholder}
                      style={{ ...inp, paddingLeft:40 }} onFocus={focus} onBlur={blur} />
                  </div>
                </div>
              ))}
            </div>
            <div>
              <label style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:1, color:'rgba(250,250,249,0.4)', display:'block', marginBottom:8 }}>Target Companies</label>
              <div style={{ position:'relative' }}>
                <RiTargetLine style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.3)', fontSize:15 }} />
                <input value={form.targetCompanies} onChange={e=>setForm({...form,targetCompanies:e.target.value})} placeholder="Google, Microsoft, Amazon"
                  style={{ ...inp, paddingLeft:40 }} onFocus={focus} onBlur={blur} />
              </div>
            </div>
            <div>
              <label style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:1, color:'rgba(250,250,249,0.4)', display:'block', marginBottom:8 }}>Placement Date</label>
              <div style={{ position:'relative' }}>
                <RiCalendarLine style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.3)', fontSize:15 }} />
                <input type="date" value={form.placementDate} onChange={e=>setForm({...form,placementDate:e.target.value})}
                  style={{ ...inp, paddingLeft:40, colorScheme:'dark' }} onFocus={focus} onBlur={blur} />
              </div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              {[['Daily Goal (problems)','dailyGoal',1,20],['Weekly Goal (problems)','weeklyGoal',1,100]].map(([label,key,min,max]) => (
                <div key={key}>
                  <label style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:1, color:'rgba(250,250,249,0.4)', display:'block', marginBottom:8 }}>{label}</label>
                  <input type="number" min={min} max={max} value={form[key]} onChange={e=>setForm({...form,[key]:parseInt(e.target.value)})}
                    style={inp} onFocus={focus} onBlur={blur} />
                </div>
              ))}
            </div>
            <motion.button whileHover={{ scale:1.01 }} whileTap={{ scale:0.97 }} type="submit" disabled={loading}
              style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, padding:'13px', marginTop:4, borderRadius:12, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#F59E0B,#B45309)', color:'#09090B', fontSize:14, fontWeight:800, boxShadow:'0 4px 16px rgba(245,158,11,0.25)', opacity:loading?0.6:1 }}>
              <RiSaveLine /> {loading?'Saving...':'Save Changes'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </Layout>
  );
}
