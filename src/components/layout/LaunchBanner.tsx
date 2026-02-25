'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

const LAUNCH_END_DATE = process.env.NEXT_PUBLIC_FREE_LAUNCH_END_DATE || 'TBD';

export function LaunchBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="bg-emerald-600 text-white text-sm py-2 px-4 flex items-center justify-center gap-3 relative">
      <span className="font-medium">🎉 Free Launch:</span>
      <span>
        Post unlimited jobs for free until{' '}
        <strong>{LAUNCH_END_DATE}</strong>. No credit card required.
      </span>
      <a
        href="/employers/post-job"
        className="underline font-semibold hover:text-emerald-100 transition-colors"
      >
        Post a Job →
      </a>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss banner"
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
      >
        <X size={16} />
      </button>
    </div>
  );
}
