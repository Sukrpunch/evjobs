'use client';

import { useState } from 'react';
import { Bell, BellOff, Loader2 } from 'lucide-react';

interface Props {
  companySlug: string;
  companyName: string;
}

export function FollowCompanyButton({ companySlug, companyName }: Props) {
  const [state, setState] = useState<'idle' | 'prompting' | 'submitting' | 'done'>('idle');
  const isLoading = state === 'submitting';
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [followerCount, setFollowerCount] = useState<number | null>(null);
  const [error, setError] = useState('');

  async function handleFollow(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setState('submitting');
    setError('');

    try {
      const res = await fetch('/api/company/follow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: companySlug, email, name }),
      });
      const data = await res.json();
      if (res.ok) {
        setFollowerCount(data.followerCount);
        setState('done');
      } else {
        setError('Something went wrong. Try again.');
        setState('prompting');
      }
    } catch {
      setError('Something went wrong. Try again.');
      setState('prompting');
    }
  }

  if (state === 'done') {
    return (
      <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
        <Bell size={15} className="shrink-0" />
        <span>
          <strong>You&apos;re following {companyName}.</strong> We&apos;ll notify you when they post new roles.
          {followerCount && followerCount > 1 && (
            <span className="text-slate-500"> ({followerCount} followers)</span>
          )}
        </span>
      </div>
    );
  }

  if (state === 'prompting') {
    return (
      <form onSubmit={handleFollow} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <p className="text-sm font-semibold text-slate-800">
          Get notified when {companyName} posts new jobs
        </p>
        <input
          type="text"
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <><Loader2 size={14} className="animate-spin" /> Saving...</>
            ) : (
              <><Bell size={14} /> Follow & Get Notified</>
            )}
          </button>
          <button
            type="button"
            onClick={() => setState('idle')}
            className="px-3 py-2 text-sm text-slate-500 hover:text-slate-700 border border-slate-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
        <p className="text-xs text-slate-400">
          No spam. Only notified when {companyName} posts new BESS roles.
        </p>
      </form>
    );
  }

  return (
    <button
      onClick={() => setState('prompting')}
      className="w-full flex items-center justify-center gap-2 border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 text-sm font-semibold py-2.5 rounded-xl transition-all"
    >
      <Bell size={15} />
      Follow {companyName}
    </button>
  );
}
