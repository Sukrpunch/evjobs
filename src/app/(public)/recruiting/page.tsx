import { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle, Users, Search, Briefcase, DollarSign,
  ArrowRight, Star, Shield, Zap, Clock,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'BESS Recruiting Services — Expert Battery Storage Talent Acquisition',
  description:
    'BESSjobs.com offers expert BESS recruiting services. Contingency, retained, and embedded recruiting for battery energy storage companies. 22% contingency. 90-day guarantee.',
};

const TIERS = [
  {
    name: 'On Demand',
    model: 'Contingency',
    price: '22% of base salary',
    sub: 'Only pay when we place',
    description:
      "The lowest-risk way to access our BESS talent network. We source, screen, and present qualified candidates — you only pay our fee when you make a hire.",
    features: [
      'Dedicated BESS recruiter on your role',
      'Active sourcing from our BESS candidate network',
      'Thorough candidate screening and skills assessment',
      'Coordinated interview process management',
      '90-day replacement guarantee',
      'No upfront cost',
    ],
    cta: 'Start a Search',
    highlight: false,
    badge: null,
  },
  {
    name: 'Priority Search',
    model: 'Retained',
    price: '$5,000 upfront + 18% on placement',
    sub: 'Upfront fee credited to final placement',
    description:
      "For senior, confidential, or hard-to-fill roles where you need a committed search partner working exclusively on your position. We prioritize your role and move faster.",
    features: [
      'Exclusive, dedicated search — your role is our priority',
      '$5,000 engagement fee credited to final placement fee',
      'Detailed position specification and market mapping',
      'Passive candidate outreach at the senior level',
      'Comprehensive candidate evaluation and interview prep',
      '90-day replacement guarantee',
      'Weekly search progress reports',
    ],
    cta: 'Start a Retained Search',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Embedded Recruiting',
    model: 'Monthly Retainer',
    price: 'From $7,500 / month',
    sub: '$7,500 for 1 role · $13,000 for 3 roles',
    description:
      "For companies with ongoing BESS hiring needs. We become your outsourced BESS recruiting team — continuously building your pipeline, managing searches, and delivering candidates.",
    features: [
      'Dedicated BESS recruiter embedded with your team',
      'Multiple simultaneous role searches',
      'Continuous pipeline building and talent mapping',
      'Monthly talent market reports',
      'Priority access to our BESS candidate database',
      'Quarterly hiring strategy review',
      'Reduced per-placement rate for volume hires',
    ],
    cta: 'Talk to Us',
    highlight: false,
    badge: 'Best for Volume',
  },
];

const PROCESS = [
  {
    step: '01',
    title: 'Discovery Call',
    desc: 'We learn your role requirements, team culture, compensation range, and ideal timeline. We ask the right questions because we know BESS.',
  },
  {
    step: '02',
    title: 'Active Sourcing',
    desc: "We reach into our BESS professional network — LinkedIn, our candidate database, referrals, and industry contacts — to identify qualified candidates who aren't on job boards.",
  },
  {
    step: '03',
    title: 'Screening & Assessment',
    desc: 'Every candidate we present is thoroughly screened for technical competency, culture fit, and genuine interest. We only send you people worth your time.',
  },
  {
    step: '04',
    title: 'Interview Management',
    desc: 'We coordinate scheduling, prep candidates, and gather feedback from both sides to keep the process moving efficiently.',
  },
  {
    step: '05',
    title: 'Offer & Close',
    desc: 'We manage offer negotiations, help navigate counteroffers, and ensure a smooth acceptance. Our candidates start.',
  },
  {
    step: '06',
    title: '90-Day Guarantee',
    desc: "If your hire leaves within 90 days for any reason, we replace them at no additional fee. We stand behind every placement we make.",
  },
];

const WHY_BESSJOBS = [
  {
    icon: <Zap size={22} className="text-emerald-600" />,
    title: 'We Only Do BESS',
    desc: "We don't recruit for solar, wind, or general energy. Just BESS. That means deeper candidate relationships, faster searches, and hires who actually know the space.",
  },
  {
    icon: <Users size={22} className="text-emerald-600" />,
    title: 'Existing BESS Network',
    desc: "Our candidates aren't just job board applicants — they're professionals in our network: commissioning engineers, project developers, systems engineers, and executives across every major market.",
  },
  {
    icon: <Search size={22} className="text-emerald-600" />,
    title: 'Technical Fluency',
    desc: 'We speak your language — BMS, PCS, ERCOT interconnection, NFPA 855, LFP chemistry. We screen for the right things because we understand what you actually need.',
  },
  {
    icon: <Shield size={22} className="text-emerald-600" />,
    title: '90-Day Guarantee',
    desc: "Every contingency and retained placement comes with a 90-day guarantee. If the hire doesn't work out, we recruit again at no charge.",
  },
  {
    icon: <Clock size={22} className="text-emerald-600" />,
    title: 'Fast Time-to-Hire',
    desc: "Our focused market presence means we can present qualified BESS candidates faster than generalist firms who have to start from scratch.",
  },
  {
    icon: <Star size={22} className="text-emerald-600" />,
    title: 'Senior + Niche Roles',
    desc: "We specialize in the hard-to-fill roles: senior PMs, commissioning managers, systems engineers, and ERCOT/CAISO market specialists. The roles generalists struggle with.",
  },
];

