import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Briefcase, Users, Eye, PlusCircle, ArrowRight, Zap } from 'lucide-react';

export default async function EmployerDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ welcome?: string; saved?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const params = await searchParams;
  const saved = params.saved === '1';

  // Fetch employer
  const { data: employer } = await supabase
    .from('employers')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (!employer) redirect('/dashboard/employer/settings?setup=1');

  // Fetch stats
  const [{ count: totalJobs }, { count: activeJobs }, { count: totalApps }] =
    await Promise.all([
      supabase
        .from('jobs')
        .select('*', { count: 'exact', head: true })
        .eq('employer_id', employer.id),
      supabase
        .from('jobs')
        .select('*', { count: 'exact', head: true })
        .eq('employer_id', employer.id)
        .eq('status', 'active'),
      supabase
        .from('applications')
        .select('jobs!inner(*)', { count: 'exact', head: true })
        .eq('jobs.employer_id', employer.id),
    ]);

  // Recent jobs
  const { data: recentJobs } = await supabase
    .from('jobs')
    .select('*')
    .eq('employer_id', employer.id)
    .order('created_at', { ascending: false })
    .limit(5);

  const STATS = [
    { label: 'Total Listings', value: totalJobs ?? 0, icon: Briefcase, color: 'text-emerald-600' },
    { label: 'Active Now', value: activeJobs ?? 0, icon: Eye, color: 'text-blue-600' },
    { label: 'Total Applicants', value: totalApps ?? 0, icon: Users, color: 'text-purple-600' },
  ];

  return (
    <div className="space-y-8">

      {/* Settings saved banner */}
      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-800">
          ✓ Company settings saved successfully.
        </div>
      )}

      {/* Welcome banner */}
      {params.welcome && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-5 flex items-start gap-3">
          <Zap size={20} className="text-emerald-600 mt-0.5 shrink-0" fill="currentColor" />
          <div>
            <p className="font-semibold text-emerald-800">Welcome to BESSjobs.com! 🎉</p>
            <p className="text-sm text-emerald-700 mt-0.5">
              Your account is live. Post your first job — it&apos;s free during our launch period.
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {employer.company_name}
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Employer Dashboard</p>
        </div>
        <Link
          href="/dashboard/employer/post"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors text-sm"
        >
          <PlusCircle size={16} />
          Post a Job
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-500">{stat.label}</span>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div className="text-3xl font-extrabold text-slate-900">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Jobs */}
      <div className="bg-white border border-slate-200 rounded-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">Recent Listings</h2>
          <Link
            href="/dashboard/employer/jobs"
            className="text-sm text-emerald-700 hover:underline flex items-center gap-1"
          >
            View all <ArrowRight size={13} />
          </Link>
        </div>

        {(!recentJobs || recentJobs.length === 0) ? (
          <div className="px-5 py-12 text-center space-y-3">
            <Briefcase size={32} className="text-slate-300 mx-auto" />
            <p className="text-slate-500 font-medium">No jobs posted yet</p>
            <Link
              href="/dashboard/employer/post"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors text-sm"
            >
              <PlusCircle size={15} />
              Post Your First Job — Free
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentJobs.map((job) => (
              <div key={job.id} className="px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-medium text-slate-800 truncate">{job.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 capitalize">
                    {job.work_mode} · {job.job_type} ·{' '}
                    <span
                      className={`font-medium ${
                        job.status === 'active'
                          ? 'text-emerald-600'
                          : job.status === 'expired'
                          ? 'text-red-500'
                          : 'text-slate-400'
                      }`}
                    >
                      {job.status}
                    </span>
                  </p>
                </div>
                <Link
                  href={`/dashboard/employer/jobs/${job.id}`}
                  className="text-xs text-slate-500 hover:text-emerald-700 whitespace-nowrap"
                >
                  Manage →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Free launch reminder */}
      <div className="bg-slate-900 text-white rounded-xl p-5 flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold">🎉 You&apos;re in free launch mode</p>
          <p className="text-sm text-slate-400 mt-0.5">
            Post unlimited jobs at no cost. Pricing kicks in on a future date — enjoy it while it lasts.
          </p>
        </div>
        <Link
          href="/dashboard/employer/post"
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors"
        >
          Post a Job
        </Link>
      </div>
    </div>
  );
}
