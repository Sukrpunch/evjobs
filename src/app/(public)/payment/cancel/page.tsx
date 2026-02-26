import Link from 'next/link';
import { XCircle, ArrowLeft, HelpCircle } from 'lucide-react';

const PLAN_LABELS: Record<string, string> = {
  single: 'Single Job Post — $299',
  bundle: '5-Job Bundle — $799',
  unlimited: 'Unlimited Monthly — $499/mo',
  resume_db: 'Resume Database — $299/mo',
};

export default async function PaymentCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;
  const planLabel = plan ? (PLAN_LABELS[plan] ?? plan) : null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
            <XCircle className="text-slate-400" size={44} />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">Payment Cancelled</h1>
          <p className="text-slate-500 text-sm">
            No worries — your payment was not processed and nothing was charged.
            {planLabel && (
              <span className="block mt-1 text-slate-600 font-medium">{planLabel}</span>
            )}
          </p>
        </div>

        {/* Free launch reminder */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-left space-y-2">
          <p className="text-sm font-semibold text-emerald-800 flex items-center gap-2">
            <span>🎉</span> Remember — we&apos;re in free launch mode
          </p>
          <p className="text-sm text-emerald-700">
            All job postings are free during our launch period. Post your first role now,
            no payment required.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/pricing"
            className="flex-1 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Back to Pricing
          </Link>
          <Link
            href="/contact"
            className="flex-1 flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl transition-colors text-sm"
          >
            <HelpCircle size={16} />
            Have Questions?
          </Link>
        </div>

        <p className="text-xs text-slate-400">
          Ready to post for free?{' '}
          <Link href="/dashboard/employer/post" className="underline hover:text-slate-600">
            Post a job →
          </Link>
        </p>
      </div>
    </main>
  );
}
