import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Search, Edit3, Trash2, Truck } from 'lucide-react';
import { suppliersApi } from '../../api';
import { Supplier } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Btn } from '../../components/ui/Btn';
import { Modal } from '../../components/ui/Modal';
import { Field } from '../../components/ui/Field';
import { Toast } from '../../components/ui/Toast';

export default function Suppliers() {
  const { isAdmin } = useAuth();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open:boolean; supplier?: Supplier }>({ open:false });
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{msg:string;type:'success'|'error'}|null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await suppliersApi.getAll({ search:search||undefined });
    setSuppliers(res.data); setTotal(res.meta.total);
    setLoading(false);
  }, [search]);

  useEffect(() => { fetch(); }, [fetch]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      if (modal.supplier) await suppliersApi.update(modal.supplier.id, form);
      else await suppliersApi.create(form);
      setToast({ msg: modal.supplier ? 'Supplier updated' : 'Supplier added', type:'success' });
      setModal({ open:false }); fetch();
    } catch (err:any) { setToast({ msg: err.response?.data?.message || 'Error', type:'error' }); }
    finally { setSaving(false); }
  };

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
        <div><h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:800, letterSpacing:-0.5 }}>Suppliers</h1><p style={{ fontSize:13, color:'var(--gray-400)' }}>{total} suppliers</p></div>
        {isAdmin && <Btn onClick={() => { setForm({}); setModal({ open:true }); }}><Plus size={15}/>Add supplier</Btn>}
      </div>
      <div style={{ position:'relative', marginBottom:20, maxWidth:320 }}>
        <Search size={14} style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--gray-400)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search suppliers..." style={{ width:'100%', padding:'8px 12px 8px 32px', border:'1.5px solid var(--gray-200)', borderRadius:'var(--radius-sm)', fontSize:14, outline:'none' }} />
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:16 }}>
        {loading ? <p style={{ color:'var(--gray-400)' }}>Loading...</p>
        : suppliers.length === 0 ? <div style={{ padding:40, textAlign:'center', color:'var(--gray-400)', gridColumn:'1/-1' }}><Truck size={32} style={{ marginBottom:8, opacity:0.3 }} /><br/>No suppliers yet</div>
        : suppliers.map(s => (
          <div key={s.id} style={{ background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:20 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
              <div style={{ width:40, height:40, background:'var(--green-100)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--green-700)' }}><Truck size={18}/></div>
              {isAdmin && <div style={{ display:'flex', gap:4 }}>
                <button onClick={() => { setForm(s); setModal({ open:true, supplier:s }); }} style={{ padding:6, color:'var(--gray-400)', borderRadius:6 }}><Edit3 size={14}/></button>
                <button onClick={async () => { if(window.confirm('Delete supplier?')){ await suppliersApi.remove(s.id); fetch(); } }} style={{ padding:6, color:'var(--gray-400)', borderRadius:6 }}><Trash2 size={14}/></button>
              </div>}
            </div>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:4 }}>{s.name}</div>
            <div style={{ fontSize:12, color:'var(--gray-600)', marginBottom:2 }}>{s.email}</div>
            {s.phone && <div style={{ fontSize:12, color:'var(--gray-600)', marginBottom:2 }}>{s.phone}</div>}
            {s.address && <div style={{ fontSize:12, color:'var(--gray-400)', marginTop:6, borderTop:'1px solid var(--gray-100)', paddingTop:6 }}>{s.address}</div>}
          </div>
        ))}
      </div>
      {modal.open && (
        <Modal title={modal.supplier ? 'Edit Supplier' : 'Add Supplier'} onClose={() => setModal({ open:false })}>
          <form onSubmit={save} style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <Field label="Company name" value={form.name||''} onChange={e => setForm({...form,name:e.target.value})} required />
            <Field label="Email" type="email" value={form.email||''} onChange={e => setForm({...form,email:e.target.value})} required />
            <Field label="Phone" value={form.phone||''} onChange={e => setForm({...form,phone:e.target.value})} />
            <Field label="Address" value={form.address||''} onChange={e => setForm({...form,address:e.target.value})} />
            <div style={{ display:'flex', gap:10, justifyContent:'flex-end', marginTop:4 }}>
              <Btn variant="secondary" type="button" onClick={() => setModal({ open:false })}>Cancel</Btn>
              <Btn type="submit" loading={saving}>{modal.supplier ? 'Save' : 'Add supplier'}</Btn>
            </div>
          </form>
        </Modal>
      )}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
