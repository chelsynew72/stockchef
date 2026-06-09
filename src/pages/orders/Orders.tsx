import React, { useEffect, useState, useCallback } from 'react';
import { Plus, ShoppingCart, CheckCircle, Send, XCircle } from 'lucide-react';
import { ordersApi, suppliersApi, itemsApi } from '../../api';
import { PurchaseOrder, Supplier, Item } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Btn } from '../../components/ui/Btn';
import { Modal } from '../../components/ui/Modal';
import { Field, SelectField } from '../../components/ui/Field';
import { Badge } from '../../components/ui/Badge';
import { Toast } from '../../components/ui/Toast';

const STATUS_COLORS: Record<string, [string,string]> = { draft:['#92400E','#FEF3C7'], sent:['#1E40AF','#DBEAFE'], received:['#14532D','#DCFCE7'], cancelled:['#7F1D1D','#FEE2E2'] };

export default function Orders() {
  const { isAdmin } = useAuth();
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<any>({ supplierId:'', notes:'', items:[{ itemId:'', quantity:1, unitPrice:0 }] });
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState<string|null>(null);
  const [toast, setToast] = useState<{msg:string;type:'success'|'error'}|null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await ordersApi.getAll();
    setOrders(res.data); setLoading(false);
  }, []);

  useEffect(() => { fetch(); suppliersApi.getAll().then(r => setSuppliers(r.data)); itemsApi.getAll({ limit:100 }).then(r => setItems(r.data)); }, [fetch]);

  const addLine = () => setForm({ ...form, items:[...form.items, { itemId:'', quantity:1, unitPrice:0 }] });
  const updateLine = (i:number, field:string, val:any) => { const lines=[...form.items]; lines[i]={...lines[i],[field]:val}; setForm({...form,items:lines}); };
  const removeLine = (i:number) => setForm({ ...form, items:form.items.filter((_:any,j:number)=>j!==i) });

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try { await ordersApi.create({ ...form, items:form.items.map((l:any)=>({...l,quantity:Number(l.quantity),unitPrice:Number(l.unitPrice)})) }); setToast({msg:'Order created',type:'success'}); setModal(false); fetch(); }
    catch (err:any) { setToast({msg:err.response?.data?.message||'Error',type:'error'}); }
    finally { setSaving(false); }
  };

  const action = async (fn: Promise<any>, msg:string, id:string) => { setActionId(id); try { await fn; setToast({msg,type:'success'}); fetch(); } catch(err:any){ setToast({msg:err.response?.data?.message||'Error',type:'error'}); } finally { setActionId(null); }};

  const total = (o:PurchaseOrder) => `$${Number(o.totalAmount).toFixed(2)}`;

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
        <div><h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:800, letterSpacing:-0.5 }}>Purchase Orders</h1><p style={{ fontSize:13, color:'var(--gray-400)' }}>{orders.length} orders</p></div>
        {isAdmin && <Btn onClick={() => { setForm({ supplierId:'', notes:'', items:[{itemId:'',quantity:1,unitPrice:0}] }); setModal(true); }}><Plus size={15}/>New order</Btn>}
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        {loading ? <p style={{ color:'var(--gray-400)' }}>Loading...</p>
        : orders.length === 0 ? <div style={{ padding:60, textAlign:'center', color:'var(--gray-400)' }}><ShoppingCart size={32} style={{ marginBottom:8, opacity:0.3 }} /><br/>No purchase orders yet</div>
        : orders.map(o => {
          const [c,bg] = STATUS_COLORS[o.status] || ['#374151','#F3F4F6'];
          return (
            <div key={o.id} style={{ background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:20 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
                <div>
                  <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:4 }}>
                    <span style={{ fontWeight:700, fontSize:14 }}>{o.orderNumber}</span>
                    <Badge label={o.status.toUpperCase()} color={c} bg={bg} />
                  </div>
                  <div style={{ fontSize:13, color:'var(--gray-600)' }}>{o.supplier?.name} · {o.items?.length ?? 0} items · {total(o)}</div>
                  <div style={{ fontSize:12, color:'var(--gray-400)' }}>{new Date(o.createdAt).toLocaleDateString()}</div>
                </div>
                {isAdmin && o.status !== 'received' && o.status !== 'cancelled' && (
                  <div style={{ display:'flex', gap:8 }}>
                    {o.status === 'draft' && <Btn size="sm" variant="secondary" loading={actionId===o.id} onClick={() => action(ordersApi.send(o.id),'Order sent to supplier',o.id)}><Send size={13}/>Send</Btn>}
                    {(o.status === 'draft' || o.status === 'sent') && <Btn size="sm" loading={actionId===o.id} onClick={() => action(ordersApi.receive(o.id),'Stock updated!',o.id)}><CheckCircle size={13}/>Receive</Btn>}
                    <Btn size="sm" variant="danger" loading={actionId===o.id} onClick={() => action(ordersApi.cancel(o.id),'Order cancelled',o.id)}><XCircle size={13}/>Cancel</Btn>
                  </div>
                )}
                {o.status === 'received' && <Badge label="✓ Stock Updated" color="var(--green-700)" bg="var(--green-100)" />}
              </div>
              {o.items?.length > 0 && (
                <div style={{ borderTop:'1px solid var(--gray-100)', paddingTop:10, display:'flex', flexDirection:'column', gap:4 }}>
                  {o.items.map(oi => <div key={oi.id} style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'var(--gray-600)' }}><span>{oi.item?.name || oi.itemId}</span><span>{oi.quantity} × ${Number(oi.unitPrice).toFixed(2)}</span></div>)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {modal && (
        <Modal title="New Purchase Order" onClose={() => setModal(false)} width={600}>
          <form onSubmit={save} style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <SelectField label="Supplier" value={form.supplierId} onChange={e => setForm({...form,supplierId:e.target.value})} required>
              <option value="">Select supplier...</option>
              {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </SelectField>
            <div style={{ background:'var(--gray-50)', borderRadius:'var(--radius-sm)', padding:14 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                <span style={{ fontSize:13, fontWeight:600 }}>Order Items</span>
                <Btn size="sm" variant="secondary" type="button" onClick={addLine}><Plus size={12}/>Add line</Btn>
              </div>
              {form.items.map((line:any, i:number) => (
                <div key={i} style={{ display:'grid', gridTemplateColumns:'1fr 80px 90px 28px', gap:8, marginBottom:8, alignItems:'end' }}>
                  <SelectField label={i===0?'Item':''} value={line.itemId} onChange={e => updateLine(i,'itemId',e.target.value)}>
                    <option value="">Select item...</option>
                    {items.map(it => <option key={it.id} value={it.id}>{it.name}</option>)}
                  </SelectField>
                  <Field label={i===0?'Qty':''} type="number" min="0.01" step="0.01" value={line.quantity} onChange={e => updateLine(i,'quantity',e.target.value)} />
                  <Field label={i===0?'Unit Price':''} type="number" min="0" step="0.01" value={line.unitPrice} onChange={e => updateLine(i,'unitPrice',e.target.value)} />
                  <button type="button" onClick={() => removeLine(i)} style={{ color:'var(--gray-400)', padding:'0 4px', alignSelf:'flex-end', marginBottom:2 }}><XCircle size={16}/></button>
                </div>
              ))}
            </div>
            <Field label="Notes (optional)" value={form.notes} onChange={e => setForm({...form,notes:e.target.value})} />
            <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
              <Btn variant="secondary" type="button" onClick={() => setModal(false)}>Cancel</Btn>
              <Btn type="submit" loading={saving}>Create order</Btn>
            </div>
          </form>
        </Modal>
      )}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
