import React, { useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
interface Props { message: string; type?: 'success'|'error'; onClose: () => void }
export const Toast = ({ message, type='success', onClose }: Props) => {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, [onClose]);
  return (
    <div style={{ position:'fixed', bottom:24, right:24, background:type==='success'?'var(--black)':'var(--red)', color:'#fff', padding:'12px 20px', borderRadius:'var(--radius)', display:'flex', alignItems:'center', gap:8, fontSize:13, fontWeight:500, boxShadow:'var(--shadow-lg)', zIndex:999, animation:'slideIn 0.25s ease' }}>
      {type==='success' ? <CheckCircle size={15}/> : <XCircle size={15}/>} {message}
    </div>
  );
};
