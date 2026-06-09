import React, { useEffect, useState, useCallback } from 'react';
import { Plus, TrendingUp, XCircle } from 'lucide-react';
import { salesApi, itemsApi } from '../../api';
import { Sale, Item } from '../../types';
import { Btn } from '../../components/ui/Btn';
import { Modal } from '../../components/ui/Modal';
import { Field, SelectField } from '../../components/ui/Field';
import { Toast } from '../../components/ui/Toast';

export default function Sales() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<any>({ notes:'', items:[{ itemId:'', quantity:1, unitPrice:0 }] });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{msg:string;type:'success'|'error'}|null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await salesApi.getAll();
    setSales(res.data); setTotal(res.meta.total); setLoading(false);
  }, []);

  useEffect(() => { fetch(); itemsApi.getAll({ limit:200 }).then(r => setItems(r.data)); }, [fetch]);

  const updateLine = (i:number, f:string, v:any) => { const ls=[...form.items]; ls[i]={...ls[i],[f]:v}; setForm({...form,items:ls}); };
  const autoPrice = (i:number, itemId:string) => { const it=items.find(x=>x.id===itemId); if(it) updateLine(i,'unitPrice',it.sellingPrice); };

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try { await salesApi.create({ ...form, items:form.items.map((l:any)=>({...l,quantity:Number(l.quantity),unitPrice:Number(l.unitPrice)})) }); setToast({msg:'Sale recorded — stock deducted',type:'success'}); setModal(false); fetch(); }
    catch (err:any) { setToast({msg:err.response?.data?.message||'Error',type:'error'}); }
    finally { setSaving(false); }
  };

  const saleTotal = form.items.reduce((s:number, l:any) => s + (Number(l.quantity)||0)*(Number(l.unitPrice)||0), 0);

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
        <div><h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:800, letterSpacing:-0.5 }}>Sales</h1><p style={{ fontSize:13, color:'var(--gray-400)' }}>{total} sales recorded</p></div>
        <Btn onClick={() => { setForm({ notes:'', items:[{itemId:'',quantity:1,unitPrice:0}] }); setModal(true); }}><Plus size={15}/>Record sale</Btn>
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {loading ? <p style={{ color:'var(--gray-400)' }}>Loading...</p>
        : sales.length === 0 ? <div style={{ padding:60, textAlign:'center', color:'var(--gray-400)' }}><TrendingUp size={32} style={{ marginBottom:8, opacity:0.3 }} /><br/>No sales recorded yet</div>
        : sales.map(s => (
          <div key={s.id} style={{ background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:20 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:14, color:'var(--green-800)' }}>${Number(s.totalAmount).toFixed(2)}</div>
                <div style={{ fontSize:12, color:'var(--gray-400)' }}>{new Date(s.createdAt).toLocaleString()} · by {s.createdBy?.name || '—'}</div>
              </div>
              <span style={{ fontSize:12, fontWeight:600, color:'var(--gray-400)', background:'var(--gray-100)', padding:'3px 10px', borderRadius:100 }}>{s.items?.length} items</span>
            </div>
            {s.notes && <div style={{ fontSize:12, color:'var(--gray-500)', fontStyle:'italic', marginBottom:8 }}>{s.notes}</div>}
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {s.items?.map(si => <span key={si.id} style={{ fontSize:11, padding:'3px 10px', background:'var(--gray-100)', borderRadius:100, color:'var(--gray-700)' }}>{si.item?.name} ×{si.quantity}</span>)}
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <Modal title="Record Sale" onClose={() => setModal(false)} width={600}>
          <form onSubmit={save} style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div style={{ background:'var(--gray-50)', borderRadius:'var(--radius-sm)', padding:14 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
                <span style={{ fontSize:13, fontWeight:600 }}>Items Sold</span>
                <Btn size="sm" variant="secondary" type="button" onClick={() => setForm({...form,items:[...form.items,{itemId:'',quantity:1,unitPrice:0}]})}><Plus size={12}/>Add</Btn>
              </div>
              {form.items.map((line:any, i:number) => (
                <div key={i} style={{ display:'grid', gridTemplateColumns:'1fr 70px 90px 28px', gap:8, marginBottom:8, alignItems:'end' }}>
                  <SelectField label={i===0?'Item':''} value={line.itemId} onChange={e => { updateLine(i,'itemId',e.target.value); autoPrice(i,e.target.value); }}>
                    <option value="">Select item...</option>
                    {items.map(it => <option key={it.id} value={it.id}>{it.name} (${it.sellingPrice})</option>)}
                  </SelectField>
                  <Field label={i===0?'Qty':''} type="number" min="0.01" step="0.01" value={line.quantity} onChange={e => updateLine(i,'quantity',e.target.value)} />
                  <Field label={i===0?'Price':''} type="number" min="0" step="0.01" value={line.unitPrice} onChange={e => updateLine(i,'unitPrice',e.target.value)} />
                  <button type="button" onClick={() => setForm({...form,items:form.items.filter((_:any,j:number)=>j!==i)})} style={{ color:'var(--gray-400)', alignSelf:'flex-end', marginBottom:2 }}><XCircle size={16}/></button>
                </div>
              ))}
              <div style={{ textAlign:'right', fontSize:14, fontWeight:700, color:'var(--green-800)', marginTop:8 }}>Total: ${saleTotal.toFixed(2)}</div>
            </div>
            <Field label="Notes (optional)" value={form.notes} onChange={e => setForm({...form,notes:e.target.value})} placeholder="Table number, order ID, etc." />
            <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
              <Btn variant="secondary" type="button" onClick={() => setModal(false)}>Cancel</Btn>
              <Btn type="submit" loading={saving}>Record sale</Btn>
            </div>
          </form>
        </Modal>
      )}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