const ROLES_WE_FILL = [
  'BESS Project Manager', 'BESS Systems Engineer', 'Commissioning Manager',
  'Commissioning Engineer', 'BESS Project Developer', 'Controls / SCADA Engineer',
  'O&M Manager', 'Field Technician / Service Tech', 'Director of Development',
  'VP of Operations', 'BESS Sales Executive', 'Finance / Investment Analyst',
  'Policy & Regulatory Affairs', 'Director of Engineering', 'Site Manager',
];

export default function RecruitingPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-700 text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full">
            <Zap size={14} fill="currentColor" /> Expert BESS Recruiting
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Find the BESS Talent<br />
            <span className="text-emerald-400">You Can&apos;t Find Anywhere Else.</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            We&apos;re not a generalist staffing firm. We recruit exclusively for the battery energy
            storage industry — and we know every corner of this market.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href="#contact"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg"
            >
              Start a Search →
            </a>
            <a
              href="#tiers"
              className="border-2 border-white/30 hover:border-white text-white font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              View Pricing
            </a>
          </div>
          <p className="text-slate-500 text-sm pt-2">
            22% contingency · 90-day guarantee · No placement, no fee
          </p>
        </div>
      </section>

      {/* Why BESSjobs Recruiting */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Why BESSjobs Recruiting?</h2>
            <p className="text-slate-500 mt-2 max-w-xl mx-auto">
              The BESS talent market is thin and specialized. You need a recruiter who lives in it.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_BESSJOBS.map((item) => (
              <div key={item.title} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing tiers */}
      <section id="tiers" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Recruiting Service Tiers</h2>
            <p className="text-slate-500 mt-2">Choose the model that fits your hiring needs.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border p-7 space-y-5 relative ${
                  tier.highlight
                    ? 'border-emerald-400 ring-2 ring-emerald-200 shadow-lg bg-white'
                    : 'border-slate-200 bg-white'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                    {tier.badge}
                  </div>
                )}
                <div className="space-y-1">
                  <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest">{tier.model}</div>
                  <h3 className="text-xl font-bold text-slate-900">{tier.name}</h3>
                  <p className="text-2xl font-extrabold text-slate-900">{tier.price}</p>
                  <p className="text-xs text-slate-400">{tier.sub}</p>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">{tier.description}</p>
                <ul className="space-y-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block w-full text-center font-semibold py-3 rounded-xl transition-colors ${
                    tier.highlight
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles we fill */}
      <section className="py-14 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">Roles We Fill</h2>
          <p className="text-slate-500">Every discipline in the BESS industry. Senior to entry level.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {ROLES_WE_FILL.map((role) => (
              <span
                key={role}
                className="bg-white border border-slate-200 text-slate-700 text-sm font-medium px-4 py-2 rounded-full"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">How Our Search Process Works</h2>
          </div>
          <div className="space-y-6">
            {PROCESS.map((step, i) => (
              <div key={step.step} className="flex gap-5 items-start">
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center text-lg font-extrabold shrink-0">
                  {step.step}
                </div>
                <div className="space-y-1 pt-1.5">
                  <h3 className="font-bold text-slate-900 text-lg">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For candidates */}
      <section className="py-14 px-4 bg-emerald-50 border-y border-emerald-200">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-8">
          <div className="flex-1 space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">Are You a BESS Professional?</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              We place BESS candidates in roles that match their skills, experience, and goals —
              and we never share your contact info without your permission.
              Submit your resume and let us go to work for you.
            </p>
            <ul className="space-y-1.5">
              {[
                'Free for candidates — always',
                'We build your profile from your resume',
                'Access to unlisted / confidential roles',
                'Salary negotiation support',
              ].map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle size={14} className="text-emerald-600 shrink-0" /> {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="shrink-0">
            <Link
              href="/candidates"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-7 py-4 rounded-xl transition-colors"
            >
              Submit My Resume <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-slate-900">Start a Search</h2>
            <p className="text-slate-500">
              Tell us about the role you need to fill. We&apos;ll follow up within one business day.
            </p>
          </div>
          <form
            className="bg-slate-50 border border-slate-200 rounded-2xl p-7 space-y-5"
            action="mailto:recruiting@bessjobs.com"
            method="get"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Your Name *</label>
                <input
                  type="text" name="name" required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  placeholder="Jane Smith"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Company *</label>
                <input
                  type="text" name="company" required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  placeholder="Acme Energy Storage"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Work Email *</label>
              <input
                type="email" name="email" required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                placeholder="you@company.com"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Role You Need to Fill *</label>
              <input
                type="text" name="role" required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                placeholder="e.g. BESS Commissioning Manager"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Recruiting Model</label>
              <select
                name="model"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              >
                <option value="">Not sure yet — let&apos;s talk</option>
                <option value="contingency">On Demand — Contingency (22%)</option>
                <option value="retained">Priority Search — Retained</option>
                <option value="embedded">Embedded Recruiting — Monthly Retainer</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Tell Us About the Role</label>
              <textarea
                rows={4}
                name="body"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white resize-none"
                placeholder="Location, experience required, salary range, timeline, any context that helps..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition-colors"
            >
              Submit Inquiry →
            </button>
            <p className="text-xs text-slate-400 text-center">
              Or email us directly at{' '}
              <a href="mailto:recruiting@bessjobs.com" className="text-emerald-700 hover:underline">
                recruiting@bessjobs.com
              </a>
            </p>
          </form>
        </div>
      </section>

    </div>
  );
}
