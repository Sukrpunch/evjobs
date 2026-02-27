import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, ArrowRight, Users, Search, Zap, BarChart3, RefreshCw, Lock, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'For Employers — Post BESS Jobs',
  description:
    'Post BESS jobs and reach the most qualified battery energy storage talent. Free during our launch period.',
};

const FEATURES = [
  {
    icon: <Users size={22} className="text-emerald-600" />,
    title: 'BESS-Only Talent Pool',
    desc: 'Every candidate on BESSjobs.com has real energy storage experience. No wading through irrelevant applicants.',
  },
  {
    icon: <Search size={22} className="text-emerald-600" />,
    title: 'Searchable Resume Database',
    desc: 'Browse our candidate pool by skills, experience, location, and role type. Contact info stays cloaked until you unlock.',
  },
  {
    icon: <RefreshCw size={22} className="text-emerald-600" />,
    title: 'Auto-Expiry & Renewal',
    desc: 'Listings automatically expire after 30 days. No stale jobs. Easy renewal to keep your pipeline fresh.',
  },
  {
    icon: <Zap size={22} className="text-emerald-600" />,
    title: 'Simple Employer Dashboard',
    desc: 'Post, manage, and track all your listings in one place. See applicants, manage status, renew or close.',
  },
  {
    icon: <BarChart3 size={22} className="text-emerald-600" />,
    title: 'Featured Placement',
    desc: 'Boost your listings to the top of search results and homepage. Get seen first by the best candidates.',
  },
  {
    icon: <Lock size={22} className="text-emerald-600" />,
    title: 'Privacy-First Candidate Profiles',
    desc: 'Candidates trust us because we protect their data. That trust means more quality candidates on the platform.',
  },
];

const STEPS = [
  { step: '01', title: 'Create Your Account', desc: 'Free signup. No credit card required during the launch period.' },
  { step: '02', title: 'Post Your Job', desc: 'Fill out the job details — role, location, salary range, description. Takes under 5 minutes.' },
  { step: '03', title: 'Reach BESS Talent', desc: 'Your listing goes live immediately and is searchable by our BESS candidate pool.' },
  { step: '04', title: 'Review & Hire', desc: 'Manage applicants in your dashboard. Unlock candidate profiles to make contact.' },
];

export default function EmployersPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-700 text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full">
            <Zap size={14} fill="currentColor" />
            Founded by BESS Industry Veterans · Free during launch
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Hire BESS Talent<br />
            <span className="text-emerald-400">Without the Noise.</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            BESSjobs.com is the only job board built exclusively for the battery
            energy storage industry. Every candidate here is in your space.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/employers/post-job"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Post a Job — Free
            </Link>
            <Link
              href="/pricing"
              className="border-2 border-white/30 hover:border-white text-white font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              View Pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Everything You Need to Hire in BESS</h2>
            <p className="text-slate-500 mt-2">Built specifically for how BESS hiring actually works.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-center">
                  {f.icon}
                </div>
                <h3 className="font-bold text-slate-900">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">How It Works</h2>
          </div>
          <div className="space-y-6">
            {STEPS.map((s) => (
              <div key={s.step} className="flex gap-5 items-start">
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center text-lg font-extrabold shrink-0">
                  {s.step}
                </div>
                <div className="space-y-1 pt-1">
                  <h3 className="font-bold text-slate-900 text-lg">{s.title}</h3>
                  <p className="text-slate-500">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruiting services callout */}
      <section className="py-14 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <Star size={16} fill="currentColor" /> Premium Service
            </div>
            <h2 className="text-2xl font-bold">Need us to recruit for you?</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Don&apos;t have time to sift through applicants? Our BESS recruiting team will source,
              screen, and place candidates directly. We only work in battery storage — no generalist recruiters, no noise.
            </p>
            <ul className="space-y-2">
              {[
                'Contingency — 22%, only pay when you hire',
                'Retained search for senior roles',
                'Embedded recruiting for ongoing hiring needs',
                '90-day guarantee on every placement',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle size={13} className="text-emerald-400 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="shrink-0 text-center space-y-3">
            <Link
              href="/recruiting"
              className="block bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
            >
              Recruiting Services →
            </Link>
            <Link
              href="/recruiting#contact"
              className="block text-sm text-slate-400 hover:text-white transition-colors"
            >
              Start a search today
            </Link>
          </div>
        </div>
      </section>

      {/* Free launch CTA */}
      <section className="py-16 px-4 bg-emerald-600 text-white text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-3xl font-bold">We&apos;re in free launch mode. Take advantage.</h2>
          <p className="text-emerald-100 text-lg">
            Post unlimited jobs at no cost. Build your employer profile. Start getting in
            front of BESS candidates today — before pricing kicks in.
          </p>
          <ul className="flex flex-wrap justify-center gap-4 text-sm text-emerald-100 font-medium">
            {[
              '✓ Unlimited job posts',
              '✓ No credit card',
              '✓ Cancel anytime',
              '✓ Full dashboard access',
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link
            href="/employers/post-job"
            className="inline-flex items-center gap-2 bg-white text-emerald-700 font-bold px-8 py-4 rounded-xl hover:bg-emerald-50 transition-colors"
          >
            Post Your First Job <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}
