import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChefHat, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { authApi } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { Btn } from '../../components/ui/Btn';
import { Field } from '../../components/ui/Field';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', password:'' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handle = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError('');
    try { const r = await authApi.login(form); login(r.accessToken, r.user?.name); navigate('/dashboard'); }
    catch (err: any) { const m=err.response?.data?.message; setError(Array.isArray(m)?m[0]:m||'Invalid credentials'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', display:'grid', gridTemplateColumns:'1fr 1fr' }}>
      {/* LEFT — dark panel */}
      <div style={{ background:'var(--black)', padding:'40px 48px', display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:-150, left:-80, width:480, height:480, background:'radial-gradient(circle, rgba(255,208,47,0.12) 0%, transparent 65%)', pointerEvents:'none' }}/>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:34, height:34, background:'var(--yellow)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}><ChefHat size={17} color="#000"/></div>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:17, color:'#fff', letterSpacing:-0.4 }}>StockChef</span>
        </div>
        <div style={{ margin:'auto 0' }}>
          <div style={{ display:'inline-flex', alignItems:'center', padding:'4px 12px', borderRadius:100, background:'rgba(255,208,47,0.12)', border:'1px solid rgba(255,208,47,0.2)', fontSize:11, fontWeight:600, color:'rgba(255,208,47,0.8)', marginBottom:24, letterSpacing:0.5 }}>RESTAURANT INVENTORY</div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(28px,3vw,46px)', fontWeight:800, color:'#fff', letterSpacing:-1.5, lineHeight:1.05, marginBottom:16 }}>Control your kitchen,<br/>control your costs.</h1>
          <p style={{ color:'rgba(255,255,255,0.4)', fontSize:15, lineHeight:1.7, maxWidth:340, marginBottom:36 }}>Real-time stock tracking, supplier management, low-stock alerts, and revenue reports — built for restaurants.</p>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {['Live ingredient tracking with reorder alerts','Purchase order workflow with auto stock update','Sales recording with automatic stock deduction','Revenue & stock value reports'].map(f => (
              <div key={f} style={{ display:'flex', alignItems:'center', gap:10, fontSize:13, color:'rgba(255,255,255,0.55)' }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--yellow)', flexShrink:0 }}/>{f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT — form panel */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'48px 32px', background:'var(--gray-50)' }}>
        <div style={{ width:'100%', maxWidth:400, background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:'40px 36px', boxShadow:'var(--shadow)', animation:'fadeUp 0.5s ease both' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:800, letterSpacing:-0.8, marginBottom:4 }}>Welcome back</h2>
          <p style={{ fontSize:14, color:'var(--gray-400)', marginBottom:28 }}>Sign in to your restaurant account</p>
          {error && <div style={{ background:'#FFF5F5', border:'1px solid #FFCDD2', color:'var(--red)', borderRadius:'var(--radius-sm)', padding:'10px 14px', fontSize:13, marginBottom:20 }}>{error}</div>}
          <form onSubmit={handle} style={{ display:'flex', flexDirection:'column', gap:18 }}>
            <Field label="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="chef@restaurant.com" required />
            <div style={{ position:'relative' }}>
              <Field label="Password" type={showPw?'text':'password'} value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="••••••••" required style={{ paddingRight:40 }}/>
              <button type="button" onClick={()=>setShowPw(!showPw)} style={{ position:'absolute', right:12, bottom:10, color:'var(--gray-400)', display:'flex' }}>{showPw?<EyeOff size={15}/>:<Eye size={15}/>}</button>
            </div>
            <Btn type="submit" loading={loading} style={{ width:'100%', justifyContent:'center', marginTop:4, padding:'11px' }}>Sign in <ArrowRight size={15}/></Btn>
          </form>
          <p style={{ textAlign:'center', fontSize:13, color:'var(--gray-600)', marginTop:20 }}>No account? <Link to="/register" style={{ color:'var(--black)', fontWeight:600, textDecoration:'underline' }}>Register here</Link></p>
        </div>
      </div>
      <style>{`@media(max-width:768px){div[style*="grid-template-columns"]{grid-template-columns:1fr!important} div[style*="background:var(--black)"]{display:none!important}}`}</style>
    </div>
  );
}
