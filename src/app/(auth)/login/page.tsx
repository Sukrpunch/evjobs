'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { signIn } from '@/lib/auth/actions';

async function handleSignIn(formData: FormData): Promise<void> {
  await signIn(formData);
}

function LoginForm() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const type = searchParams.get('type') ?? 'employer';
  const isEmailNotConfirmed = error === 'email_not_confirmed';

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-md w-full shadow-sm space-y-6">

        {/* Logo */}
        <div className="text-center space-y-1">
          <Link href="/">
            <span className="text-2xl font-extrabold text-slate-900">
              BESS<span className="text-emerald-600">jobs</span>.com
            </span>
          </Link>
          <p className="text-slate-500 text-sm">
            Sign in to your {type === 'candidate' ? 'candidate' : 'employer'} account
          </p>
        </div>

        {/* Error messages */}
        {isEmailNotConfirmed && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 space-y-2">
            <p className="font-semibold">📧 Please confirm your email first.</p>
            <p>Check your inbox for a confirmation link from BESSjobs. If you can&apos;t find it:</p>
            <Link
              href="/register"
              className="inline-block text-emerald-700 font-semibold hover:underline"
            >
              Resend confirmation email →
            </Link>
          </div>
        )}

        {error && !isEmailNotConfirmed && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
            {decodeURIComponent(error)}
          </div>
        )}

        {/* Form */}
        <form action={handleSignIn} className="space-y-4">
          <input type="hidden" name="type" value={type} />

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-700" htmlFor="password">
                Password
              </label>
              <Link href="/forgot-password" className="text-xs text-emerald-700 hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-colors text-sm"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link href={`/register?type=${type}`} className="text-emerald-700 font-semibold hover:underline">
            Create one free →
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
