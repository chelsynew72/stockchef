import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Package, AlertTriangle, ShoppingCart, BarChart2, ArrowRightLeft, Truck, ChefHat, TrendingUp, Shield } from 'lucide-react';

const features = [
  { icon:<Package size={20}/>, title:'Real-Time Inventory', desc:'Track every ingredient and product with live stock counts, SKUs, and unit-level precision.' },
  { icon:<AlertTriangle size={20}/>, title:'Low Stock Alerts', desc:'Automatic BullMQ alerts fire the moment stock drops below your reorder point. Never run out mid-service.' },
  { icon:<ShoppingCart size={20}/>, title:'Purchase Orders', desc:'Create orders, send to suppliers, and receive deliveries — stock updates automatically on receive.' },
  { icon:<ArrowRightLeft size={20}/>, title:'Audit Trail', desc:'Every stock movement logged with type, quantity, reason, reference and the user who made it.' },
  { icon:<TrendingUp size={20}/>, title:'Sales Tracking', desc:'Record sales, auto-deduct stock, and track revenue day by day with built-in reports.' },
  { icon:<BarChart2 size={20}/>, title:'Analytics & Reports', desc:'Revenue charts, top moving items, stock value by category, and low-stock summaries.' },
  { icon:<Truck size={20}/>, title:'Supplier Management', desc:'Manage all your supplier contacts in one place and link them to items and purchase orders.' },
  { icon:<Shield size={20}/>, title:'3-Role Access Control', desc:'Admin, Staff, and Supplier roles — each with exactly the permissions they need, nothing more.' },
];

const roles = [
  { role:'Admin', color:'var(--green-800)', bg:'var(--green-100)', can:['Full CRUD on all data','Create purchase orders','Manage users & suppliers','Access all reports'] },
  { role:'Staff', color:'#92400E', bg:'#FEF3C7', can:['Record sales','Log stock movements','View inventory & suppliers','View reports'] },
  { role:'Supplier', color:'#1D4ED8', bg:'#DBEAFE', can:['View their own orders','Track order status','Limited read access','No stock modifications'] },
];

