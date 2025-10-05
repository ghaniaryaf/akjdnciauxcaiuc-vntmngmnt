'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { UserRole } from '@/types/user';

interface AuthContextType {
  token: string | null;
  role: UserRole | null;
  setToken: (token: string | null) => void;
  setRole: (role: UserRole | null) => void;
}

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role') as UserRole | null;
    if (storedToken) setToken(storedToken);
    if (storedRole) setRole(storedRole);
  }, []);

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');

    if (role) localStorage.setItem('role', role);
    else localStorage.removeItem('role');
  }, [token, role]);

  return (
    <AuthContext.Provider value={{ token, role, setToken, setRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');

  const isAuthenticated = !!context.token;

  return { ...context, isAuthenticated };
};