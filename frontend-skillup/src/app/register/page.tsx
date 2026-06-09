'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { register } from '@/src/services/auth.service';
import { PublicRoute } from '@/src/components/auth';

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!username.trim()) errs.username = 'Username wajib diisi';
    if (!email.trim()) errs.email = 'Email wajib diisi';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Format email tidak valid';
    if (!password) errs.password = 'Password wajib diisi';
    else if (password.length < 6) errs.password = 'Password minimal 6 karakter';
    return errs;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setAlert(null);

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setLoading(true);
    try {
      await register({ username: username.trim(), email: email.trim(), password });
      setAlert({ type: 'success', message: 'Registrasi berhasil! Mengalihkan ke halaman login...' });
      setTimeout(() => router.push('/login'), 1500);
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response: { data: { message: string } } }).response?.data?.message
          : 'Terjadi kesalahan. Silakan coba lagi.';
      setAlert({ type: 'error', message: msg || 'Terjadi kesalahan' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <PublicRoute>
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-3xl font-bold text-[#0F172A]">
          My SkillUp Tasks
          </Link>
          <p className="mt-2 text-sm text-[#64748B]">Buat akun baru untuk mulai belajar</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-sm"
        >
          {alert && (
            <div
              className={`mb-6 rounded-lg px-4 py-3 text-sm font-medium ${
                alert.type === 'success'
                  ? 'bg-green-50 text-[#22C55E] border border-green-200'
                  : 'bg-red-50 text-[#EF4444] border border-red-200'
              }`}
            >
              {alert.message}
            </div>
          )}

          <div className="mb-5">
            <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-[#0F172A]">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setErrors((prev) => ({ ...prev, username: undefined })); }}
              className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:ring-2 focus:ring-[#2563EB]/20 ${
                errors.username ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
              }`}
              placeholder="Masukkan username"
            />
            {errors.username && <p className="mt-1 text-xs text-[#EF4444]">{errors.username}</p>}
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#0F172A]">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrors((prev) => ({ ...prev, email: undefined })); }}
              className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:ring-2 focus:ring-[#2563EB]/20 ${
                errors.email ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
              }`}
              placeholder="Masukkan email"
            />
            {errors.email && <p className="mt-1 text-xs text-[#EF4444]">{errors.email}</p>}
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#0F172A]">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors((prev) => ({ ...prev, password: undefined })); }}
              className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:ring-2 focus:ring-[#2563EB]/20 ${
                errors.password ? 'border-[#EF4444]' : 'border-[#E2E8F0]'
              }`}
              placeholder="Minimal 6 karakter"
            />
            {errors.password && <p className="mt-1 text-xs text-[#EF4444]">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Mendaftarkan...
              </>
            ) : (
              'Daftar'
            )}
          </button>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            Sudah punya akun?{' '}
            <Link href="/login" className="font-medium text-[#2563EB] hover:underline">
              Masuk
            </Link>
          </p>
        </form>
      </div>
    </div>
    </PublicRoute>
  );
}
