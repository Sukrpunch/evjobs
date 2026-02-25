'use client';

import { useState } from 'react';
import { Bell, CheckCircle } from 'lucide-react';

export function JobAlertSignup({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/alerts/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to subscribe');
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className={`flex items-center gap-3 ${compact ? 'text-sm' : ''}`}>
        <CheckCircle size={compact ? 18 : 22} className="text-emerald-500 shrink-0" />
        <div>
          <p className="font-semibold text-slate-900">You&apos;re subscribed!</p>
          {!compact && <p className="text-slate-500 text-sm">We&apos;ll email you when new BESS jobs match your preferences.</p>}
        </div>
      </div>
    );
  }

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button type="submit" disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap disabled:opacity-60">
          {loading ? '...' : 'Get Alerts'}
        </button>
      </form>
    );
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-7 text-white space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shrink-0">
          <Bell size={20} className="text-white" />
        </div>
        <div>
          <h3 className="font-bold text-lg">Get Job Alerts</h3>
          <p className="text-slate-400 text-sm">New BESS jobs delivered to your inbox.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
        />
        <button type="submit" disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors whitespace-nowrap disabled:opacity-60">
          {loading ? 'Subscribing...' : '⚡ Subscribe — Free'}
        </button>
      </form>

      {error && <p className="text-red-400 text-xs">{error}</p>}
      <p className="text-xs text-slate-500">No spam. Unsubscribe anytime.</p>
    </div>
  );
}
