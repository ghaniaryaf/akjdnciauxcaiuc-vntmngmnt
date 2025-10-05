'use client';

import { AuthForm } from '@/components/AuthForm';

export default function RegisterPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-blue-600">Create Your Account ✨</h1>
          <p className="text-sm text-gray-600">Join and start exploring exciting events</p>
        </div>

        <AuthForm mode="register" />

        <div className="text-center text-sm text-gray-600">
          Sudah punya akun?{' '}
          <a href="/auth/login" className="text-blue-600 hover:underline font-medium">
            Masuk di sini
          </a>
        </div>
      </div>
    </section>
  );
}