import Link from 'next/link';
import {
  Search,
  Briefcase,
  Users,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Zap,
  Building2,
  MapPin,
  Clock,
} from 'lucide-react';
import { NewsletterSignup } from '@/components/newsletter/NewsletterSignup';

// ── Static placeholder data (replace with Supabase queries later) ──
const STATS = [
  { label: 'Active Jobs', value: '0', note: 'Be the first to post' },
  { label: 'BESS Professionals', value: '0', note: 'Growing daily' },
  { label: 'Companies Hiring', value: '0', note: 'Join for free' },
];

const JOB_CATEGORIES = [
  { label: 'Project Development', slug: 'project-development', icon: '🏗️' },
  { label: 'Engineering', slug: 'engineering', icon: '⚙️' },
  { label: 'Operations & Maintenance', slug: 'operations-maintenance', icon: '🔧' },
  { label: 'Commissioning', slug: 'commissioning', icon: '🔌' },
  { label: 'Sales & Business Dev', slug: 'sales-business-development', icon: '📈' },
  { label: 'Finance & Investment', slug: 'finance-investment', icon: '💼' },
  { label: 'Policy & Regulatory', slug: 'policy-regulatory', icon: '📋' },
  { label: 'Software & Controls', slug: 'software-controls', icon: '💻' },
];

const EMPLOYER_BENEFITS = [
  'Post unlimited jobs — free during launch',
  'Reach BESS-focused professionals only',
  'Searchable resume database (coming soon)',
  'Simple employer dashboard',
  'Listings auto-renewed or expired at 30 days',
  'Featured placement options available',
];

const CANDIDATE_BENEFITS = [
  'Just send us your resume — we build your profile',
  'Only BESS-relevant opportunities',
  'Your contact info stays private until you approve',
  'Set job alerts for new matching listings',
  'Free, always',
];

