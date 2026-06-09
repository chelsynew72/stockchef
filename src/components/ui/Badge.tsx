import React from 'react';
interface Props { label: string; color?: string; bg?: string }
export const Badge = ({ label, color='var(--gray-600)', bg='var(--gray-100)' }: Props) => (
  <span style={{ display:'inline-flex', alignItems:'center', padding:'3px 10px', borderRadius:100, fontSize:11, fontWeight:600, color, background:bg, whiteSpace:'nowrap', letterSpacing:0.2 }}>{label}</span>
);
