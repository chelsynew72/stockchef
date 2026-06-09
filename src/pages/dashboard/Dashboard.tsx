import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, AlertTriangle, ShoppingCart, DollarSign, TrendingUp, ArrowRight, RefreshCw } from 'lucide-react';
import { reportsApi } from '../../api';
import { DashboardStats, Item } from '../../types';

const StatCard = ({ label, value, sub, icon, accent, to }: any) => (
  <Link to={to} style={{ background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:'22px 24px', display:'flex', flexDirection:'column', gap:14, textDecoration:'none', transition:'box-shadow 0.2s,transform 0.2s' }}
    onMouseEnter={e=>{(e.currentTarget as any).style.boxShadow='var(--shadow-lg)';(e.currentTarget as any).style.transform='translateY(-1px)'}}
    onMouseLeave={e=>{(e.currentTarget as any).style.boxShadow='none';(e.currentTarget as any).style.transform='none'}}>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
      <div style={{ width:38, height:38, borderRadius:'var(--radius-sm)', background:accent==='yellow'?'var(--yellow)':accent==='red'?'#FFF5F5':'var(--gray-100)', display:'flex', alignItems:'center', justifyContent:'center', color:accent==='red'?'var(--red)':'var(--black)' }}>{icon}</div>
      <ArrowRight size={14} color="var(--gray-400)"/>
    </div>
    <div>
      <div style={{ fontFamily:'var(--font-display)', fontSize:30, fontWeight:800, letterSpacing:-0.5, lineHeight:1 }}>{value}</div>
      <div style={{ fontSize:13, fontWeight:500, color:'var(--gray-600)', marginTop:4 }}>{label}</div>
      {sub && <div style={{ fontSize:12, color:'var(--gray-400)', marginTop:2 }}>{sub}</div>}
    </div>
  </Link>
);

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats|null>(null);
  const [lowStock, setLowStock] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    Promise.all([reportsApi.getDashboard(), reportsApi.getLowStock()])
      .then(([s,ls]) => { setStats(s); setLowStock(ls.slice(0,6)); })
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const fmt = (n: number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24 }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:800, letterSpacing:-0.8 }}>Dashboard</h1>
          <p style={{ fontSize:13, color:'var(--gray-400)', marginTop:3 }}>Restaurant inventory overview</p>
        </div>
        <button onClick={load} disabled={loading} style={{ padding:'8px 14px', background:'var(--white)', border:'1.5px solid var(--gray-200)', borderRadius:'var(--radius-sm)', display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:500, color:'var(--gray-600)', cursor:'pointer' }}>
          <RefreshCw size={13} style={{ animation:loading?'spin 0.8s linear infinite':'' }}/> Refresh
        </button>
      </div>

      {loading ? (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:16, marginBottom:28 }}>
          {Array(6).fill(0).map((_,i) => <div key={i} style={{ height:130, background:'var(--gray-100)', borderRadius:'var(--radius)', animation:'pulse 1.4s ease-in-out infinite' }}/>)}
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:16, marginBottom:28 }}>
          <StatCard label="Total Items" value={stats?.totalItems??0} sub="Active ingredients" icon={<Package size={17}/>} accent="default" to="/items"/>
          <StatCard label="Low Stock" value={stats?.lowStockItems??0} sub="Need reordering" icon={<AlertTriangle size={17}/>} accent={stats?.lowStockItems?'red':'default'} to="/items?lowStock=true"/>
          <StatCard label="Pending Orders" value={stats?.pendingOrders??0} sub="Awaiting delivery" icon={<ShoppingCart size={17}/>} accent="yellow" to="/orders"/>
          <StatCard label="Stock Value" value={fmt(stats?.stockValue??0)} sub="Total inventory cost" icon={<DollarSign size={17}/>} accent="default" to="/reports"/>
          <StatCard label="Today's Revenue" value={fmt(stats?.revenueToday??0)} sub="Sales recorded today" icon={<TrendingUp size={17}/>} accent="yellow" to="/sales"/>
          <StatCard label="Monthly Revenue" value={fmt(stats?.revenueThisMonth??0)} sub="This month total" icon={<TrendingUp size={17}/>} accent="default" to="/reports"/>
        </div>
      )}

      {lowStock.length > 0 && (
        <div style={{ background:'var(--white)', border:'1.5px solid #FFCDD2', borderRadius:'var(--radius)', padding:24 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <AlertTriangle size={15} color="var(--red)"/>
              <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:15, color:'var(--red)' }}>Low Stock Alerts</span>
              <span style={{ fontSize:12, background:'var(--red)', color:'#fff', padding:'1px 8px', borderRadius:100, fontWeight:600 }}>{lowStock.length}</span>
            </div>
            <Link to="/items?lowStock=true" style={{ fontSize:13, color:'var(--black)', fontWeight:600, display:'flex', alignItems:'center', gap:4 }}>View all <ArrowRight size={13}/></Link>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:10 }}>
            {lowStock.map(item => (
              <div key={item.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', background:'#FFF5F5', borderRadius:'var(--radius-sm)', border:'1px solid #FFCDD2' }}>
                <div>
                  <div style={{ fontWeight:600, fontSize:13 }}>{item.name}</div>
                  <div style={{ fontSize:11, color:'var(--gray-600)' }}>{item.sku} · {item.category?.name||'Uncategorized'}</div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontSize:13, fontWeight:800, color:'var(--red)' }}>{item.quantity} {item.unit}</div>
                  <div style={{ fontSize:11, color:'var(--gray-400)' }}>min {item.minQuantity}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
