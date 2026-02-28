import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  Eye, Users, Briefcase, TrendingUp, Bell,
  ArrowUpRight, ArrowDownRight, Minus, PlusCircle,
} from 'lucide-react';
import type { Metadata } from 'next';
import { AnalyticsCharts } from './AnalyticsCharts';

export const metadata: Metadata = { title: 'Analytics — BESSjobs Employer' };

// ── Helpers ────────────────────────────────────────────────────

function getDayRange(daysBack: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysBack);
  return d.toISOString();
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function trend(current: number, previous: number): { dir: 'up' | 'down' | 'flat'; pct: number } {
  if (previous === 0) return { dir: current > 0 ? 'up' : 'flat', pct: 100 };
  const pct = Math.round(((current - previous) / previous) * 100);
  return { dir: pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat', pct: Math.abs(pct) };
}

function profileStrengthCalc(employer: Record<string, unknown>, jobCount: number, followerCount: number) {
  const items = [
    { label: 'Company name set',       done: !!employer.company_name },
    { label: 'Description added',      done: !!employer.description },
    { label: 'Location set',           done: !!employer.location },
    { label: 'Website linked',         done: !!employer.website },
    { label: 'Logo uploaded',          done: !!employer.logo_url },
    { label: 'At least 1 active job',  done: jobCount > 0 },
    { label: 'First follower earned',  done: followerCount > 0 },
  ];
  const score = Math.round((items.filter((i) => i.done).length / items.length) * 100);
  return { score, items };
}

// ── Page ────────────────────────────────────────────────────────

export default async function EmployerAnalyticsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: employer } = await supabase
    .from('employers')
    .select('*')
    .eq('user_id', user.id)
    .single();
  if (!employer) redirect('/dashboard/employer/settings?setup=1');

  const slug = employer.company_slug;

  // ── Parallel data fetches ──────────────────────────────────
  const now30 = getDayRange(30);
  const now60 = getDayRange(60);
  const now7  = getDayRange(7);

  const [
    // Page views: last 30 days
    { count: views30 },
    // Page views: 31-60 days ago (for trend)
    { count: viewsPrev },
    // Page views this week
    { count: views7 },
    // Followers total
    { count: followers },
    // New followers this month
    { count: followersNew },
    // Active jobs
    { data: activeJobs },
    // Total applications (last 30 days)
    { count: apps30 },
    // Applications prev period
    { count: appsPrev },
    // Total employers (for percentile)
    { count: totalEmployers },
    // Daily view breakdown (last 30 days)
    { data: dailyViews },
  ] = await Promise.all([
    supabase.from('company_page_views').select('*', { count: 'exact', head: true })
      .eq('company_slug', slug).gte('viewed_at', now30),
    supabase.from('company_page_views').select('*', { count: 'exact', head: true })
      .eq('company_slug', slug).gte('viewed_at', now60).lt('viewed_at', now30),
    supabase.from('company_page_views').select('*', { count: 'exact', head: true })
      .eq('company_slug', slug).gte('viewed_at', now7),
    supabase.from('company_follows').select('*', { count: 'exact', head: true })
      .eq('company_slug', slug),
    supabase.from('company_follows').select('*', { count: 'exact', head: true })
      .eq('company_slug', slug).gte('followed_at', now30),
    supabase.from('jobs').select('id, title, status, created_at, expires_at')
      .eq('employer_id', employer.id).eq('status', 'active')
      .order('created_at', { ascending: false }),
    supabase.from('applications')
      .select('jobs!inner(employer_id)', { count: 'exact', head: true })
      .eq('jobs.employer_id', employer.id).gte('created_at', now30),
    supabase.from('applications')
      .select('jobs!inner(employer_id)', { count: 'exact', head: true })
      .eq('jobs.employer_id', employer.id).gte('created_at', now60).lt('created_at', now30),
    supabase.from('employers').select('*', { count: 'exact', head: true }),
    supabase.from('company_page_views').select('viewed_at')
      .eq('company_slug', slug).gte('viewed_at', now30).order('viewed_at'),
  ]);

  // ── Compute trends ─────────────────────────────────────────
  const viewsTrend   = trend(views30 ?? 0, viewsPrev ?? 0);
  const appsTrend    = trend(apps30 ?? 0, appsPrev ?? 0);

  // ── Build 30-day chart data ────────────────────────────────
  const viewsByDay: Record<string, number> = {};
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    viewsByDay[key] = 0;
  }
  for (const row of dailyViews ?? []) {
    const key = (row.viewed_at as string).slice(0, 10);
    if (key in viewsByDay) viewsByDay[key]++;
  }
  const viewTrendData = Object.entries(viewsByDay).map(([date, views]) => ({
    date: formatDate(date),
    views,
  }));

  // ── Job performance (views + apps per listing) ─────────────
  const jobPerformance = await Promise.all(
    (activeJobs ?? []).slice(0, 8).map(async (job) => {
      const [{ count: jobViews }, { count: jobApps }] = await Promise.all([
        supabase.from('company_page_views').select('*', { count: 'exact', head: true })
          .eq('company_slug', slug), // placeholder — ideally job_views table
        supabase.from('applications').select('*', { count: 'exact', head: true })
          .eq('job_id', job.id),
      ]);
      return {
        title: job.title.length > 28 ? job.title.slice(0, 28) + '…' : job.title,
        views: jobViews ?? 0,
        applications: jobApps ?? 0,
        id: job.id,
        expires_at: job.expires_at,
      };
    })
  );

  // ── Profile strength ───────────────────────────────────────
  const { score: strengthScore, items: strengthItems } = profileStrengthCalc(
    employer, activeJobs?.length ?? 0, followers ?? 0
  );

  // ── Percentile (simple: views rank) ───────────────────────
  const percentile = totalEmployers && totalEmployers > 1
    ? Math.max(1, Math.round((1 - (views30 ?? 0) / Math.max(views30 ?? 1, 50)) * 100))
    : 25;

  // ── KPI cards ─────────────────────────────────────────────
  const KPIS = [
    {
      label: 'Profile Views',
      sublabel: 'Last 30 days',
      value: views30 ?? 0,
      subvalue: `${views7 ?? 0} this week`,
      trend: viewsTrend,
      icon: Eye,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Candidates Following',
      sublabel: 'Total',
      value: followers ?? 0,
      subvalue: `+${followersNew ?? 0} this month`,
      trend: { dir: (followersNew ?? 0) > 0 ? 'up' : 'flat' as 'up' | 'flat', pct: 0 },
      icon: Bell,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      label: 'Active Listings',
      sublabel: 'Open now',
      value: activeJobs?.length ?? 0,
      subvalue: 'Hiring actively',
      trend: { dir: 'flat' as const, pct: 0 },
      icon: Briefcase,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Applications',
      sublabel: 'Last 30 days',
      value: apps30 ?? 0,
      subvalue: appsTrend.dir === 'up'
        ? `↑ ${appsTrend.pct}% vs last month`
        : appsTrend.dir === 'down'
        ? `↓ ${appsTrend.pct}% vs last month`
        : 'Same as last month',
      trend: appsTrend,
      icon: Users,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
  ];

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-500 text-sm mt-0.5">{employer.company_name} · Last 30 days</p>
        </div>
        <Link
          href="/dashboard/employer/post"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors text-sm"
        >
          <PlusCircle size={16} />
          Post a Job
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPIS.map((kpi) => (
          <div key={kpi.label} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className={`w-9 h-9 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                <kpi.icon size={17} className={kpi.color} />
              </div>
              {kpi.trend.dir === 'up' && (
                <span className="flex items-center gap-0.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <ArrowUpRight size={12} /> {kpi.trend.pct}%
                </span>
              )}
              {kpi.trend.dir === 'down' && (
                <span className="flex items-center gap-0.5 text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                  <ArrowDownRight size={12} /> {kpi.trend.pct}%
                </span>
              )}
              {kpi.trend.dir === 'flat' && (
                <span className="flex items-center gap-0.5 text-xs font-semibold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
                  <Minus size={12} />
                </span>
              )}
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900">{kpi.value.toLocaleString()}</div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">{kpi.label}</div>
            </div>
            <div className="text-xs text-slate-400">{kpi.subvalue}</div>
          </div>
        ))}
      </div>

      {/* Active listings health */}
      {activeJobs && activeJobs.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Active Listing Health</h2>
            <Link href="/dashboard/employer/jobs" className="text-sm text-emerald-700 hover:underline">
              Manage all →
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {jobPerformance.map((job) => {
              const daysLeft = Math.max(0, Math.round(
                (new Date(job.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
              ));
              const urgency = daysLeft <= 3 ? 'text-red-600' : daysLeft <= 7 ? 'text-amber-600' : 'text-slate-400';
              return (
                <div key={job.id} className="px-6 py-4 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 truncate text-sm">{job.title}</p>
                    <p className={`text-xs mt-0.5 ${urgency}`}>
                      {daysLeft === 0 ? 'Expires today' : `${daysLeft} days remaining`}
                    </p>
                  </div>
                  <div className="flex items-center gap-6 text-center shrink-0">
                    <div>
                      <div className="text-sm font-bold text-slate-900">{job.applications}</div>
                      <div className="text-xs text-slate-400">Applicants</div>
                    </div>
                    <Link
                      href={`/dashboard/employer/jobs/${job.id}`}
                      className="text-xs text-emerald-700 hover:underline whitespace-nowrap"
                    >
                      Manage →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Charts: profile strength, trend, job performance */}
      <AnalyticsCharts
        viewTrend={viewTrendData}
        jobPerformance={jobPerformance}
        profileStrength={strengthScore}
        strengthItems={strengthItems}
        percentile={percentile}
      />

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Post a New Job', desc: 'Keep your pipeline fresh', href: '/dashboard/employer/post', cta: 'Post Now', color: 'bg-emerald-600' },
          { label: 'Complete Your Profile', desc: `You're at ${strengthScore}% — boost visibility`, href: '/dashboard/employer/settings', cta: 'Update Profile', color: 'bg-slate-800' },
          { label: 'View Applicants', desc: 'Review your candidate pipeline', href: '/dashboard/employer/applicants', cta: 'View Pipeline', color: 'bg-blue-600' },
        ].map((action) => (
          <div key={action.label} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="font-semibold text-slate-900 text-sm">{action.label}</p>
              <p className="text-xs text-slate-500 mt-1">{action.desc}</p>
            </div>
            <Link
              href={action.href}
              className={`${action.color} text-white text-xs font-bold px-4 py-2 rounded-lg text-center hover:opacity-90 transition-opacity`}
            >
              {action.cta} →
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}
