'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Zap, Eye, EyeOff, AlertCircle, Building2, User } from 'lucide-react';
import { signUp } from '@/lib/auth/actions';

type Role = 'employer' | 'candidate';

export default function RegisterPage() {
  const [role, setRole] = useState<Role>('employer');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    formData.set('role', role);

    startTransition(async () => {
      const result = await signUp(formData);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md space-y-6">

        {/* Logo */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Zap size={22} className="text-white" fill="white" />
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              BESS<span className="text-emerald-600">jobs</span>
              <span className="text-slate-400 font-normal">.com</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 mt-4">Create your account</h1>
          <p className="text-slate-500 text-sm">Free during our launch period</p>
        </div>

        {/* Role Toggle */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole('employer')}
            className={`flex items-center justify-center gap-2.5 py-3.5 rounded-xl border-2 font-semibold text-sm transition-all ${
              role === 'employer'
                ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            <Building2 size={18} />
            I&apos;m Hiring
          </button>
          <button
            type="button"
            onClick={() => setRole('candidate')}
            className={`flex items-center justify-center gap-2.5 py-3.5 rounded-xl border-2 font-semibold text-sm transition-all ${
              role === 'candidate'
                ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            <User size={18} />
            I&apos;m Job Seeking
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl p-7 space-y-4"
        >
          {error && (
            <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Your Full Name</label>
            <input
              type="text"
              name="name"
              required
              autoComplete="name"
              className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Jane Smith"
            />
          </div>

          {role === 'employer' && (
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Company Name</label>
              <input
                type="text"
                name="company_name"
                required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Acme Energy Storage Inc."
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Work Email</label>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="you@company.com"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                required
                minLength={8}
                autoComplete="new-password"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-10"
                placeholder="At least 8 characters"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="pt-1 space-y-3">
            {/* Newsletter opt-in — pre-checked, user can uncheck */}
            <label className="flex items-start gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                name="newsletter_opt_in"
                defaultChecked
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
              />
              <span className="text-xs text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors">
                Subscribe to <span className="font-semibold text-slate-700">Charged</span> — the BESS industry newsletter. Hiring trends, project news, and workforce insights. Unsubscribe anytime.
              </span>
            </label>

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              {isPending
                ? 'Creating account...'
                : role === 'employer'
                ? 'Create Employer Account — Free'
                : 'Create Candidate Account — Free'}
            </button>

            <p className="text-xs text-slate-400 text-center">
              By creating an account you agree to our{' '}
              <a href="/terms" className="underline hover:text-slate-600">Terms of Service</a>{' '}
              and{' '}
              <a href="/privacy" className="underline hover:text-slate-600">Privacy Policy</a>.
            </p>
          </div>
        </form>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link href="/login" className="text-emerald-700 font-medium hover:underline">
            Sign in →
          </Link>
        </p>
      </div>
    </div>
  );
}
