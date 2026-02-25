import Link from 'next/link';
import { CheckCircle, ChevronRight, Zap, Building2, ArrowRight } from 'lucide-react';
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
    .ilike('location', `%${region.split(' ')[0]}%`)  // rough match on first word of region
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
            <span className="text-slate-300">{page.heroTitle}</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-700 text-emerald-300 text-sm font-medium px-3 py-1.5 rounded-full">
            <Zap size={13} fill="currentColor" /> {page.isoName} Market
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            {page.heroTitle}
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">{page.heroSubtitle}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <span className="text-emerald-400 font-semibold text-lg">
              {jobs.length > 0 ? `${jobs.length} open position${jobs.length !== 1 ? 's' : ''} in this market` : 'New listings added regularly'}
            </span>
            <Link href="/employers/post-job"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
              Post a Job — Free →
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-16">

        {/* Live job listings */}
        <section id="jobs" className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              BESS Jobs in {page.region}
            </h2>
            <Link href="/jobs" className="text-sm text-emerald-700 font-medium hover:underline flex items-center gap-1">
              View all jobs <ArrowRight size={13} />
            </Link>
          </div>

          {jobs.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center space-y-4">
              <div className="text-4xl">⚡</div>
              <p className="font-semibold text-slate-700">No {page.region} listings right now</p>
              <p className="text-slate-500 text-sm max-w-sm mx-auto">
                Post your {page.isoName} BESS role and reach the most qualified energy storage talent in the region.
              </p>
              <Link href="/employers/post-job"
                className="inline-block bg-emerald-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors text-sm">
                Post a Job — Free →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          )}
        </section>

        {/* Job Alert */}
        <JobAlertSignup />

        {/* Market overview */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            The {page.isoName} Battery Storage Market
          </h2>
          <div className="space-y-4">
            {page.about.map((para, i) => (
              <p key={i} className="text-slate-600 leading-relaxed">{para}</p>
            ))}
          </div>
        </section>

        {/* Key stats */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {page.keyStats.map((stat) => (
            <div key={stat.label} className="bg-slate-900 text-white rounded-xl p-4 text-center space-y-1">
              <div className="text-emerald-400 font-bold text-base leading-tight">{stat.value}</div>
              <div className="text-slate-400 text-xs leading-snug">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Why it matters */}
        <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            Why {page.isoName} Is a Top BESS Market
          </h2>
          <ul className="space-y-2.5">
            {page.whyItMatters.map((w) => (
              <li key={w} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle size={15} className="text-emerald-600 mt-0.5 shrink-0" />
                {w}
              </li>
            ))}
          </ul>
        </section>

        {/* Major employers */}
        <section className="space-y-5">
          <div className="flex items-center gap-3">
            <Building2 size={22} className="text-emerald-600" />
            <h2 className="text-2xl font-bold text-slate-900">
              Major BESS Players in {page.isoName}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {page.majorPlayers.map((company) => (
              <span key={company}
                className="bg-white border border-slate-200 text-slate-700 text-sm font-medium px-3.5 py-1.5 rounded-full">
                {company}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400">
            * Representative list. Many additional developers, EPCs, and service providers are active in this market.
          </p>
        </section>

        {/* Hot roles in this market */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Most In-Demand Roles in {page.isoName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {page.hotRoles.map((r) => (
              <Link key={r.slug} href={`/${r.slug}`}
                className="bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-sm rounded-xl px-5 py-3.5 flex items-center justify-between transition-all group">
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
          <h2 className="text-2xl font-bold text-slate-900">Other BESS Markets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {page.relatedMarkets.map((m) => (
              <Link key={m.slug} href={`/${m.slug}`}
                className="bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded-xl px-5 py-3.5 flex items-center justify-between transition-all group">
                <span className="font-medium text-slate-700 group-hover:text-emerald-700 text-sm transition-colors">
                  {m.label}
                </span>
                <ArrowRight size={14} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-slate-900 text-white rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold">Hiring in {page.isoName}?</h2>
          <p className="text-slate-400">
            Post your BESS role and reach the most qualified energy storage professionals in {page.region} — free during our launch period.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link href="/employers/post-job"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl transition-colors">
              Post a Job — Free
            </Link>
            <Link href="/candidates"
              className="border-2 border-white/30 hover:border-white text-white font-bold px-6 py-3 rounded-xl transition-colors">
              Find Candidates
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