export default function HomePage() {
  return (
    <div className="flex flex-col">

      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-700 text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full">
            <Zap size={14} fill="currentColor" />
            Founded by BESS Industry Veterans · The #1 Job Board for Energy Storage
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Battery Energy Storage<br />
            <span className="text-emerald-400">Jobs, Simplified.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Connect BESS professionals with the companies building the grid of
            the future. Purpose-built for the energy storage industry.
          </p>

          {/* Search bar */}
          <form
            action="/jobs"
            method="get"
            className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mt-8"
          >
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                name="q"
                placeholder="Job title, keyword, or company..."
                className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white/15 transition"
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors whitespace-nowrap"
            >
              Search Jobs
            </button>
          </form>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-2 pt-2 text-sm text-slate-400">
            <span>Popular:</span>
            {['Project Manager', 'Commissioning Engineer', 'Field Technician', 'Developer'].map((term) => (
              <Link
                key={term}
                href={`/jobs?q=${encodeURIComponent(term)}`}
                className="hover:text-emerald-400 transition-colors underline underline-offset-2"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-emerald-600 py-10 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-white">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-extrabold">{s.value}</div>
              <div className="text-lg font-semibold mt-1">{s.label}</div>
              <div className="text-emerald-200 text-sm mt-0.5">{s.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── JOB CATEGORIES ── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Browse by Category</h2>
            <p className="text-slate-500 mt-2">Every role in the BESS ecosystem, in one place.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {JOB_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/jobs?category=${cat.slug}`}
                className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col items-center gap-3 hover:border-emerald-400 hover:shadow-md transition-all group text-center"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-sm font-semibold text-slate-700 group-hover:text-emerald-700 transition-colors">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:underline"
            >
              View all open positions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOR EMPLOYERS & CANDIDATES (split value props) ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Employers */}
          <div className="bg-slate-900 text-white rounded-2xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Building2 size={20} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold">For Employers</h2>
            </div>
            <p className="text-slate-300">
              Stop wading through unqualified applicants on generic boards.
              Every candidate on BESSjobs.com is in the industry.
            </p>
            <ul className="space-y-3">
              {EMPLOYER_BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
            <Link
              href="/employers/post-job"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Post a Job — Free <ArrowRight size={16} />
            </Link>
          </div>

          {/* Candidates */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Users size={20} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">For Candidates</h2>
            </div>
            <p className="text-slate-600">
              Your next BESS role is here. Browse curated openings or let us
              put your profile in front of every BESS employer on the platform.
            </p>
            <ul className="space-y-3">
              {CANDIDATE_BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Browse Jobs <ArrowRight size={16} />
              </Link>
              <Link
                href="/candidates"
                className="inline-flex items-center gap-2 border-2 border-emerald-600 text-emerald-700 font-semibold px-6 py-3 rounded-xl hover:bg-emerald-100 transition-colors"
              >
                Upload Resume
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ── WHY BESS JOBS ── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-bold text-slate-900">Why a Dedicated BESS Job Board?</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            The BESS industry is exploding. Gigawatts of storage are being deployed
            every quarter — and the talent race is on. Generic job boards can't keep up.
          </p>
        </div>
        <div className="max-w-5xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: <TrendingUp size={28} className="text-emerald-600" />,
              title: 'Industry-Specific',
              desc: 'Every listing, every candidate, every search is BESS-focused. No noise.',
            },
            {
              icon: <Search size={28} className="text-emerald-600" />,
              title: 'Built for How BESS Hiring Works',
              desc: 'Search by role type, market (ERCOT, CAISO, PJM), and technical specialty.',
            },
            {
              icon: <Briefcase size={28} className="text-emerald-600" />,
              title: 'Trusted by the Industry',
              desc: 'We\'re BESS people building tools for BESS people. This is our space too.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              {item.icon}
              <h3 className="font-bold text-slate-900 text-lg">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── RECRUITING SERVICES ── */}
      <section className="py-16 px-4 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 bg-emerald-900/60 border border-emerald-700 text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full">
                ⚡ Expert Recruiting Services
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Need More Than a Job Board?
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                Our BESS recruiting team actively sources, screens, and places candidates
                for your open roles. We know this industry inside and out — and we only
                work in BESS.
              </p>
              <ul className="space-y-3">
                {[
                  'Contingency search — 22% of base salary, only pay on placement',
                  'Retained search for senior & hard-to-fill roles',
                  'Embedded recruiting for high-volume hiring teams',
                  '90-day replacement guarantee on every placement',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle size={15} className="text-emerald-400 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/recruiting"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl transition-colors"
                >
                  Learn About Recruiting <ArrowRight size={16} />
                </Link>
                <Link
                  href="/recruiting#contact"
                  className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
                >
                  Start a Search
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'On Demand', sub: 'Contingency', price: '22% of base salary', note: 'No hire, no fee' },
                { title: 'Priority Search', sub: 'Retained', price: '$5,000 + 18%', note: 'Exclusive, dedicated search' },
                { title: 'Embedded', sub: 'Monthly Retainer', price: 'From $7,500/mo', note: 'Your outsourced BESS team' },
                { title: '90-Day', sub: 'Guarantee', price: 'Every Placement', note: "We stand behind our work" },
              ].map((card) => (
                <div key={card.title} className="bg-slate-800 border border-slate-700 rounded-xl p-5 space-y-1.5">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">{card.sub}</div>
                  <div className="font-bold text-white">{card.title}</div>
                  <div className="text-emerald-300 font-semibold text-sm">{card.price}</div>
                  <div className="text-slate-500 text-xs">{card.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER CTA ── */}
      <section className="bg-slate-950 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Zap size={20} className="text-white" fill="white" />
            </div>
            <div className="text-left">
              <p className="text-xl font-black text-white leading-none">Charged</p>
              <p className="text-xs text-emerald-400 font-medium tracking-widest uppercase">presented by BESSjobs.com</p>
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Stay ahead of the BESS industry</h2>
            <p className="text-slate-400">
              Jobs, market moves, project news, and insights — delivered to your inbox every week. Free.
            </p>
          </div>
          <div className="max-w-md mx-auto">
            <NewsletterSignup />
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="bg-emerald-600 py-16 px-4 text-white text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-3xl font-bold">Ready to get started?</h2>
          <p className="text-emerald-100 text-lg">
            Posting is free during our launch period. Get your jobs in front of
            the BESS talent pool today.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/employers/post-job"
              className="bg-white text-emerald-700 font-bold px-8 py-3.5 rounded-xl hover:bg-emerald-50 transition-colors"
            >
              Post a Job — Free
            </Link>
            <Link
              href="/jobs"
              className="border-2 border-white text-white font-bold px-8 py-3.5 rounded-xl hover:bg-emerald-700 transition-colors"
            >
              Find Jobs
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
