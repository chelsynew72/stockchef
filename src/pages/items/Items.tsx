import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Search, AlertTriangle, Package, Edit3, Trash2 } from 'lucide-react';
import { itemsApi, categoriesApi, suppliersApi } from '../../api';
import { Item, Category, Supplier } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Btn } from '../../components/ui/Btn';
import { Modal } from '../../components/ui/Modal';
import { Field, SelectField } from '../../components/ui/Field';
import { Badge } from '../../components/ui/Badge';
import { Toast } from '../../components/ui/Toast';

const UNITS = ['kg','liter','piece','box','bottle','bag'];

export default function Items() {
  const { isAdmin } = useAuth();
  const [sp] = useSearchParams();
  const [items, setItems] = useState<Item[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [lowStock, setLowStock] = useState(sp.get('lowStock') === 'true');
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; item?: Item }>({ open: false });
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success'|'error' } | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const res = await itemsApi.getAll({ page, limit:20, search:search||undefined, categoryId:catFilter||undefined, lowStock:lowStock||undefined });
      setItems(res.data); setTotal(res.meta.total);
    } finally { setLoading(false); }
  }, [page, search, catFilter, lowStock]);

  useEffect(() => { fetch(); }, [fetch]);
  useEffect(() => { categoriesApi.getAll().then(setCategories); suppliersApi.getAll().then(r => setSuppliers(r.data)); }, []);

  const openCreate = () => { setForm({ unit:'piece', quantity:0, minQuantity:0, costPrice:0, sellingPrice:0 }); setModal({ open:true }); };
  const openEdit = (item: Item) => { setForm({ ...item, categoryId: item.category?.id, supplierId: item.supplier?.id }); setModal({ open:true, item }); };

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      if (modal.item) await itemsApi.update(modal.item.id, form);
      else await itemsApi.create(form);
      setToast({ msg: modal.item ? 'Item updated' : 'Item created', type:'success' });
      setModal({ open:false }); fetch();
    } catch (err: any) {
      const m = err.response?.data?.message; setToast({ msg: Array.isArray(m) ? m[0] : m || 'Error saving', type:'error' });
    } finally { setSaving(false); }
  };

  const remove = async (id: string) => {
    if (!window.confirm('Archive this item?')) return;
    try { await itemsApi.remove(id); setToast({ msg:'Item archived', type:'success' }); fetch(); }
    catch { setToast({ msg:'Failed to archive', type:'error' }); }
  };

  const isLow = (item: Item) => Number(item.quantity) <= Number(item.minQuantity);

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
        <div><h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:800, letterSpacing:-0.5 }}>Inventory</h1><p style={{ fontSize:13, color:'var(--gray-400)' }}>{total} items total</p></div>
        {isAdmin && <Btn onClick={openCreate}><Plus size={15}/>New item</Btn>}
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:10, marginBottom:20, flexWrap:'wrap' }}>
        <div style={{ position:'relative', flex:1, minWidth:200 }}>
          <Search size={14} style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--gray-400)' }} />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search by name or SKU..." style={{ width:'100%', padding:'8px 12px 8px 32px', border:'1.5px solid var(--gray-200)', borderRadius:'var(--radius-sm)', fontSize:14, outline:'none' }} />
        </div>
        <select value={catFilter} onChange={e => { setCatFilter(e.target.value); setPage(1); }} style={{ padding:'8px 12px', border:'1.5px solid var(--gray-200)', borderRadius:'var(--radius-sm)', fontSize:14, background:'var(--white)' }}>
          <option value="">All categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <label style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:500, cursor:'pointer', padding:'8px 12px', border:`1.5px solid ${lowStock?'var(--red)':'var(--gray-200)'}`, borderRadius:'var(--radius-sm)', background:lowStock?'var(--red-light)':'var(--white)', color:lowStock?'var(--red)':'var(--gray-600)' }}>
          <input type="checkbox" checked={lowStock} onChange={e => { setLowStock(e.target.checked); setPage(1); }} style={{ accentColor:'var(--red)' }} />
          <AlertTriangle size={13}/> Low stock only
        </label>
      </div>

      {/* Table */}
      <div style={{ background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', overflow:'hidden' }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead><tr style={{ background:'var(--gray-50)', borderBottom:'1px solid var(--gray-200)' }}>
            {['Item','Category','Unit','In Stock','Min','Cost','Price',''].map(h => <th key={h} style={{ padding:'10px 16px', textAlign:'left', fontSize:12, fontWeight:600, color:'var(--gray-600)', whiteSpace:'nowrap' }}>{h}</th>)}
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={8} style={{ padding:40, textAlign:'center', color:'var(--gray-400)' }}>Loading...</td></tr>
            : items.length === 0 ? <tr><td colSpan={8} style={{ padding:40, textAlign:'center', color:'var(--gray-400)' }}><Package size={32} style={{ marginBottom:8, opacity:0.3 }} /><br/>No items found</td></tr>
            : items.map(item => (
              <tr key={item.id} style={{ borderBottom:'1px solid var(--gray-100)', transition:'background 0.15s' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background='var(--gray-50)'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background=''}>
                <td style={{ padding:'12px 16px' }}>
                  <div style={{ fontWeight:600, fontSize:13 }}>{item.name}</div>
                  <div style={{ fontSize:11, color:'var(--gray-400)' }}>{item.sku}</div>
                </td>
                <td style={{ padding:'12px 16px' }}>{item.category ? <Badge label={item.category.name} color={item.category.color} bg={item.category.color+'22'} /> : <span style={{ color:'var(--gray-400)', fontSize:12 }}>—</span>}</td>
                <td style={{ padding:'12px 16px', fontSize:13 }}>{item.unit}</td>
                <td style={{ padding:'12px 16px' }}>
                  <span style={{ fontWeight:700, fontSize:13, color: isLow(item) ? 'var(--red)' : 'var(--green-700)' }}>{item.quantity}</span>
                  {isLow(item) && <AlertTriangle size={12} color="var(--red)" style={{ marginLeft:4 }} />}
                </td>
                <td style={{ padding:'12px 16px', fontSize:13, color:'var(--gray-600)' }}>{item.minQuantity}</td>
                <td style={{ padding:'12px 16px', fontSize:13 }}>${Number(item.costPrice).toFixed(2)}</td>
                <td style={{ padding:'12px 16px', fontSize:13, fontWeight:600 }}>${Number(item.sellingPrice).toFixed(2)}</td>
                <td style={{ padding:'12px 16px' }}>
                  {isAdmin && <div style={{ display:'flex', gap:4 }}>
                    <button onClick={() => openEdit(item)} style={{ padding:6, color:'var(--gray-400)', borderRadius:6 }} title="Edit"><Edit3 size={14}/></button>
                    <button onClick={() => remove(item.id)} style={{ padding:6, color:'var(--gray-400)', borderRadius:6 }} title="Archive"><Trash2 size={14}/></button>
                  </div>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {total > 20 && (
          <div style={{ padding:'12px 16px', borderTop:'1px solid var(--gray-100)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontSize:13, color:'var(--gray-400)' }}>Page {page} of {Math.ceil(total/20)}</span>
            <div style={{ display:'flex', gap:8 }}>
              <Btn variant="secondary" size="sm" disabled={page===1} onClick={() => setPage(p=>p-1)}>Previous</Btn>
              <Btn variant="secondary" size="sm" disabled={page>=Math.ceil(total/20)} onClick={() => setPage(p=>p+1)}>Next</Btn>
            </div>
          </div>
        )}
      </div>

      {modal.open && (
        <Modal title={modal.item ? 'Edit Item' : 'New Item'} onClose={() => setModal({ open:false })} width={560}>
          <form onSubmit={save} style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <Field label="Name" value={form.name||''} onChange={e => setForm({...form, name:e.target.value})} required />
              <Field label="SKU" value={form.sku||''} onChange={e => setForm({...form, sku:e.target.value})} required />
            </div>
            <Field label="Description" value={form.description||''} onChange={e => setForm({...form, description:e.target.value})} />
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12 }}>
              <SelectField label="Unit" value={form.unit||'piece'} onChange={e => setForm({...form, unit:e.target.value})}>
                {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
              </SelectField>
              <Field label="Min Quantity" type="number" min="0" step="0.01" value={form.minQuantity||0} onChange={e => setForm({...form, minQuantity:e.target.value})} required />
              <Field label="Current Stock" type="number" min="0" step="0.01" value={form.quantity||0} onChange={e => setForm({...form, quantity:e.target.value})} />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <Field label="Cost Price ($)" type="number" min="0" step="0.01" value={form.costPrice||0} onChange={e => setForm({...form, costPrice:e.target.value})} required />
              <Field label="Selling Price ($)" type="number" min="0" step="0.01" value={form.sellingPrice||0} onChange={e => setForm({...form, sellingPrice:e.target.value})} required />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <SelectField label="Category" value={form.categoryId||''} onChange={e => setForm({...form, categoryId:e.target.value})}>
                <option value="">None</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </SelectField>
              <SelectField label="Supplier" value={form.supplierId||''} onChange={e => setForm({...form, supplierId:e.target.value})}>
                <option value="">None</option>
                {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </SelectField>
            </div>
            <div style={{ display:'flex', gap:10, justifyContent:'flex-end', marginTop:4 }}>
              <Btn variant="secondary" type="button" onClick={() => setModal({ open:false })}>Cancel</Btn>
              <Btn type="submit" loading={saving}>{modal.item ? 'Save changes' : 'Create item'}</Btn>
            </div>
          </form>
        </Modal>
      )}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
