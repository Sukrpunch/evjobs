'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

const LAUNCH_END_DATE = process.env.NEXT_PUBLIC_FREE_LAUNCH_END_DATE || 'July 4, 2026';

// Early-bird window: June 4 – July 4, 2026
const now = new Date();
const EARLY_BIRD_START = new Date('2026-06-04T00:00:00');
const LAUNCH_DATE = new Date('2026-07-04T00:00:00');
const isEarlyBird = now >= EARLY_BIRD_START && now < LAUNCH_DATE;

export function LaunchBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="bg-emerald-600 text-white text-sm py-2 px-4 flex items-center justify-center gap-3 relative">
      {isEarlyBird ? (
        <>
          <span className="font-medium">⚡ Early-Bird Pricing:</span>
          <span>
            50% off all plans through <strong>July 4, 2026</strong>. Lock in now before full pricing.
          </span>
        </>
      ) : (
        <>
          <span className="font-medium">🎉 Free Launch:</span>
          <span>
            Post unlimited jobs for free until{' '}
            <strong>{LAUNCH_END_DATE}</strong>. No credit card required.
          </span>
        </>
      )}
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
