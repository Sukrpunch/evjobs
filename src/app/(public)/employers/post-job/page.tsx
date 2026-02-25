import { Metadata } from 'next';
import { Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Post a Job',
  description: 'Post a BESS job on BESSjobs.com. Free during our launch period.',
};

// Full employer account + job posting form coming in next build phase.
// This page will include: company profile setup, job details form, Stripe integration.

export default function PostJobPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
          <Zap size={32} className="text-white" fill="white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Post a Job</h1>
        <p className="text-slate-500 leading-relaxed">
          Our employer registration and job posting form is being finalized.
          In the meantime, email us at{' '}
          <a
            href="mailto:employers@bessjobs.com"
            className="text-emerald-700 font-medium hover:underline"
          >
            employers@bessjobs.com
          </a>{' '}
          and we&apos;ll get your listing live within 24 hours — free.
        </p>
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-800">
          <strong>🎉 Free Launch:</strong> Post unlimited jobs at no cost during our launch period.
          No credit card ever required until pricing goes into effect.
        </div>
        <a
          href="mailto:employers@bessjobs.com?subject=Post a Job on BESSjobs.com"
          className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl transition-colors"
        >
          Email Us to Post →
        </a>
      </div>
    </div>
  );
}
