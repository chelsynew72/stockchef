import React, { ReactNode } from 'react';
import { X } from 'lucide-react';
interface Props { title: string; onClose: () => void; children: ReactNode; width?: number }
export const Modal = ({ title, onClose, children, width=500 }: Props) => (
  <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(5,5,5,0.45)', backdropFilter:'blur(4px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:200, padding:24 }}>
    <div onClick={e=>e.stopPropagation()} style={{ background:'var(--white)', borderRadius:'var(--radius)', width:'100%', maxWidth:width, boxShadow:'var(--shadow-lg)', animation:'slideUp 0.2s ease' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'18px 24px', borderBottom:'1px solid var(--gray-200)' }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:17, fontWeight:700, letterSpacing:-0.3 }}>{title}</h2>
        <button onClick={onClose} style={{ padding:5, color:'var(--gray-400)', borderRadius:'var(--radius-sm)', display:'flex' }}><X size={17}/></button>
      </div>
      <div style={{ padding:24 }}>{children}</div>
    </div>
  </div>
);
