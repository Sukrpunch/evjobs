import { Metadata } from 'next';
import { Zap, CheckCircle, TrendingUp, Briefcase, Users, BarChart3 } from 'lucide-react';
import { NewsletterSignup } from '@/components/newsletter/NewsletterSignup';

export const metadata: Metadata = {
  title: 'Charged — The EV Industry Newsletter | evjobs.ai',
  description: 'The weekly intelligence briefing for electric vehicle professionals. Jobs, market news, project updates, and industry insights — every week.',
};

const BENEFITS = [
  { icon: Briefcase, text: 'Top EV job openings curated weekly' },
  { icon: TrendingUp, text: 'Market moves, funding rounds, project announcements' },
  { icon: BarChart3, text: 'ISO market updates — ERCOT, CAISO, PJM, and more' },
  { icon: Users, text: 'Who\'s hiring in the EV industry right now' },
];

const PAST_STORIES = [
  'Fluence raises $250M for US storage expansion — what it means for hiring',
  'ERCOT sets new storage deployment record: 8.2 GW online',
  'NEC 706 updates: what every EV commissioning engineer needs to know',
  'The 5 EV roles in highest demand right now',
  'Why CAISO is becoming the hottest market for storage developers',
];

export default function NewsletterPage() {
  return (
    <div className="min-h-screen bg-slate-950">

      {/* Hero */}
      <section className="relative overflow-hidden py-20 px-4">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/50 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto text-center space-y-8">
          {/* Logo mark */}
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Zap size={26} className="text-white" fill="white" />
            </div>
            <div className="text-left">
              <p className="text-3xl font-black text-white tracking-tight leading-none">Charged</p>
              <p className="text-xs text-blue-400 font-medium tracking-widest uppercase mt-0.5">presented by evjobs.ai</p>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              The Weekly Intelligence Briefing for{' '}
              <span className="text-blue-400">EV Professionals</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Jobs, market moves, project news, and industry insights —
              everything happening in electric vehicle, in your inbox every week.
            </p>
          </div>

          {/* Signup */}
          <div className="max-w-md mx-auto">
            <NewsletterSignup variant="hero" />
          </div>

          <p className="text-slate-500 text-sm">
            Free forever. No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section className="max-w-4xl mx-auto px-4 py-16 space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white">What's inside every issue</h2>
          <p className="text-slate-400">Curated for EV professionals. No fluff.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BENEFITS.map(({ icon: Icon, text }) => (
            <div key={text} className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center shrink-0">
                <Icon size={20} className="text-blue-400" />
              </div>
              <p className="text-slate-300 text-sm font-medium">{text}</p>
            </div>
          ))}
        </div>

        {/* Issue preview */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="bg-slate-800 px-6 py-4 flex items-center gap-3">
            <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
              <Zap size={14} className="text-white" fill="white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Charged — Issue #1</p>
              <p className="text-slate-400 text-xs">The EV industry briefing · evjobs.ai</p>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">Recent Stories</p>
            <ul className="space-y-3">
              {PAST_STORIES.map((story) => (
                <li key={story} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle size={15} className="text-blue-500 mt-0.5 shrink-0" />
                  {story}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center space-y-4">
          <p className="text-slate-400">Join EV professionals getting smarter every week.</p>
          <div className="max-w-md mx-auto">
            <NewsletterSignup variant="inline" />
          </div>
        </div>
      </section>
    </div>
  );
}
