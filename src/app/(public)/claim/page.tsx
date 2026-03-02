import { Metadata } from 'next';
import Link from 'next/link';
import { BadgeCheck, Zap, Users, BarChart3, Mail, Star, ChevronRight } from 'lucide-react';
import companiesData from '@/data/companies.json';

export const metadata: Metadata = {
  title: 'Claim Your Company Profile | BESSjobs.com',
  description: 'Free BESS company profiles on BESSjobs.com. Claim yours to post jobs, attract talent, and connect with the battery energy storage industry.',
};

const companies = companiesData as any[];
const unclaimedSample = companies.filter(c => !c.claimedAt).slice(0, 12);

const BENEFITS = [
  {
    icon: Zap,
    title: 'Free job postings',
    description: 'Post your open roles to thousands of BESS professionals. No credit card required.',
    color: 'text-emerald-500 bg-emerald-50',
  },
  {
    icon: BadgeCheck,
    title: 'Verified badge',
    description: 'Stand out with a ✓ Verified badge that signals legitimacy to candidates.',
    color: 'text-blue-500 bg-blue-50',
  },
  {
    icon: Users,
    title: 'Candidate follows',
    description: 'Candidates follow your company and get notified the moment you post a new role.',
    color: 'text-purple-500 bg-purple-50',
  },
  {
    icon: BarChart3,
    title: 'Hiring analytics',
    description: 'Track page views, follower growth, and job performance in your dashboard.',
    color: 'text-orange-500 bg-orange-50',
  },
  {
    icon: Mail,
    title: 'Monthly digest',
    description: 'We send your hiring activity to your followers every month — zero effort from you.',
    color: 'text-pink-500 bg-pink-50',
  },
  {
    icon: Star,
    title: 'Featured placement',
    description: 'Claimed companies appear higher in search results and company directories.',
    color: 'text-yellow-500 bg-yellow-50',
  },
];

export default function ClaimPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <BadgeCheck size={14} /> Free — always
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Your company is already on BESSjobs.
            <span className="text-emerald-400"> Claim it.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
            We've pre-built profiles for 75 leading BESS companies. Claim yours to post jobs, attract followers, and connect with the industry's top talent — free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?type=employer"
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg">
              Claim Your Profile →
            </Link>
            <Link href="/employers"
              className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg">
              Browse Companies
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-2">Everything you get — for free</h2>
          <p className="text-slate-500 text-center mb-10">No credit card. No trial. Just claim and go.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map(({ icon: Icon, title, description, color }) => (
              <div key={title} className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                  <Icon size={18} />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unclaimed companies */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-2">These profiles are waiting to be claimed</h2>
          <p className="text-slate-500 text-center mb-10">Is your company on the list?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {unclaimedSample.map((company: any) => (
              <Link
                key={company.slug}
                href={`/employers/${company.slug}`}
                className="group bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md rounded-xl p-4 flex items-center gap-3 transition-all">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700 font-black text-sm flex-shrink-0">
                  {company.name[0]}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate group-hover:text-emerald-700 transition-colors">{company.name}</p>
                  <p className="text-xs text-slate-400 truncate">{company.headquarters}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/employers" className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm inline-flex items-center gap-1">
              View all 75 companies <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-black text-slate-900 mb-10">Claim in 60 seconds</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Create an account', desc: 'Sign up free as an employer. No credit card.' },
              { step: '02', title: 'Find your profile', desc: 'Search for your company in our directory of 75 BESS firms.' },
              { step: '03', title: 'Click Claim', desc: 'Instant access to your dashboard, job posting, and analytics.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="text-3xl font-black text-emerald-500 mb-3">{step}</div>
                <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
                <p className="text-sm text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/register?type=employer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg">
              Claim Your Profile Free <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4 bg-slate-900 text-white text-center">
        <h2 className="text-3xl font-black mb-3">The BESS talent market is moving fast.</h2>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto">
          70 GWh of storage deploying in 2026. $25B in capital. The companies with strong talent pipelines will win. Start building yours today.
        </p>
        <Link href="/register?type=employer"
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg">
          Claim Your Free Profile →
        </Link>
      </section>

    </main>
  );
}
