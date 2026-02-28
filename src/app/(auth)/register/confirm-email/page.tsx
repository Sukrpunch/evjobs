import Link from 'next/link';
import { Mail } from 'lucide-react';

export default function ConfirmEmailPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-10 max-w-md w-full text-center shadow-sm space-y-5">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
          <Mail size={28} className="text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Check your email</h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          We sent a confirmation link to your email address. Click the link to activate your account and get started.
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-500">
          Didn&apos;t get it? Check your spam folder, or{' '}
          <Link href="/register" className="text-emerald-700 font-semibold hover:underline">
            try registering again
          </Link>
          .
        </div>
        <Link
          href="/login"
          className="inline-block text-sm text-slate-400 hover:text-slate-600 transition-colors"
        >
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
