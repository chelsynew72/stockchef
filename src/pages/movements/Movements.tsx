import React, { useEffect, useState, useCallback } from 'react';
import { Plus, ArrowUp, ArrowDown, ArrowLeftRight } from 'lucide-react';
import { movementsApi, itemsApi } from '../../api';
import { StockMovement, Item, MovementType } from '../../types';
import { Btn } from '../../components/ui/Btn';
import { Modal } from '../../components/ui/Modal';
import { Field, SelectField } from '../../components/ui/Field';
import { Badge } from '../../components/ui/Badge';
import { Toast } from '../../components/ui/Toast';

const TYPE_ICONS: Record<string, any> = { IN:<ArrowUp size={12}/>, OUT:<ArrowDown size={12}/>, adjustment:<ArrowLeftRight size={12}/> };
const TYPE_COLORS: Record<string, [string,string]> = { IN:['var(--green-700)','var(--green-100)'], OUT:['var(--red)','var(--red-light)'], adjustment:['#92400E','#FEF3C7'] };

export default function Movements() {
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<any>({ type:'IN', quantity:1 });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{msg:string;type:'success'|'error'}|null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await movementsApi.getAll({ page, limit:20 });
    setMovements(res.data); setTotal(res.meta.total); setLoading(false);
  }, [page]);

  useEffect(() => { fetch(); }, [fetch]);
  useEffect(() => { itemsApi.getAll({ limit:200 }).then(r => setItems(r.data)); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try { await movementsApi.create({ ...form, quantity:Number(form.quantity) }); setToast({msg:'Movement recorded',type:'success'}); setModal(false); fetch(); }
    catch (err:any) { setToast({msg:err.response?.data?.message||'Error',type:'error'}); }
    finally { setSaving(false); }
  };

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
        <div><h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:800, letterSpacing:-0.5 }}>Stock Movements</h1><p style={{ fontSize:13, color:'var(--gray-400)' }}>Full audit trail · {total} records</p></div>
        <Btn onClick={() => { setForm({ type:'IN', quantity:1 }); setModal(true); }}><Plus size={15}/>Record movement</Btn>
      </div>

      <div style={{ background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', overflow:'hidden' }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead><tr style={{ background:'var(--gray-50)', borderBottom:'1px solid var(--gray-200)' }}>
            {['Date','Item','Type','Quantity','Reason','Reference','By'].map(h => <th key={h} style={{ padding:'10px 16px', textAlign:'left', fontSize:12, fontWeight:600, color:'var(--gray-600)' }}>{h}</th>)}
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={7} style={{ padding:40, textAlign:'center', color:'var(--gray-400)' }}>Loading...</td></tr>
            : movements.length === 0 ? <tr><td colSpan={7} style={{ padding:40, textAlign:'center', color:'var(--gray-400)' }}>No movements recorded</td></tr>
            : movements.map(m => {
              const [c,bg] = TYPE_COLORS[m.type];
              return (
                <tr key={m.id} style={{ borderBottom:'1px solid var(--gray-100)' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background='var(--gray-50)'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background=''}>
                  <td style={{ padding:'10px 16px', fontSize:12, color:'var(--gray-500)', whiteSpace:'nowrap' }}>{new Date(m.createdAt).toLocaleString()}</td>
                  <td style={{ padding:'10px 16px', fontSize:13, fontWeight:500 }}>{m.item?.name || m.itemId}</td>
                  <td style={{ padding:'10px 16px' }}><Badge label={m.type} color={c} bg={bg} /></td>
                  <td style={{ padding:'10px 16px', fontSize:13, fontWeight:700, color: m.type==='OUT'?'var(--red)':'var(--green-700)' }}>{m.type==='OUT'?'-':'+' }{m.quantity}</td>
                  <td style={{ padding:'10px 16px', fontSize:12, color:'var(--gray-600)' }}>{m.reason || '—'}</td>
                  <td style={{ padding:'10px 16px', fontSize:12, color:'var(--gray-400)', fontFamily:'monospace' }}>{m.reference || '—'}</td>
                  <td style={{ padding:'10px 16px', fontSize:12, color:'var(--gray-500)' }}>{m.createdBy?.name || '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {total > 20 && (
          <div style={{ padding:'12px 16px', borderTop:'1px solid var(--gray-100)', display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontSize:13, color:'var(--gray-400)' }}>Page {page} of {Math.ceil(total/20)}</span>
            <div style={{ display:'flex', gap:8 }}>
              <Btn variant="secondary" size="sm" disabled={page===1} onClick={() => setPage(p=>p-1)}>Previous</Btn>
              <Btn variant="secondary" size="sm" disabled={page>=Math.ceil(total/20)} onClick={() => setPage(p=>p+1)}>Next</Btn>
            </div>
          </div>
        )}
      </div>

      {modal && (
        <Modal title="Record Stock Movement" onClose={() => setModal(false)}>
          <form onSubmit={save} style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <SelectField label="Item" value={form.itemId||''} onChange={e => setForm({...form,itemId:e.target.value})} required>
              <option value="">Select item...</option>
              {items.map(i => <option key={i.id} value={i.id}>{i.name} ({i.quantity} {i.unit})</option>)}
            </SelectField>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <SelectField label="Type" value={form.type} onChange={e => setForm({...form,type:e.target.value})}>
                <option value="IN">IN (Stock received)</option>
                <option value="OUT">OUT (Stock used/sold)</option>
                <option value="adjustment">Adjustment</option>
              </SelectField>
              <Field label="Quantity" type="number" min="0.01" step="0.01" value={form.quantity} onChange={e => setForm({...form,quantity:e.target.value})} required />
            </div>
            <Field label="Reason" value={form.reason||''} onChange={e => setForm({...form,reason:e.target.value})} placeholder="e.g. Spoilage, Manual count, etc." />
            <Field label="Reference" value={form.reference||''} onChange={e => setForm({...form,reference:e.target.value})} placeholder="e.g. Invoice number" />
            <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
              <Btn variant="secondary" type="button" onClick={() => setModal(false)}>Cancel</Btn>
              <Btn type="submit" loading={saving}>Record movement</Btn>
            </div>
          </form>
        </Modal>
      )}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
