'use client';

import { AuthForm } from '@/components/AuthForm';

export default function LoginPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-blue-600">Welcome Back 👋</h1>
          <p className="text-sm text-gray-600">Login to manage your events and tickets</p>
        </div>

        <AuthForm mode="login" />

        <div className="text-center text-sm text-gray-600">
          Belum punya akun?{' '}
          <a href="/auth/register" className="text-blue-600 hover:underline font-medium">
            Daftar sekarang
          </a>
        </div>
      </div>
    </section>
  );
}