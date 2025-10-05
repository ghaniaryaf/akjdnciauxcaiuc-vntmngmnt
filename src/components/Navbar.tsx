'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export const Navbar = () => {
  const { isLoggedIn, role } = useAuth();

  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-lg font-bold text-blue-600">
          EvntMngmnt
        </Link>
        <nav className="space-x-4 text-sm">
          <Link href="/events" className="hover:underline">Event</Link>
          {isLoggedIn ? (
            <Link href="/dashboard" className="hover:underline">Dashboard</Link>
          ) : (
            <Link href="/auth/login" className="hover:underline">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
};