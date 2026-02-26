import Link from 'next/link';
import { CheckCircle2, ArrowRight, LayoutDashboard } from 'lucide-react';

const PLAN_LABELS: Record<string, string> = {
  single: 'Single Job Post',
  bundle: '5-Job Bundle',
  unlimited: 'Unlimited Monthly',
  resume_db: 'Resume Database Access',
};

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; session_id?: string }>;
}) {
  const { plan } = await searchParams;
  const planLabel = plan ? (PLAN_LABELS[plan] ?? plan) : 'your plan';

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="text-emerald-600" size={44} />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">Payment Confirmed!</h1>
          <p className="text-slate-500 text-sm">
            You&apos;re now on the <span className="font-semibold text-slate-700">{planLabel}</span>.
            Your account has been upgraded.
          </p>
        </div>

        {/* What's next */}
        <div className="bg-slate-50 rounded-xl p-4 text-left space-y-3">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">What's next</p>
          <ul className="space-y-2 text-sm text-slate-700">
            {plan === 'resume_db' ? (
              <>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-emerald-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>Browse candidate profiles in your dashboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-emerald-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>Unlock candidate contact info with one click</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-emerald-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>Reach out directly — no middleman</span>
                </li>
              </>
            ) : (
              <>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-emerald-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>Post your first job from your dashboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-emerald-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>Your listing goes live immediately after review</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-emerald-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>Receive applications directly in your dashboard</span>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/dashboard/employer"
            className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm"
          >
            <LayoutDashboard size={16} />
            Go to Dashboard
          </Link>
          {plan !== 'resume_db' && (
            <Link
              href="/dashboard/employer/post"
              className="flex-1 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm"
            >
              Post a Job
              <ArrowRight size={16} />
            </Link>
          )}
        </div>

        <p className="text-xs text-slate-400">
          A receipt has been sent to your email.{' '}
          <Link href="/contact" className="underline hover:text-slate-600">
            Need help?
          </Link>
        </p>
      </div>
    </main>
  );
}
