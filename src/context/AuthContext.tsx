import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';
import { UserRole } from '../types';
interface JwtPayload { sub: string; email: string; role: UserRole; exp: number }
interface AuthUser { id: string; email: string; role: UserRole; name?: string }
interface AuthCtx { user: AuthUser | null; login: (token: string, name?: string) => void; logout: () => void; isAuthenticated: boolean; isAdmin: boolean; isStaff: boolean }
const Ctx = createContext<AuthCtx | null>(null);
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  useEffect(() => {
    const t = localStorage.getItem('sc_token');
    if (t) { try { const d = jwtDecode<JwtPayload>(t); if (d.exp * 1000 > Date.now()) setUser({ id: d.sub, email: d.email, role: d.role, name: localStorage.getItem('sc_name') ?? undefined }); else localStorage.removeItem('sc_token'); } catch { localStorage.removeItem('sc_token'); } }
  }, []);
  const login = (token: string, name?: string) => {
    localStorage.setItem('sc_token', token);
    if (name) localStorage.setItem('sc_name', name);
    const d = jwtDecode<JwtPayload>(token);
    setUser({ id: d.sub, email: d.email, role: d.role, name });
  };
  const logout = () => { localStorage.removeItem('sc_token'); localStorage.removeItem('sc_name'); setUser(null); };
  return <Ctx.Provider value={{ user, login, logout, isAuthenticated: !!user, isAdmin: user?.role === 'admin', isStaff: user?.role === 'staff' }}>{children}</Ctx.Provider>;
};
export const useAuth = () => { const c = useContext(Ctx); if (!c) throw new Error('useAuth outside AuthProvider'); return c; };
