import React, { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
const labelStyle: React.CSSProperties = { fontSize:13, fontWeight:500, color:'var(--gray-800)' };
const inputBase: React.CSSProperties = { width:'100%', padding:'9px 13px', border:'1.5px solid var(--gray-200)', borderRadius:'var(--radius-sm)', fontSize:14, color:'var(--black)', background:'var(--white)', outline:'none', transition:'border-color 0.2s' };

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> { label: string; error?: string }
export const Field = ({ label, error, ...props }: FieldProps) => (
  <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
    <label style={labelStyle}>{label}</label>
    <input {...props} style={{ ...inputBase, borderColor:error?'var(--red)':'var(--gray-200)', ...props.style }} onFocus={e=>{e.target.style.borderColor='var(--black)'}} onBlur={e=>{e.target.style.borderColor=error?'var(--red)':'var(--gray-200)'}} />
    {error && <span style={{ fontSize:12, color:'var(--red)' }}>{error}</span>}
  </div>
);

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> { label: string }
export const SelectField = ({ label, children, ...props }: SelectFieldProps) => (
  <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
    <label style={labelStyle}>{label}</label>
    <select {...props} style={{ ...inputBase }}>{children}</select>
  </div>
);

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> { label: string }
export const TextareaField = ({ label, ...props }: TextareaFieldProps) => (
  <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
    <label style={labelStyle}>{label}</label>
    <textarea {...props} style={{ ...inputBase, resize:'vertical', minHeight:72 }} onFocus={e=>{e.target.style.borderColor='var(--black)'}} onBlur={e=>{e.target.style.borderColor='var(--gray-200)'}} />
  </div>
);
