import React, { ButtonHTMLAttributes, ReactNode } from 'react';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary'|'secondary'|'danger'|'ghost'; size?: 'sm'|'md'; children: ReactNode; loading?: boolean }
const S: Record<string,React.CSSProperties> = {
  primary:   { background:'var(--black)', color:'#fff', border:'none' },
  secondary: { background:'var(--white)', color:'var(--black)', border:'1.5px solid var(--gray-200)' },
  danger:    { background:'var(--red)', color:'#fff', border:'none' },
  ghost:     { background:'transparent', color:'var(--gray-600)', border:'none' },
};
const SZ: Record<string,React.CSSProperties> = {
  sm: { padding:'6px 12px', fontSize:12 },
  md: { padding:'9px 18px', fontSize:14 },
};
export const Btn = ({ variant='primary', size='md', children, loading, disabled, ...rest }: Props) => (
  <button {...rest} disabled={disabled||loading} style={{ display:'inline-flex', alignItems:'center', gap:6, borderRadius:'var(--radius-sm)', fontWeight:600, cursor:disabled||loading?'not-allowed':'pointer', opacity:disabled||loading?0.55:1, transition:'opacity 0.2s,transform 0.15s', fontFamily:'inherit', ...S[variant], ...SZ[size], ...rest.style }}>
    {loading ? <span style={{ width:13, height:13, borderRadius:'50%', border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'currentColor', animation:'spin 0.6s linear infinite', display:'inline-block' }} /> : children}
  </button>
);
