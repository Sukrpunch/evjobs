import Link from 'next/link';
import { CheckCircle, ChevronRight, TrendingUp, DollarSign, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { JobCard } from '@/components/jobs/JobCard';
import { JobAlertSignup } from '@/components/alerts/JobAlertSignup';
import type { RolePage } from '@/data/rolePages';
import type { Job } from '@/types';

interface Props {
  page: RolePage;
}

async function getJobsByCategory(category: string): Promise<Job[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('jobs')
    .select('*, employer:employers(*)')
    .eq('status', 'active')
    .eq('category', category)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(10);
  return (data as Job[]) ?? [];
}

export async function RolePageContent({ page }: Props) {
  const jobs = await getJobsByCategory(page.category);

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
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            {page.heroTitle}
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">{page.heroSubtitle}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <span className="text-emerald-400 font-semibold text-lg">
              {jobs.length > 0 ? `${jobs.length} open position${jobs.length !== 1 ? 's' : ''}` : 'Be first to post a role'}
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
              Open {page.heroTitle}
            </h2>
            <Link href={`/jobs?category=${page.category}`}
              className="text-sm text-emerald-700 font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight size={13} />
            </Link>
          </div>

          {jobs.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center space-y-4">
              <div className="text-4xl">⚡</div>
              <p className="font-semibold text-slate-700">No open positions right now</p>
              <p className="text-slate-500 text-sm max-w-sm mx-auto">
                Be the first employer to post a {page.heroTitle.replace(' Jobs', '')} role — it&apos;s free during our launch period.
              </p>
              <Link href="/employers/post-job"
                className="inline-block bg-emerald-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors text-sm mt-2">
                Post This Role — Free →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          )}
        </section>

        {/* Job Alert signup */}
        <JobAlertSignup />

        {/* About the role */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            What Does a {page.heroTitle.replace(' Jobs', '')} Do?
          </h2>
          <div className="space-y-4">
            {page.about.map((para, i) => (
              <p key={i} className="text-slate-600 leading-relaxed">{para}</p>
            ))}
          </div>
        </section>

        {/* Responsibilities + Skills in 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="bg-slate-50 rounded-2xl p-7 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Essential Functions & Responsibilities</h2>
            <ul className="space-y-2.5">
              {page.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-slate-50 rounded-2xl p-7 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Key Skills & Expertise</h2>
            <ul className="space-y-2.5">
              {page.skills.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Qualifications */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Typical Qualifications</h2>
          <div className="bg-white border border-slate-200 rounded-2xl p-7">
            <ul className="space-y-3">
              {page.qualifications.map((q) => (
                <li key={q} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-5 h-5 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Salary */}
        <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <DollarSign size={20} className="text-white" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Salary Range</h2>
          </div>
          <p className="text-3xl font-extrabold text-emerald-700">{page.salaryRange}</p>
          <p className="text-slate-600 text-sm leading-relaxed">{page.salaryNote}</p>
        </section>

        {/* Career Path */}
        <section className="space-y-5">
          <div className="flex items-center gap-3">
            <TrendingUp size={22} className="text-emerald-600" />
            <h2 className="text-2xl font-bold text-slate-900">Career Path</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {page.careerPath.map((step, i) => (
              <div key={step.level} className="flex items-center gap-2">
                <div className="bg-slate-900 text-white rounded-xl px-4 py-2.5 text-sm font-semibold text-center">
                  <div className="text-xs text-slate-400 font-normal">Level {step.level}</div>
                  {step.title}
                </div>
                {i < page.careerPath.length - 1 && (
                  <ArrowRight size={16} className="text-slate-300 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Related roles */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">Related BESS Roles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {page.relatedRoles.map((r) => (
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

        {/* Bottom CTA */}
        <section className="bg-slate-900 text-white rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold">Ready to find your next BESS role?</h2>
          <p className="text-slate-400">Browse all open positions or upload your resume for our concierge placement service.</p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link href="/jobs"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl transition-colors">
              Browse All Jobs
            </Link>
            <Link href="/candidates"
              className="border-2 border-white/30 hover:border-white text-white font-bold px-6 py-3 rounded-xl transition-colors">
              Upload Your Resume
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
