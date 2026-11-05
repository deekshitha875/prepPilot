import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiAddLine, RiSearchLine, RiFileCodeLine, RiDeleteBin6Line, RiCloseLine, RiLinkM } from 'react-icons/ri';
import Editor from '@monaco-editor/react';
import toast from 'react-hot-toast';
import Layout from '../../components/ui/Layout';
import { solutionsAPI, problemsAPI } from '../../services/api';

const LANGUAGES = ['javascript','python','java','cpp','c','typescript','go','rust'];
const inp = { width:'100%', padding:'11px 14px', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.09)', borderRadius:10, outline:'none', color:'#FAFAF9', fontSize:13, transition:'border-color 0.2s' };
const lbl = { fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:1, color:'rgba(250,250,249,0.4)', display:'block', marginBottom:7 };

function SolutionModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    title:'', personalNotes:'', tags:'',
    approaches:[{ name:'Main Solution', code:'// Write your solution here\n', language:'javascript', timeComplexity:'O(n)', spaceComplexity:'O(1)', explanation:'' }]
  });
  const [activeTab, setActiveTab] = useState(0);
  const [trackedProblems, setTrackedProblems] = useState([]);
  const [showLink, setShowLink] = useState(false);

  useEffect(() => {
    problemsAPI.getAll({ limit: 100 }).then(r => setTrackedProblems(r.data.data || [])).catch(() => {});
  }, []);

  const linkProblem = (p) => {
    setForm(f => ({ ...f, title: p.title, problem: p._id }));
    setShowLink(false);
    toast.success(`Linked to "${p.title}"`);
  };

  const addApproach = () => {
    const newApproaches = [...form.approaches, { name:`Approach ${form.approaches.length+1}`, code:'', language:'javascript', timeComplexity:'', spaceComplexity:'', explanation:'' }];
    setForm(f => ({ ...f, approaches: newApproaches }));
    setActiveTab(newApproaches.length - 1);
  };

  const update = (idx, field, val) => setForm(f => ({ ...f, approaches: f.approaches.map((a,i) => i===idx ? {...a,[field]:val} : a) }));

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      onClick={e => e.target===e.currentTarget && onClose()}
      style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', backdropFilter:'blur(4px)', zIndex:50, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
      <motion.div initial={{ scale:0.92 }} animate={{ scale:1 }} exit={{ scale:0.92 }}
        style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.09)', borderRadius:20, width:'100%', maxWidth:600, maxHeight:'92vh', display:'flex', flexDirection:'column' }}>
        <div style={{ padding:'18px 22px', borderBottom:'1px solid rgba(255,255,255,0.07)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <p style={{ fontSize:16, fontWeight:800, color:'#FAFAF9' }}>Save Solution</p>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'rgba(255,255,255,0.4)', cursor:'pointer', fontSize:18 }}><RiCloseLine /></button>
        </div>
        <div style={{ padding:'20px 22px', overflowY:'auto', flex:1, display:'flex', flexDirection:'column', gap:14 }}>
          <div>
            <label style={lbl}>Problem Title *</label>
            <div style={{ display:'flex', gap:8 }}>
              <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Two Sum" style={{ ...inp, flex:1 }}
                onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
              <button type="button" onClick={() => setShowLink(!showLink)}
                style={{ padding:'11px 14px', borderRadius:10, border:'1px solid rgba(245,158,11,0.3)', background:'rgba(245,158,11,0.08)', color:'#F59E0B', cursor:'pointer', fontSize:13, fontWeight:700, display:'flex', alignItems:'center', gap:5, whiteSpace:'nowrap' }}>
                <RiLinkM /> {form.problem ? 'Linked ✓' : 'Link Tracker'}
              </button>
            </div>
            {showLink && trackedProblems.length > 0 && (
              <div style={{ marginTop:6, background:'#0D0D0C', border:'1px solid rgba(255,255,255,0.1)', borderRadius:10, maxHeight:160, overflowY:'auto' }}>
                {trackedProblems.map(p => (
                  <button key={p._id} type="button" onClick={() => linkProblem(p)}
                    style={{ width:'100%', textAlign:'left', padding:'9px 12px', background:'transparent', border:'none', borderBottom:'1px solid rgba(255,255,255,0.05)', cursor:'pointer', color:'rgba(250,250,249,0.7)', fontSize:12 }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(245,158,11,0.08)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    {p.title} <span style={{ color:'rgba(255,255,255,0.3)', marginLeft:8 }}>{p.difficulty}</span>
                  </button>
                ))}
              </div>
            )}
            {showLink && trackedProblems.length === 0 && (
              <p style={{ fontSize:11, color:'rgba(255,255,255,0.3)', marginTop:6 }}>No tracked problems yet. Add problems to tracker first.</p>
            )}
          </div>
          <div>
            <label style={lbl}>Tags (comma separated)</label>
            <input value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})} placeholder="arrays, hashing, easy" style={inp}
              onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
          </div>

          {/* Approach tabs */}
          <div>
            <div style={{ display:'flex', gap:6, marginBottom:12, flexWrap:'wrap' }}>
              {form.approaches.map((a,i) => (
                <button key={i} onClick={()=>setActiveTab(i)}
                  style={{ padding:'6px 14px', borderRadius:8, border:'none', cursor:'pointer', fontSize:12, fontWeight:700, background: activeTab===i ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.05)', color: activeTab===i ? '#F59E0B' : 'rgba(250,250,249,0.5)' }}>
                  {a.name || `Approach ${i+1}`}
                </button>
              ))}
              <button onClick={addApproach} style={{ padding:'6px 14px', borderRadius:8, border:'1px dashed rgba(255,255,255,0.15)', cursor:'pointer', fontSize:12, fontWeight:700, background:'transparent', color:'rgba(250,250,249,0.4)' }}>+ Add</button>
            </div>

            {form.approaches[activeTab] && (
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10 }}>
                  <div>
                    <label style={lbl}>Name</label>
                    <input value={form.approaches[activeTab].name} onChange={e=>update(activeTab,'name',e.target.value)} style={inp}
                      onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                  </div>
                  <div>
                    <label style={lbl}>Time</label>
                    <input value={form.approaches[activeTab].timeComplexity} onChange={e=>update(activeTab,'timeComplexity',e.target.value)} placeholder="O(n)" style={inp}
                      onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                  </div>
                  <div>
                    <label style={lbl}>Space</label>
                    <input value={form.approaches[activeTab].spaceComplexity} onChange={e=>update(activeTab,'spaceComplexity',e.target.value)} placeholder="O(1)" style={inp}
                      onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                  </div>
                </div>
                <div>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
                    <label style={{ ...lbl, marginBottom:0 }}>Code</label>
                    <select value={form.approaches[activeTab].language} onChange={e=>update(activeTab,'language',e.target.value)}
                      style={{ padding:'4px 8px', borderRadius:6, border:'1px solid rgba(255,255,255,0.1)', background:'#1a1a18', color:'#FAFAF9', fontSize:11, outline:'none' }}>
                      {LANGUAGES.map(l=><option key={l} value={l} style={{background:'#111110'}}>{l}</option>)}
                    </select>
                  </div>
                  <div style={{ border:'1px solid rgba(255,255,255,0.1)', borderRadius:10, overflow:'hidden' }}>
                    <Editor height="180px" language={form.approaches[activeTab].language} value={form.approaches[activeTab].code}
                      onChange={v=>update(activeTab,'code',v)} theme="vs-dark"
                      options={{ minimap:{enabled:false}, fontSize:13, lineNumbers:'on', scrollBeyondLastLine:false, padding:{top:8} }} />
                  </div>
                </div>
                <div>
                  <label style={lbl}>Explanation</label>
                  <textarea value={form.approaches[activeTab].explanation} onChange={e=>update(activeTab,'explanation',e.target.value)}
                    rows={2} placeholder="Explain your approach..." style={{ ...inp, resize:'none' }}
                    onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                </div>
              </div>
            )}
          </div>

          <div>
            <label style={lbl}>Personal Notes</label>
            <textarea value={form.personalNotes} onChange={e=>setForm({...form,personalNotes:e.target.value})} rows={2}
              placeholder="Key takeaways, edge cases..." style={{ ...inp, resize:'none' }}
              onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
          </div>

          <button onClick={() => { if (!form.title) { toast.error('Add title'); return; } onSave({ ...form, tags: form.tags.split(',').map(t=>t.trim()).filter(Boolean) }); }}
            style={{ padding:'13px', borderRadius:12, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#F59E0B,#B45309)', color:'#09090B', fontSize:14, fontWeight:800, boxShadow:'0 4px 16px rgba(245,158,11,0.25)' }}>
            Save to Vault
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SolutionVault() {
  const [solutions, setSolutions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchSolutions = async () => {
    try {
      const { data } = await solutionsAPI.getAll({ search });
      setSolutions(data.data);
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { fetchSolutions(); }, [search]);

  const handleSave = async (form) => {
    try { await solutionsAPI.create(form); toast.success('Saved to vault!'); setShowModal(false); fetchSolutions(); }
    catch { toast.error('Failed to save'); }
  };

  const handleDelete = async (id) => {
    try { await solutionsAPI.delete(id); toast.success('Deleted'); if (selected?._id===id) setSelected(null); fetchSolutions(); }
    catch {}
  };

  return (
    <Layout>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:26, fontWeight:900, color:'#FAFAF9', letterSpacing:'-1px', marginBottom:6 }}>Solution Vault</h1>
          <p style={{ fontSize:14, color:'rgba(250,250,249,0.4)' }}>Your personal code library — multiple approaches, clean notes</p>
        </div>
        <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }} onClick={()=>setShowModal(true)}
          style={{ display:'flex', alignItems:'center', gap:7, padding:'11px 20px', borderRadius:12, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#F59E0B,#B45309)', color:'#09090B', fontSize:14, fontWeight:800, boxShadow:'0 4px 16px rgba(245,158,11,0.25)' }}>
          <RiAddLine style={{ fontSize:17 }} /> Save Solution
        </motion.button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'280px 1fr', gap:14 }}>
        {/* List panel */}
        <div style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, overflow:'hidden', display:'flex', flexDirection:'column' }}>
          <div style={{ padding:'12px 14px', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.04)', borderRadius:10, padding:'9px 12px' }}>
              <RiSearchLine style={{ color:'rgba(255,255,255,0.3)' }} />
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search solutions..."
                style={{ background:'none', border:'none', outline:'none', color:'#FAFAF9', fontSize:13, width:'100%' }} />
            </div>
          </div>
          <div style={{ overflowY:'auto', flex:1, maxHeight:'70vh' }}>
            {loading ? <p style={{ padding:20, color:'rgba(255,255,255,0.25)', fontSize:13, textAlign:'center' }}>Loading...</p>
            : solutions.length === 0 ? <p style={{ padding:24, color:'rgba(255,255,255,0.25)', fontSize:13, textAlign:'center' }}>No solutions yet</p>
            : solutions.map(s => (
              <button key={s._id} onClick={()=>setSelected(s)}
                style={{ width:'100%', textAlign:'left', padding:'12px 14px', borderBottom:'1px solid rgba(255,255,255,0.04)', background: selected?._id===s._id ? 'rgba(245,158,11,0.06)' : 'transparent', border:'none', cursor:'pointer', transition:'background 0.15s' }}
                onMouseEnter={e => { if (selected?._id!==s._id) e.currentTarget.style.background='rgba(255,255,255,0.03)'; }}
                onMouseLeave={e => { if (selected?._id!==s._id) e.currentTarget.style.background='transparent'; }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <p style={{ fontSize:13, fontWeight:600, color:'#FAFAF9', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', maxWidth:180 }}>{s.title}</p>
                  <button onClick={e=>{e.stopPropagation();handleDelete(s._id);}} style={{ background:'none', border:'none', cursor:'pointer', color:'rgba(248,113,113,0.4)', fontSize:14, padding:2 }}
                    onMouseEnter={e=>e.currentTarget.style.color='#F87171'} onMouseLeave={e=>e.currentTarget.style.color='rgba(248,113,113,0.4)'}>
                    <RiDeleteBin6Line />
                  </button>
                </div>
                <div style={{ display:'flex', gap:5, marginTop:5, flexWrap:'wrap' }}>
                  {(s.tags||[]).slice(0,3).map(t=><span key={t} style={{ padding:'2px 7px', borderRadius:4, fontSize:10, background:'rgba(245,158,11,0.08)', color:'#F59E0B' }}>{t}</span>)}
                </div>
                <p style={{ fontSize:11, color:'rgba(255,255,255,0.3)', marginTop:4 }}>{s.approaches?.length||0} approach{s.approaches?.length!==1?'es':''}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <div>
          {selected ? (
            <motion.div key={selected._id} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }}
              style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, overflow:'hidden' }}>
              <div style={{ padding:'18px 22px', borderBottom:'1px solid rgba(255,255,255,0.07)', background:'rgba(245,158,11,0.04)' }}>
                <h2 style={{ fontSize:18, fontWeight:800, color:'#FAFAF9', marginBottom:8 }}>{selected.title}</h2>
                <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                  {(selected.tags||[]).map(t=><span key={t} style={{ padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700, background:'rgba(245,158,11,0.1)', color:'#F59E0B', border:'1px solid rgba(245,158,11,0.2)' }}>{t}</span>)}
                </div>
              </div>
              <div style={{ padding:'20px 22px', maxHeight:'65vh', overflowY:'auto', display:'flex', flexDirection:'column', gap:16 }}>
                {selected.approaches?.map((approach, i) => (
                  <div key={i} style={{ border:'1px solid rgba(255,255,255,0.08)', borderRadius:14, overflow:'hidden' }}>
                    <div style={{ padding:'12px 16px', background:'rgba(255,255,255,0.03)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <span style={{ fontSize:14, fontWeight:700, color:'#FAFAF9' }}>{approach.name}</span>
                      <div style={{ display:'flex', gap:8 }}>
                        {approach.timeComplexity && <span style={{ fontSize:12, fontWeight:700, fontFamily:'monospace', padding:'3px 10px', borderRadius:6, background:'rgba(245,158,11,0.1)', color:'#F59E0B' }}>{approach.timeComplexity}</span>}
                        {approach.spaceComplexity && <span style={{ fontSize:12, fontWeight:700, fontFamily:'monospace', padding:'3px 10px', borderRadius:6, background:'rgba(96,165,250,0.1)', color:'#60A5FA' }}>{approach.spaceComplexity}</span>}
                      </div>
                    </div>
                    <Editor height="200px" language={approach.language||'javascript'} value={approach.code||''}
                      theme="vs-dark" options={{ readOnly:true, minimap:{enabled:false}, fontSize:13, scrollBeyondLastLine:false, padding:{top:8} }} />
                    {approach.explanation && (
                      <div style={{ padding:'10px 16px', background:'rgba(96,165,250,0.04)', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
                        <p style={{ fontSize:12, color:'rgba(250,250,249,0.55)', lineHeight:1.6 }}>{approach.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
                {selected.personalNotes && (
                  <div style={{ padding:'14px 16px', borderRadius:12, background:'rgba(245,158,11,0.05)', border:'1px solid rgba(245,158,11,0.12)' }}>
                    <p style={{ fontSize:11, fontWeight:700, color:'#F59E0B', marginBottom:6 }}>Personal Notes</p>
                    <p style={{ fontSize:13, color:'rgba(250,250,249,0.65)', lineHeight:1.6 }}>{selected.personalNotes}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <div style={{ background:'#111110', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, height:300, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:10 }}>
              <RiFileCodeLine style={{ fontSize:48, color:'rgba(255,255,255,0.1)' }} />
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.25)' }}>Select a solution to view</p>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showModal && <SolutionModal onClose={()=>setShowModal(false)} onSave={handleSave} />}
      </AnimatePresence>
    </Layout>
  );
}
