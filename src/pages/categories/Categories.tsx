import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, Tag } from 'lucide-react';
import { categoriesApi } from '../../api';
import { Category } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Btn } from '../../components/ui/Btn';
import { Modal } from '../../components/ui/Modal';
import { Field } from '../../components/ui/Field';
import { Toast } from '../../components/ui/Toast';

const PRESET_COLORS = ['#1B4332','#40916C','#F59E0B','#DC2626','#7C3AED','#1D4ED8','#0369A1','#92400E','#374151'];

export default function Categories() {
  const { isAdmin } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open:boolean; cat?: Category }>({ open:false });
  const [form, setForm] = useState<any>({ color:'#1B4332' });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{msg:string;type:'success'|'error'}|null>(null);

  const fetch = async () => { setLoading(true); const data = await categoriesApi.getAll(); setCategories(data); setLoading(false); };
  useEffect(() => { fetch(); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      if (modal.cat) await categoriesApi.update(modal.cat.id, form);
      else await categoriesApi.create(form);
      setToast({ msg: modal.cat ? 'Category updated' : 'Category created', type:'success' });
      setModal({ open:false }); fetch();
    } catch (err:any) { setToast({ msg: err.response?.data?.message || 'Error', type:'error' }); }
    finally { setSaving(false); }
  };

  const remove = async (id: string) => {
    if (!window.confirm('Delete this category?')) return;
    try { await categoriesApi.remove(id); setToast({ msg:'Category deleted', type:'success' }); fetch(); }
    catch { setToast({ msg:'Cannot delete — items may be assigned to it', type:'error' }); }
  };

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24 }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:800, letterSpacing:-0.5 }}>Categories</h1>
          <p style={{ fontSize:13, color:'var(--gray-400)' }}>Organise your inventory items</p>
        </div>
        {isAdmin && <Btn onClick={() => { setForm({ color:'#1B4332' }); setModal({ open:true }); }}><Plus size={15}/>New category</Btn>}
      </div>

      {loading
        ? <p style={{ color:'var(--gray-400)', fontSize:14 }}>Loading...</p>
        : categories.length === 0
          ? <div style={{ padding:60, textAlign:'center', color:'var(--gray-400)' }}><Tag size={32} style={{ marginBottom:8, opacity:0.3 }} /><br/>No categories yet. Create your first one.</div>
          : <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:14 }}>
              {categories.map(cat => (
                <div key={cat.id} style={{ background:'var(--white)', border:'1px solid var(--gray-200)', borderRadius:'var(--radius)', padding:20, display:'flex', flexDirection:'column', gap:12 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <div style={{ width:36, height:36, borderRadius:10, background:cat.color, display:'flex', alignItems:'center', justifyContent:'center' }}><Tag size={16} color="#fff" /></div>
                    {isAdmin && (
                      <div style={{ display:'flex', gap:4 }}>
                        <button onClick={() => { setForm({ name:cat.name, color:cat.color, description:cat.description }); setModal({ open:true, cat }); }} style={{ padding:6, color:'var(--gray-400)', borderRadius:6 }}><Edit3 size={14}/></button>
                        <button onClick={() => remove(cat.id)} style={{ padding:6, color:'var(--gray-400)', borderRadius:6 }}><Trash2 size={14}/></button>
                      </div>
                    )}
                  </div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:14 }}>{cat.name}</div>
                    {cat.description && <div style={{ fontSize:12, color:'var(--gray-400)', marginTop:3 }}>{cat.description}</div>}
                  </div>
                </div>
              ))}
            </div>
      }

      {modal.open && (
        <Modal title={modal.cat ? 'Edit Category' : 'New Category'} onClose={() => setModal({ open:false })}>
          <form onSubmit={save} style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <Field label="Name" value={form.name||''} onChange={e => setForm({...form, name:e.target.value})} placeholder="e.g. Dairy, Produce, Beverages" required />
            <Field label="Description" value={form.description||''} onChange={e => setForm({...form, description:e.target.value})} placeholder="Optional description" />
            <div>
              <label style={{ fontSize:13, fontWeight:500, color:'var(--gray-800)', display:'block', marginBottom:8 }}>Colour</label>
              <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:10 }}>
                {PRESET_COLORS.map(c => (
                  <button key={c} type="button" onClick={() => setForm({...form, color:c})}
                    style={{ width:28, height:28, borderRadius:8, background:c, border:`2px solid ${form.color===c?'var(--gray-900)':'transparent'}`, cursor:'pointer', transition:'transform 0.1s' }}
                    onMouseEnter={e => (e.currentTarget.style.transform='scale(1.15)')}
                    onMouseLeave={e => (e.currentTarget.style.transform='scale(1)')}
                  />
                ))}
                <input type="color" value={form.color||'#1B4332'} onChange={e => setForm({...form,color:e.target.value})} style={{ width:28, height:28, borderRadius:8, border:'1.5px solid var(--gray-200)', padding:2, cursor:'pointer' }} title="Custom colour" />
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 12px', background:form.color+'18', borderRadius:'var(--radius-sm)', border:`1px solid ${form.color}44` }}>
                <div style={{ width:10, height:10, borderRadius:'50%', background:form.color }} />
                <span style={{ fontSize:12, color:'var(--gray-700)', fontWeight:500 }}>Preview: {form.name || 'Category name'}</span>
              </div>
            </div>
            <div style={{ display:'flex', gap:10, justifyContent:'flex-end', marginTop:4 }}>
              <Btn variant="secondary" type="button" onClick={() => setModal({ open:false })}>Cancel</Btn>
              <Btn type="submit" loading={saving}>{modal.cat ? 'Save changes' : 'Create category'}</Btn>
            </div>
          </form>
        </Modal>
      )}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