export default function Landing() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('vis', e.isIntersecting)), { threshold:0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ fontFamily:'var(--font-body)', background:'var(--gray-50)', color:'var(--gray-900)' }}>
      <style>{`
        .reveal{opacity:0;transform:translateY(20px);transition:opacity 0.6s,transform 0.6s}
        .reveal.vis{opacity:1;transform:none}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        .nav-link{font-size:14px;color:var(--gray-600);transition:color 0.2s}
        .nav-link:hover{color:var(--gray-900)}
        .feat-card{background:var(--white);border:1px solid var(--gray-200);border-radius:var(--radius);padding:28px;transition:box-shadow 0.2s,transform 0.2s}
        .feat-card:hover{box-shadow:var(--shadow-lg);transform:translateY(-2px)}
      `}</style>

      {/* NAV */}
      <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, background:'rgba(248,250,248,0.88)', backdropFilter:'blur(14px)', borderBottom:'1px solid var(--gray-200)' }}>
        <div style={{ maxWidth:1160, margin:'0 auto', padding:'0 32px', height:58, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:32, height:32, background:'var(--green-800)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}><ChefHat size={16} color="#fff"/></div>
            <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:17, letterSpacing:-0.4 }}>StockChef</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:24 }}>
            <a href="#features" className="nav-link">Features</a>
            <a href="#roles" className="nav-link">Roles</a>
            <Link to="/login" style={{ fontSize:14, fontWeight:500, padding:'7px 16px', borderRadius:'var(--radius-sm)', border:'1.5px solid var(--gray-200)', background:'var(--white)', color:'var(--gray-800)', transition:'border-color 0.2s' }}>Sign in</Link>
            <Link to="/register" style={{ fontSize:14, fontWeight:600, padding:'7px 18px', borderRadius:'var(--radius-sm)', background:'var(--green-800)', color:'#fff', transition:'opacity 0.2s' }}>Get started</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'120px 32px 80px', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(27,67,50,0.07) 0%, transparent 70%)', pointerEvents:'none' }} />
        <div style={{ display:'inline-flex', alignItems:'center', padding:'5px 14px', borderRadius:100, background:'var(--white)', border:'1px solid var(--gray-200)', fontSize:12, fontWeight:500, color:'var(--gray-600)', marginBottom:32, letterSpacing:0.3, animation:'fadeUp 0.5s ease both' }}>
          🍽️ Restaurant & Food & Beverage Inventory
        </div>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(44px,7vw,86px)', fontWeight:800, lineHeight:1.0, letterSpacing:-3, marginBottom:28, animation:'fadeUp 0.6s 0.05s ease both' }}>
          Inventory that runs<br/>
          <span style={{ background:'var(--green-800)', color:'var(--white)', padding:'0 12px 6px', borderRadius:8, display:'inline-block', marginTop:6 }}>as fast as your kitchen.</span>
        </h1>
        <p style={{ fontSize:18, color:'var(--gray-600)', lineHeight:1.7, maxWidth:560, marginBottom:40, animation:'fadeUp 0.6s 0.1s ease both' }}>
          Track ingredients, automate reorder alerts, manage suppliers and purchase orders, record sales, and get live reports — all in one place.
        </p>
        <div style={{ display:'flex', gap:12, marginBottom:80, animation:'fadeUp 0.6s 0.15s ease both' }}>
          <Link to="/register" style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'12px 26px', borderRadius:'var(--radius-sm)', background:'var(--green-800)', color:'#fff', fontWeight:600, fontSize:15, transition:'opacity 0.2s' }}>
            Start free <ArrowRight size={16}/>
          </Link>
          <Link to="/login" style={{ display:'inline-flex', alignItems:'center', padding:'12px 26px', borderRadius:'var(--radius-sm)', background:'var(--white)', color:'var(--gray-900)', border:'1.5px solid var(--gray-200)', fontWeight:500, fontSize:15 }}>
            Sign in
          </Link>
        </div>

        {/* HERO VISUAL */}
        <div style={{ position:'relative', animation:'fadeUp 0.7s 0.2s ease both', maxWidth:700, width:'100%' }}>
          <div style={{ background:'var(--green-900)', borderRadius:'var(--radius)', border:'1px solid rgba(255,255,255,0.06)', boxShadow:'var(--shadow-lg)', padding:24, textAlign:'left' }}>
            <div style={{ display:'flex', gap:6, marginBottom:16 }}>
              {['#FF5F57','#FEBC2E','#28C840'].map((c,i) => <div key={i} style={{ width:10, height:10, borderRadius:'50%', background:c }}/>)}
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
              {[{label:'Total Items',val:'248',color:'var(--green-400)'},{label:'Low Stock',val:'7',color:'#FBBF24'},{label:'This Month',val:'$12,480',color:'var(--green-400)'}].map(s => (
                <div key={s.label} style={{ background:'rgba(255,255,255,0.05)', borderRadius:8, padding:16 }}>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)', marginBottom:6 }}>{s.label}</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:800, color:s.color }}>{s.val}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop:14, background:'rgba(255,255,255,0.04)', borderRadius:8, padding:14, display:'flex', flexDirection:'column', gap:8 }}>
              {[{name:'Chicken Breast',qty:'2.3 kg',min:'5 kg',alert:true},{name:'Olive Oil',qty:'4 L',min:'2 L',alert:false},{name:'Tomatoes',qty:'1.1 kg',min:'3 kg',alert:true}].map(item => (
                <div key={item.name} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:13, color:'rgba(255,255,255,0.7)' }}>{item.name}</span>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <span style={{ fontSize:13, fontWeight:600, color: item.alert ? '#FBBF24' : 'var(--green-400)' }}>{item.qty}</span>
                    {item.alert && <span style={{ fontSize:10, background:'rgba(245,158,11,0.2)', color:'#FBBF24', padding:'2px 7px', borderRadius:100, fontWeight:600 }}>LOW</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position:'absolute', top:-14, right:-32, background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:100, padding:'6px 14px', fontSize:12, fontWeight:500, boxShadow:'var(--shadow)', whiteSpace:'nowrap', animation:'float 3s ease-in-out infinite' }}>🔴 Low stock alert sent</div>
          <div style={{ position:'absolute', bottom:24, left:-40, background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:100, padding:'6px 14px', fontSize:12, fontWeight:500, boxShadow:'var(--shadow)', whiteSpace:'nowrap', animation:'float 3s 0.8s ease-in-out infinite' }}>✓ PO-00012 stock updated</div>
        </div>
      </section>

      {/* STATS BAND */}
      <div style={{ background:'var(--green-800)', display:'grid', gridTemplateColumns:'repeat(4,1fr)', borderTop:'1px solid rgba(255,255,255,0.08)', borderBottom:'1px solid rgba(255,255,255,0.08)' }}>
        {[['3','User roles'],['6+','Core modules'],['100%','Audit trail'],['Live','Stock alerts']].map(([v,l]) => (
          <div key={l} className="reveal" style={{ padding:'36px 24px', textAlign:'center', borderRight:'1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontFamily:'var(--font-display)', fontSize:36, fontWeight:800, color:'#fff', letterSpacing:-1 }}>{v}</div>
            <div style={{ fontSize:13, color:'rgba(255,255,255,0.5)', marginTop:4 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section id="features" style={{ maxWidth:1160, margin:'0 auto', padding:'90px 32px' }}>
        <div style={{ textAlign:'center', marginBottom:56 }}>
          <div className="reveal" style={{ display:'inline-block', fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--gray-400)', marginBottom:14 }}>Everything you need</div>
          <h2 className="reveal" style={{ fontFamily:'var(--font-display)', fontSize:'clamp(28px,4vw,48px)', fontWeight:800, letterSpacing:-1.5, lineHeight:1.1 }}>Built for the demands<br/>of a real kitchen.</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap:16 }}>
          {features.map((f,i) => (
            <div key={f.title} className="feat-card reveal" style={{ animationDelay:`${i*0.07}s` }}>
              <div style={{ width:40, height:40, borderRadius:10, background:'var(--green-100)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--green-800)', marginBottom:16 }}>{f.icon}</div>
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:15, fontWeight:700, marginBottom:8, letterSpacing:-0.2 }}>{f.title}</h3>
              <p style={{ fontSize:14, color:'var(--gray-600)', lineHeight:1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROLES */}
      <section id="roles" style={{ background:'var(--white)', borderTop:'1px solid var(--gray-200)', borderBottom:'1px solid var(--gray-200)', padding:'80px 32px' }}>
        <div style={{ maxWidth:1000, margin:'0 auto', textAlign:'center' }}>
          <div className="reveal" style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--gray-400)', marginBottom:14 }}>Role-based access</div>
          <h2 className="reveal" style={{ fontFamily:'var(--font-display)', fontSize:'clamp(26px,4vw,44px)', fontWeight:800, letterSpacing:-1.5, lineHeight:1.1, marginBottom:48 }}>The right access<br/>for every person.</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
            {roles.map(r => (
              <div key={r.role} className="reveal" style={{ background:'var(--gray-50)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:28, textAlign:'left' }}>
                <div style={{ display:'inline-flex', padding:'4px 14px', borderRadius:100, background:r.bg, color:r.color, fontSize:12, fontWeight:700, marginBottom:20 }}>{r.role}</div>
                <ul style={{ display:'flex', flexDirection:'column', gap:10, listStyle:'none' }}>
                  {r.can.map(c => <li key={c} style={{ fontSize:13, color:'var(--gray-700)', display:'flex', gap:8 }}><span style={{ color:r.color, flexShrink:0 }}>✓</span>{c}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background:'var(--green-900)', padding:'80px 32px', textAlign:'center' }}>
        <h2 className="reveal" style={{ fontFamily:'var(--font-display)', fontSize:'clamp(28px,4vw,48px)', fontWeight:800, color:'#fff', letterSpacing:-1.5, marginBottom:12 }}>Ready to take control<br/>of your kitchen stock?</h2>
        <p className="reveal" style={{ color:'rgba(255,255,255,0.45)', marginBottom:36, fontSize:16 }}>Set up your restaurant inventory in minutes.</p>
        <Link to="/register" style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'13px 28px', borderRadius:'var(--radius-sm)', background:'var(--amber)', color:'var(--gray-900)', fontWeight:700, fontSize:15, transition:'opacity 0.2s' }}>
          Create free account <ArrowRight size={16}/>
        </Link>
      </section>

      {/* FOOTER */}
      <footer style={{ background:'var(--green-900)', borderTop:'1px solid rgba(255,255,255,0.07)', padding:'20px 32px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ width:24, height:24, background:'var(--amber)', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center' }}><ChefHat size={13} color="#000"/></div>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:14, color:'rgba(255,255,255,0.7)' }}>StockChef</span>
        </div>
        <span style={{ fontSize:12, color:'rgba(255,255,255,0.25)' }}>Built with NestJS · PostgreSQL · Redis · BullMQ · React</span>
      </footer>
    </div>
  );
}
