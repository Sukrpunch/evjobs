'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface Props {
  plan: 'single' | 'bundle' | 'unlimited' | 'resume_db';
  label: string;
  variant?: 'primary' | 'outline' | 'white';
  className?: string;
  freeLaunch?: boolean;
}

export function CheckoutButton({ plan, label, variant = 'primary', className = '', freeLaunch = false }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // During free launch, route to post-job instead of Stripe
  if (freeLaunch) {
    const href = plan === 'resume_db' ? '/candidates' : '/dashboard/employer/post';
    return (
      <a
        href={href}
        className={getButtonClass(variant, className)}
      >
        {label}
      </a>
    );
  }

  const handleClick = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? 'Something went wrong. Please try again.');
        return;
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        onClick={handleClick}
        disabled={loading}
        className={`${getButtonClass(variant, className)} disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2`}
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {loading ? 'Redirecting...' : label}
      </button>
      {error && (
        <p className="text-red-600 text-xs text-center">{error}</p>
      )}
    </div>
  );
}

function getButtonClass(variant: string, extra: string): string {
  const base = 'w-full font-semibold py-3 rounded-xl transition-colors text-sm';
  const variants: Record<string, string> = {
    primary: `${base} bg-emerald-600 hover:bg-emerald-700 text-white`,
    outline: `${base} border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50`,
    white:   `${base} bg-white text-slate-900 hover:bg-slate-100`,
  };
  return `${variants[variant] ?? variants.primary} ${extra}`;
}
