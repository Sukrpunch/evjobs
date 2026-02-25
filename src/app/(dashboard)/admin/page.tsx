import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Briefcase, Users, Building2, Bell, ArrowRight } from 'lucide-react';

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  const [
    { count: totalJobs },
    { count: activeJobs },
    { count: totalCandidates },
    { count: totalEmployers },
    { count: totalAlerts },
    { count: totalApplications },
  ] = await Promise.all([
    supabase.from('jobs').select('*', { count: 'exact', head: true }),
    supabase.from('jobs').select('*', { count: 'exact', head: true }).eq('status', 'active'),
    supabase.from('candidates').select('*', { count: 'exact', head: true }),
    supabase.from('employers').select('*', { count: 'exact', head: true }),
    supabase.from('job_alerts').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('applications').select('*', { count: 'exact', head: true }),
  ]);

  // Recent activity
  const { data: recentJobs } = await supabase
    .from('jobs')
    .select('id, title, status, created_at, employer:employers(company_name)')
    .order('created_at', { ascending: false })
    .limit(5);

  const STATS = [
    { label: 'Total Job Listings', value: totalJobs ?? 0, sub: `${activeJobs ?? 0} active`, icon: Briefcase, color: 'text-emerald-600', href: '/admin/jobs' },
    { label: 'Candidates', value: totalCandidates ?? 0, sub: 'in resume database', icon: Users, color: 'text-blue-600', href: '/admin/candidates' },
    { label: 'Employers', value: totalEmployers ?? 0, sub: 'registered companies', icon: Building2, color: 'text-purple-600', href: '/admin/employers' },
    { label: 'Alert Subscribers', value: totalAlerts ?? 0, sub: `${totalApplications ?? 0} total applications`, icon: Bell, color: 'text-orange-500', href: '/admin/alerts' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Overview</h1>
        <p className="text-slate-500 text-sm mt-1">Platform health at a glance.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <Link key={s.label} href={s.href}
            className="bg-white border border-slate-200 rounded-xl p-5 hover:border-emerald-300 hover:shadow-sm transition-all group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-500">{s.label}</span>
              <s.icon size={16} className={s.color} />
            </div>
            <div className="text-3xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-xs text-slate-400 mt-0.5">{s.sub}</div>
          </Link>
        ))}
      </div>

      {/* Recent jobs */}
      <div className="bg-white border border-slate-200 rounded-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">Recent Job Listings</h2>
          <Link href="/admin/jobs" className="text-sm text-emerald-700 hover:underline flex items-center gap-1">
            View all <ArrowRight size={13} />
          </Link>
        </div>
        {!recentJobs || recentJobs.length === 0 ? (
          <div className="px-5 py-10 text-center text-slate-400 text-sm">No jobs yet.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentJobs.map((job: any) => (
              <div key={job.id} className="px-5 py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800 text-sm">{job.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{job.employer?.company_name} · {new Date(job.created_at).toLocaleDateString()}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                  job.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                  job.status === 'expired' ? 'bg-red-50 text-red-500' :
                  'bg-slate-100 text-slate-500'}`}>
                  {job.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
