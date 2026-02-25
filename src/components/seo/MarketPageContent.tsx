import Link from 'next/link';
import { CheckCircle, ChevronRight, ArrowRight, BarChart3, Building2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { JobCard } from '@/components/jobs/JobCard';
import { JobAlertSignup } from '@/components/alerts/JobAlertSignup';
import type { MarketPage } from '@/data/marketPages';
import type { Job } from '@/types';

interface Props {
  page: MarketPage;
}

async function getJobsByLocation(region: string): Promise<Job[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('jobs')
    .select('*, employer:employers(*)')
    .eq('status', 'active')
    .ilike('location', `%${region.split(' ')[0]}%`)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(10);
  return (data as Job[]) ?? [];
}

export async function MarketPageContent({ page }: Props) {
  const jobs = await getJobsByLocation(page.region);

  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/jobs" className="hover:text-white transition-colors">Jobs</Link>
            <ChevronRight size={14} />
            <span className="text-slate-300">{page.isoName}</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-700 text-emerald-300 text-sm font-medium px-3 py-1.5 rounded-full">
            ⚡ {page.isoName} Market
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">{page.heroTitle}</h1>
          <p className="text-slate-300 text-lg max-w-2xl">{page.heroSubtitle}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <span className="text-emerald-400 font-semibold text-lg">
              {jobs.length > 0
                ? `${jobs.length} open position${jobs.length !== 1 ? 's' : ''} in this market`
                : 'Be first to post a role in this market'}
            </span>
            <Link
              href="/employers/post-job"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
            >
              Post a Job — Free →
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-16">

        {/* Live jobs */}
        <section id="jobs" className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              Open BESS Jobs in {page.isoName}
            </h2>
            <Link href="/jobs" className="text-sm text-emerald-700 font-medium hover:underline flex items-center gap-1">
              All BESS jobs <ArrowRight size={13} />
            </Link>
          </div>
          {jobs.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center space-y-4">
              <div className="text-4xl">⚡</div>
              <p className="font-semibold text-slate-700">No open positions in {page.isoName} right now</p>
              <p className="text-slate-500 text-sm max-w-sm mx-auto">
                Post a job and reach BESS talent actively looking in this market — free during our launch period.
              </p>
              <Link
                href="/employers/post-job"
                className="inline-block bg-emerald-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors text-sm"
              >
                Post a Job — Free →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          )}
        </section>

        {/* Alert signup */}
        <JobAlertSignup />

        {/* About */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Battery Energy Storage in {page.isoName}
          </h2>
          <div className="space-y-4">
            {page.about.map((para, i) => (
              <p key={i} className="text-slate-600 leading-relaxed">{para}</p>
            ))}
          </div>
        </section>

        {/* Key stats */}
        <section className="space-y-5">
          <div className="flex items-center gap-3">
            <BarChart3 size={22} className="text-emerald-600" />
            <h2 className="text-2xl font-bold text-slate-900">{page.isoName} at a Glance</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {page.keyStats.map((stat) => (
              <div key={stat.label} className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-lg font-bold text-slate-900">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why it matters */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Why {page.isoName} Is a Top BESS Market
          </h2>
          <div className="bg-white border border-slate-200 rounded-2xl p-7">
            <ul className="space-y-3">
              {page.whyItMatters.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Major players */}
        <section className="space-y-5">
          <div className="flex items-center gap-3">
            <Building2 size={22} className="text-emerald-600" />
            <h2 className="text-2xl font-bold text-slate-900">
              Major BESS Players in {page.isoName}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {page.majorPlayers.map((company) => (
              <span
                key={company}
                className="bg-white border border-slate-200 text-slate-700 text-sm font-medium px-4 py-2 rounded-full"
              >
                {company}
              </span>
            ))}
          </div>
        </section>

        {/* Hot roles */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Most In-Demand BESS Roles in {page.isoName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {page.hotRoles.map((r) => (
              <Link
                key={r.slug}
                href={`/${r.slug}`}
                className="bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-sm rounded-xl px-5 py-3.5 flex items-center justify-between transition-all group"
              >
                <span className="font-medium text-slate-800 group-hover:text-emerald-700 transition-colors text-sm">
                  {r.label}
                </span>
                <ArrowRight size={15} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* Related markets */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">Explore Other BESS Markets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {page.relatedMarkets.map((m) => (
              <Link
                key={m.slug}
                href={`/${m.slug}`}
                className="bg-slate-900 text-white rounded-xl px-5 py-4 flex items-center justify-between hover:bg-slate-800 transition-colors group"
              >
                <span className="font-semibold text-sm">{m.label}</span>
                <ArrowRight size={15} className="text-slate-500 group-hover:text-emerald-400 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-emerald-600 text-white rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold">Hiring BESS talent in {page.isoName}?</h2>
          <p className="text-emerald-100">
            Post jobs free or let our BESS recruiting team source candidates for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/employers/post-job"
              className="bg-white text-emerald-700 font-bold px-6 py-3 rounded-xl hover:bg-emerald-50 transition-colors"
            >
              Post a Job — Free
            </Link>
            <Link
              href="/recruiting"
              className="border-2 border-white/40 hover:border-white text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              Recruiting Services →
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
