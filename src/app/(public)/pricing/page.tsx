import { Metadata } from 'next';
import { CheckCircle, Zap } from 'lucide-react';
import Link from 'next/link';
import { CheckoutButton } from '@/components/stripe/CheckoutButton';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'BESSjobs.com pricing. Free during our launch period — post unlimited jobs at no cost.',
};

const LAUNCH_END_DATE = process.env.NEXT_PUBLIC_FREE_LAUNCH_END_DATE ?? 'July 4, 2026';

// Early-bird: 50% off June 4 – July 4, 2026
const now = new Date();
const EARLY_BIRD_START = new Date('2026-06-04T00:00:00');
const LAUNCH_DATE = new Date('2026-07-04T00:00:00');
const isEarlyBird = now >= EARLY_BIRD_START && now < LAUNCH_DATE;

const PLANS: {
  key: 'single' | 'bundle' | 'unlimited';
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlight: boolean;
  badge?: string;
}[] = [
  {
    key: 'single',
    name: 'Single Post',
    price: 299,
    period: 'per listing',
    description: 'Perfect for occasional hiring.',
    features: [
      '1 job listing',
      'Active for 30 days',
      'Standard placement',
      'Applicant notifications',
      'Employer dashboard access',
    ],
    cta: 'Post a Job',
    highlight: false,
  },
  {
    key: 'bundle',
    name: 'Bundle',
    price: 799,
    period: '5 listings',
    description: 'Best value for growing teams.',
    features: [
      '5 job listings',
      'Each active for 60 days',
      'Priority placement',
      'Applicant notifications',
      'Employer dashboard access',
      'Save $696 vs single posts',
    ],
    cta: 'Get the Bundle',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    key: 'unlimited',
    name: 'Unlimited',
    price: 499,
    period: 'per month',
    description: 'For high-volume recruiters and staffing firms.',
    features: [
      'Unlimited job listings',
      'Auto-renew listings',
      'Priority placement',
      'Applicant notifications',
      'Employer dashboard access',
      'Priority support',
    ],
    cta: 'Start Unlimited',
    highlight: false,
  },
];

const RESUME_DB = {
  name: 'Resume Database',
  price: 299,
  period: 'per month',
  description:
    'Search our BESS candidate database. Contact info stays cloaked until you unlock a profile.',
  features: [
    'Full candidate profile search',
    'Filter by skills, experience, location',
    'Unlock contact info per candidate',
    'Download resumes',
    'Track your unlocks',
    'Can be added to any plan',
  ],
};

export default function PricingPage() {
  const freeLaunch = process.env.FREE_LAUNCH_MODE === 'true';
  const earlyBird = isEarlyBird;
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-white border-b border-slate-200 py-14 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Launch badge */}
          {earlyBird ? (
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-300 text-amber-700 text-sm font-semibold px-5 py-2 rounded-full">
              <Zap size={15} fill="currentColor" />
              ⚡ Early-Bird Special — 50% off all plans through July 4, 2026
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-300 text-emerald-700 text-sm font-semibold px-5 py-2 rounded-full">
              <Zap size={15} fill="currentColor" />
              FREE during our launch period — pricing takes effect {LAUNCH_END_DATE}
            </div>
          )}

          <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">
            Simple, Transparent Pricing
          </h1>
          <p className="text-slate-500 text-lg">
            {earlyBird
              ? <>Lock in <strong>50% off</strong> through July 4, 2026. Full pricing takes effect on Independence Day.</>
              : <>Post jobs for free until <strong>{LAUNCH_END_DATE}</strong>. Lock in your account now — no credit card required during the free period.</>
            }
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl border p-7 space-y-5 relative ${
                plan.highlight
                  ? 'border-emerald-400 ring-2 ring-emerald-200 shadow-lg'
                  : 'border-slate-200'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                  {plan.badge}
                </div>
              )}

              <div>
                <h2 className="text-xl font-bold text-slate-900">{plan.name}</h2>
                <p className="text-sm text-slate-500 mt-1">{plan.description}</p>
              </div>

              {/* Price display */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-slate-400 line-through decoration-red-400 decoration-2">
                    ${plan.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-slate-400 line-through">{plan.period}</span>
                </div>
                {earlyBird ? (
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold text-amber-600">
                        ${Math.round(plan.price * 0.5).toLocaleString()}
                      </span>
                      <span className="text-sm text-slate-500">{plan.period}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full">
                      <Zap size={12} fill="currentColor" />
                      50% off — through July 4
                    </div>
                  </div>
                ) : freeLaunch ? (
                  <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full">
                    <Zap size={12} fill="currentColor" />
                    FREE until {LAUNCH_END_DATE}
                  </div>
                ) : null}
              </div>

              <ul className="space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <CheckoutButton
                plan={plan.key}
                label={freeLaunch ? `${plan.cta} — Free Now` : plan.cta}
                variant={plan.highlight ? 'primary' : 'outline'}
                freeLaunch={freeLaunch}
              />
            </div>
          ))}
        </div>

        {/* Resume database add-on */}
        <div className="mt-10 bg-slate-900 text-white rounded-2xl p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div>
                <h2 className="text-xl font-bold">{RESUME_DB.name}</h2>
                <p className="text-slate-400 text-sm mt-1">{RESUME_DB.description}</p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {RESUME_DB.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center md:text-right shrink-0 space-y-3">
              <div>
                <div className="text-4xl font-extrabold text-slate-400 line-through decoration-red-400 decoration-2">
                  ${RESUME_DB.price}/mo
                </div>
                {earlyBird ? (
                  <div className="mt-1 space-y-1">
                    <div className="text-3xl font-extrabold text-amber-400">${Math.round(RESUME_DB.price * 0.5)}/mo</div>
                    <div className="inline-flex items-center gap-1.5 bg-amber-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                      <Zap size={12} fill="currentColor" />
                      50% off — through July 4
                    </div>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-sm font-semibold px-3 py-1 rounded-full mt-2">
                    <Zap size={12} fill="currentColor" />
                    FREE until {LAUNCH_END_DATE}
                  </div>
                )}
              </div>
              <CheckoutButton
                plan="resume_db"
                label={freeLaunch ? 'Access Resume DB — Free' : 'Access Resume Database'}
                variant="white"
                freeLaunch={freeLaunch}
              />
            </div>
          </div>
        </div>

        {/* FAQ note */}
        <div className="mt-12 bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-2">
          <p className="font-semibold text-slate-800">
            Questions? We&apos;re happy to help.
          </p>
          <p className="text-sm text-slate-500">
            All prices are in USD. Listing plans are per job post. Subscription plans are month-to-month,
            cancel any time. Pricing subject to change with notice.
          </p>
          <a
            href="mailto:hello@bessjobs.com"
            className="text-sm text-emerald-700 font-medium hover:underline"
          >
            Contact us →
          </a>
        </div>
      </section>
    </div>
  );
}
