import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChefHat, ArrowRight, CheckCircle } from 'lucide-react';
import { authApi } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { Btn } from '../../components/ui/Btn';
import { Field, SelectField } from '../../components/ui/Field';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'staff' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const strength = (() => {
    const p = form.password;
    if (!p) return 0; if (p.length < 6) return 1; if (p.length < 8) return 2;
    return /[A-Z]/.test(p) && /[0-9]/.test(p) ? 4 : 3;
  })();
  const strengthLabel = ['','Weak','Fair','Good','Strong'][strength];
  const strengthColor = ['','var(--red)','#F57C00','var(--amber)','var(--green)'][strength];

  const handle = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError('');
    try {
      await authApi.register(form);
      const r = await authApi.login({ email:form.email, password:form.password });
      login(r.accessToken, form.name); navigate('/dashboard');
    } catch (err:any) { const m=err.response?.data?.message; setError(Array.isArray(m)?m[0]:m||'Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', display:'grid', gridTemplateColumns:'1fr 1fr' }}>
      {/* LEFT */}
      <div style={{ background:'var(--black)', padding:'40px 48px', display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:-150, left:-80, width:480, height:480, background:'radial-gradient(circle, rgba(255,208,47,0.12) 0%, transparent 65%)', pointerEvents:'none' }}/>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:34, height:34, background:'var(--yellow)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}><ChefHat size={17} color="#000"/></div>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:17, color:'#fff', letterSpacing:-0.4 }}>StockChef</span>
        </div>
        <div style={{ margin:'auto 0' }}>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(26px,3vw,42px)', fontWeight:800, color:'#fff', letterSpacing:-1.5, lineHeight:1.05, marginBottom:16 }}>Everything wired,<br/>nothing to configure.</h1>
          <p style={{ color:'rgba(255,255,255,0.4)', fontSize:15, lineHeight:1.7, maxWidth:340, marginBottom:32 }}>Create an account and start managing your restaurant inventory in minutes.</p>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {['Automatic low-stock alerts via BullMQ queue','Purchase order → receive → stock auto-updated','Sales deduct stock in real-time with full audit trail','Revenue and stock value reports ready out of the box'].map(f => (
              <div key={f} style={{ display:'flex', alignItems:'flex-start', gap:10, fontSize:13, color:'rgba(255,255,255,0.55)' }}>
                <CheckCircle size={14} color="var(--yellow)" style={{ flexShrink:0, marginTop:2 }}/>{f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'48px 32px', background:'var(--gray-50)' }}>
        <div style={{ width:'100%', maxWidth:420, background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:'40px 36px', boxShadow:'var(--shadow)', animation:'fadeUp 0.5s ease both' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800, letterSpacing:-0.8, marginBottom:4 }}>Create account</h2>
          <p style={{ fontSize:14, color:'var(--gray-400)', marginBottom:28 }}>Free to use. No credit card needed.</p>
          {error && <div style={{ background:'#FFF5F5', border:'1px solid #FFCDD2', color:'var(--red)', borderRadius:'var(--radius-sm)', padding:'10px 14px', fontSize:13, marginBottom:20 }}>{error}</div>}
          <form onSubmit={handle} style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <Field label="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Head Chef" required />
            <Field label="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="chef@restaurant.com" required />
            <div>
              <Field label="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Min 8 characters" required minLength={8}/>
              {form.password.length > 0 && (
                <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:6 }}>
                  <div style={{ display:'flex', gap:3, flex:1 }}>
                    {[1,2,3,4].map(i => <div key={i} style={{ height:3, flex:1, borderRadius:2, background:i<=strength?strengthColor:'var(--gray-200)', transition:'background 0.3s' }}/>)}
                  </div>
                  <span style={{ fontSize:11, fontWeight:600, color:strengthColor, minWidth:40 }}>{strengthLabel}</span>
                </div>
              )}
            </div>
            <SelectField label="Role" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
              <option value="admin">Admin (Owner / Manager)</option>
              <option value="staff">Staff (Kitchen / Floor)</option>
              <option value="supplier">Supplier</option>
            </SelectField>
            <Btn type="submit" loading={loading} style={{ width:'100%', justifyContent:'center', marginTop:4, padding:'11px' }}>Create account <ArrowRight size={15}/></Btn>
          </form>
          <p style={{ textAlign:'center', fontSize:13, color:'var(--gray-600)', marginTop:20 }}>Already have an account? <Link to="/login" style={{ color:'var(--black)', fontWeight:600, textDecoration:'underline' }}>Sign in</Link></p>
        </div>
      </div>
      <style>{`@media(max-width:768px){div[style*="grid-template-columns"]{grid-template-columns:1fr!important} div[style*="background:var(--black)"]{display:none!important}}`}</style>
    </div>
  );
}
