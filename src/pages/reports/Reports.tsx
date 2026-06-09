import React, { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { reportsApi } from '../../api';
import { Item } from '../../types';

const COLORS = ['#1B4332','#40916C','#74C69D','#F59E0B','#D97706','#92400E','#2D6A4F','#B7E4C7'];

export default function Reports() {
  const [revenue, setRevenue] = useState<any[]>([]);
  const [topItems, setTopItems] = useState<any[]>([]);
  const [stockByCat, setStockByCat] = useState<any[]>([]);
  const [lowStock, setLowStock] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      reportsApi.getRevenue(30),
      reportsApi.getTopItems(),
      reportsApi.getStockByCategory(),
      reportsApi.getLowStock(),
    ]).then(([r, t, s, l]) => {
      setRevenue(r.map((d: any) => ({ ...d, revenue: parseFloat(d.revenue) })));
      setTopItems(t.map((d: any) => ({ ...d, totalMoved: parseFloat(d.totalMoved) })));
      setStockByCat(s.map((d: any) => ({ ...d, value: parseFloat(d.value) })));
      setLowStock(l);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:300, color:'var(--gray-400)', fontSize:14 }}>Loading reports...</div>;

  const Section = ({ title, sub, children }: any) => (
    <div style={{ background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:24, marginBottom:20 }}>
      <div style={{ marginBottom:20 }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:17, fontWeight:700, letterSpacing:-0.3 }}>{title}</h2>
        {sub && <p style={{ fontSize:12, color:'var(--gray-400)', marginTop:2 }}>{sub}</p>}
      </div>
      {children}
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:800, letterSpacing:-0.5 }}>Reports</h1>
        <p style={{ fontSize:13, color:'var(--gray-400)' }}>Analytics and inventory insights</p>
      </div>

      {/* Revenue Chart */}
      <Section title="Revenue — Last 30 Days" sub="Daily sales totals">
        {revenue.length === 0
          ? <div style={{ height:200, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--gray-400)', fontSize:14 }}>No sales data yet — record your first sale to see revenue here.</div>
          : <ResponsiveContainer width="100%" height={220}>
              <LineChart data={revenue} margin={{ top:4, right:8, bottom:0, left:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
                <XAxis dataKey="date" tick={{ fontSize:11, fill:'var(--gray-400)' }} tickLine={false} />
                <YAxis tick={{ fontSize:11, fill:'var(--gray-400)' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip formatter={(v: any) => [`$${Number(v).toFixed(2)}`, 'Revenue']} labelStyle={{ fontSize:12 }} contentStyle={{ borderRadius:8, border:'1px solid var(--gray-200)', fontSize:12 }} />
                <Line type="monotone" dataKey="revenue" stroke="var(--green-700)" strokeWidth={2.5} dot={false} activeDot={{ r:4 }} />
              </LineChart>
            </ResponsiveContainer>
        }
      </Section>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:20 }}>
        {/* Top Items */}
        <Section title="Top Moving Items" sub="Most units consumed / sold">
          {topItems.length === 0
            ? <div style={{ height:200, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--gray-400)', fontSize:14 }}>No movement data yet.</div>
            : <ResponsiveContainer width="100%" height={220}>
                <BarChart data={topItems.slice(0,8)} layout="vertical" margin={{ top:0, right:8, left:60, bottom:0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize:11, fill:'var(--gray-400)' }} tickLine={false} axisLine={false} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize:11, fill:'var(--gray-600)' }} tickLine={false} axisLine={false} width={55} />
                  <Tooltip contentStyle={{ borderRadius:8, border:'1px solid var(--gray-200)', fontSize:12 }} />
                  <Bar dataKey="totalMoved" fill="var(--green-700)" radius={[0,4,4,0]} />
                </BarChart>
              </ResponsiveContainer>
          }
        </Section>

        {/* Stock Value by Category */}
        <Section title="Stock Value by Category" sub="Inventory cost distribution">
          {stockByCat.length === 0
            ? <div style={{ height:220, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--gray-400)', fontSize:14 }}>No categorized items yet.</div>
            : <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={stockByCat} dataKey="value" nameKey="category" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                    {stockByCat.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v: any) => [`$${Number(v).toFixed(2)}`, 'Value']} contentStyle={{ borderRadius:8, border:'1px solid var(--gray-200)', fontSize:12 }} />
                </PieChart>
              </ResponsiveContainer>
          }
        </Section>
      </div>

      {/* Low Stock Table */}
      <Section title="Low Stock Items" sub="Items at or below reorder point — order now">
        {lowStock.length === 0
          ? <div style={{ padding:'24px 0', textAlign:'center', color:'var(--green-700)', fontSize:14, fontWeight:500 }}>✓ All items are sufficiently stocked</div>
          : <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead><tr style={{ borderBottom:'1px solid var(--gray-200)' }}>
                {['Item','SKU','Category','Current Stock','Reorder At','Supplier'].map(h => <th key={h} style={{ padding:'8px 12px', textAlign:'left', fontSize:12, fontWeight:600, color:'var(--gray-600)' }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {lowStock.map(item => (
                  <tr key={item.id} style={{ borderBottom:'1px solid var(--gray-100)', background: Number(item.quantity) === 0 ? 'var(--red-light)' : '' }}>
                    <td style={{ padding:'10px 12px', fontWeight:600, fontSize:13 }}>{item.name}</td>
                    <td style={{ padding:'10px 12px', fontSize:12, color:'var(--gray-400)', fontFamily:'monospace' }}>{item.sku}</td>
                    <td style={{ padding:'10px 12px', fontSize:12 }}>{item.category?.name || '—'}</td>
                    <td style={{ padding:'10px 12px', fontWeight:700, fontSize:13, color:'var(--red)' }}>{item.quantity} {item.unit}</td>
                    <td style={{ padding:'10px 12px', fontSize:12, color:'var(--gray-600)' }}>{item.minQuantity} {item.unit}</td>
                    <td style={{ padding:'10px 12px', fontSize:12 }}>{item.supplier?.name || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
        }
      </Section>
    </div>
  );
}
