'use client';

import { useAuth } from './AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface RoleGuardProps {
  allowedRoles: ('CUSTOMER' | 'ORGANIZER' | 'ADMIN')[];
  children: React.ReactNode;
}

export const RoleGuard = ({ allowedRoles, children }: RoleGuardProps) => {
  const { role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!role || !allowedRoles.includes(role)) {
      router.replace('/auth/login');
    }
  }, [role, allowedRoles, router]);

  return <>{children}</>;
};