import React, { ReactNode, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Truck, ShoppingCart,
  ArrowRightLeft, BarChart2, Tag, LogOut,
  TrendingUp, Menu, ChefHat
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { to:'/dashboard', icon:LayoutDashboard, label:'Dashboard' },
  { to:'/items',     icon:Package,         label:'Inventory' },
  { to:'/suppliers', icon:Truck,           label:'Suppliers' },
  { to:'/orders',    icon:ShoppingCart,    label:'Purchase Orders' },
  { to:'/movements', icon:ArrowRightLeft,  label:'Stock Movements' },
  { to:'/sales',     icon:TrendingUp,      label:'Sales' },
  { to:'/reports',   icon:BarChart2,       label:'Reports' },
  { to:'/categories',icon:Tag,            label:'Categories' },
];

const SidebarContent = ({ onNav }: { onNav?: () => void }) => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const nav = isAdmin ? NAV : NAV.filter(n => n.label !== 'Categories');

  return (
    <aside style={{ width:'var(--sidebar-w)', background:'var(--black)', display:'flex', flexDirection:'column', height:'100vh' }}>
      {/* Logo */}
      <div style={{ padding:'18px 16px 16px', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:9 }}>
          <div style={{ width:32, height:32, background:'var(--yellow)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <ChefHat size={16} color="#000"/>
          </div>
          <div>
            <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:15, color:'#fff', letterSpacing:-0.4, lineHeight:1 }}>StockChef</div>
            <div style={{ fontSize:10, color:'rgba(255,255,255,0.35)', textTransform:'capitalize', marginTop:1 }}>{user?.role} account</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:'10px 8px', display:'flex', flexDirection:'column', gap:1, overflowY:'auto' }}>
        {nav.map(({ to, icon:Icon, label }) => (
          <NavLink key={to} to={to} onClick={onNav} style={({ isActive }) => ({
            display:'flex', alignItems:'center', gap:9, padding:'8px 12px',
            borderRadius:'var(--radius-sm)', fontSize:13, fontWeight:500,
            color: isActive ? '#000' : 'rgba(255,255,255,0.48)',
            background: isActive ? 'var(--yellow)' : 'transparent',
            transition:'background 0.15s, color 0.15s', textDecoration:'none',
          })}>
            <Icon size={15}/>{label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding:'10px 8px', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'8px 10px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:9, overflow:'hidden' }}>
            <div style={{ width:28, height:28, borderRadius:'50%', background:'rgba(255,255,255,0.1)', color:'rgba(255,255,255,0.7)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, flexShrink:0 }}>
              {(user?.name || user?.email || '?')[0].toUpperCase()}
            </div>
            <div style={{ overflow:'hidden' }}>
              <div style={{ fontSize:12, fontWeight:500, color:'rgba(255,255,255,0.75)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', maxWidth:130 }}>{user?.name || user?.email}</div>
              <div style={{ fontSize:10, color:'rgba(255,255,255,0.3)' }}>{user?.email}</div>
            </div>
          </div>
          <button onClick={() => { logout(); navigate('/login'); }} title="Sign out" style={{ padding:6, color:'rgba(255,255,255,0.3)', borderRadius:6, display:'flex', transition:'color 0.15s' }} onMouseEnter={e=>(e.currentTarget.style.color='rgba(255,255,255,0.8)')} onMouseLeave={e=>(e.currentTarget.style.color='rgba(255,255,255,0.3)')}>
            <LogOut size={14}/>
          </button>
        </div>
      </div>
    </aside>
  );
};

export const Layout = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>
      {/* Desktop */}
      <div style={{ display:'none' }} className="sc-desktop">{<SidebarContent/>}</div>

      {/* Mobile overlay */}
      {open && (
        <div style={{ position:'fixed', inset:0, zIndex:300, display:'flex' }}>
          <div onClick={() => setOpen(false)} style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.5)' }}/>
          <div style={{ position:'relative', zIndex:1 }}><SidebarContent onNav={() => setOpen(false)}/></div>
        </div>
      )}

      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
        {/* Mobile topbar */}
        <div className="sc-topbar" style={{ display:'none', alignItems:'center', gap:12, padding:'12px 16px', background:'var(--black)', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
          <button onClick={() => setOpen(true)} style={{ color:'rgba(255,255,255,0.7)', display:'flex' }}><Menu size={20}/></button>
          <div style={{ fontFamily:'var(--font-display)', fontWeight:800, color:'#fff', fontSize:15, letterSpacing:-0.4 }}>StockChef</div>
        </div>

        <main style={{ flex:1, padding:'28px 32px', overflowY:'auto', maxWidth:1280 }}>{children}</main>
      </div>

      <style>{`
        @media(min-width:768px){.sc-desktop{display:flex!important}.sc-topbar{display:none!important}}
        @media(max-width:767px){.sc-topbar{display:flex!important} main{padding:20px 16px!important}}
      `}</style>
    </div>
  );
};
