import { UserRole } from '@/types/user';

export const getStoredToken = (): string | null =>
  typeof window !== 'undefined' ? localStorage.getItem('token') : null;

export const getStoredRole = (): UserRole | null => {
  if (typeof window === 'undefined') return null;
  const role = localStorage.getItem('role');
  return role as UserRole | null;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  window.location.href = '/auth/login';
};