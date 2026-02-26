import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FileText, Bookmark, Bell, User, ArrowRight, Briefcase, CheckCircle2, AlertCircle } from 'lucide-react';

export default async function CandidateDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ welcome?: string }>;
}) {
  const { welcome } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  // Fetch candidate profile + stats
  const [{ data: candidate }, { count: appCount }, { count: alertCount }] = await Promise.all([
    supabase.from('candidates').select('*').eq('user_id', user.id).single(),
    supabase.from('applications').select('*', { count: 'exact', head: true }).eq('candidate_id', user.id),
    supabase.from('job_alerts').select('*', { count: 'exact', head: true }).eq('email', user.email ?? ''),
  ]);

  // Profile completion score
  const fields = [
    candidate?.full_name,
    candidate?.location,
    candidate?.experience_years,
    candidate?.skills?.length,
    candidate?.resume_url,
    candidate?.bio,
  ];
  const filled = fields.filter(Boolean).length;
  const completionPct = Math.round((filled / fields.length) * 100);

  const stats = [
    { label: 'Applications Sent', value: appCount ?? 0, icon: FileText, href: '/dashboard/candidate/applications', color: 'text-blue-600 bg-blue-50' },
    { label: 'Saved Jobs', value: 0, icon: Bookmark, href: '/dashboard/candidate/saved', color: 'text-amber-600 bg-amber-50' },
    { label: 'Job Alerts', value: alertCount ?? 0, icon: Bell, href: '/dashboard/candidate/alerts', color: 'text-purple-600 bg-purple-50' },
    { label: 'Profile Strength', value: `${completionPct}%`, icon: User, href: '/dashboard/candidate/profile', color: 'text-emerald-600 bg-emerald-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      {welcome && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-start gap-3">
          <CheckCircle2 className="text-emerald-600 mt-0.5 shrink-0" size={20} />
          <div>
            <p className="font-semibold text-emerald-900">Welcome to BESSjobs!</p>
            <p className="text-sm text-emerald-700 mt-0.5">
              Your candidate account is ready. Complete your profile to get noticed by BESS employers.
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back{candidate?.full_name ? `, ${candidate.full_name.split(' ')[0]}` : ''}
        </h1>
        <p className="text-slate-500 mt-1">Track your applications and manage your BESS job search.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, href, color }) => (
          <Link
            key={label}
            href={href}
            className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow group"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${color}`}>
              <Icon size={20} />
            </div>
            <div className="text-2xl font-bold text-slate-900">{value}</div>
            <div className="text-sm text-slate-500 mt-0.5 flex items-center gap-1 group-hover:text-emerald-600 transition-colors">
              {label}
              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </Link>
        ))}
      </div>

      {/* Profile completion */}
      {completionPct < 100 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-slate-900">Complete Your Profile</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                A complete profile increases your chances of being contacted by employers.
              </p>
            </div>
            <span className="text-sm font-bold text-emerald-600 shrink-0">{completionPct}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              { label: 'Full name', done: !!candidate?.full_name },
              { label: 'Location', done: !!candidate?.location },
              { label: 'Years of experience', done: !!candidate?.experience_years },
              { label: 'Skills', done: !!(candidate?.skills?.length) },
              { label: 'Bio / summary', done: !!candidate?.bio },
              { label: 'Resume uploaded', done: !!candidate?.resume_url },
            ].map(({ label, done }) => (
              <div key={label} className="flex items-center gap-2 text-sm">
                {done
                  ? <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                  : <AlertCircle size={15} className="text-slate-300 shrink-0" />
                }
                <span className={done ? 'text-slate-500 line-through' : 'text-slate-700'}>{label}</span>
              </div>
            ))}
          </div>
          <Link
            href="/dashboard/candidate/profile"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors"
          >
            Complete Profile <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/jobs"
          className="bg-slate-900 text-white rounded-xl p-5 hover:bg-slate-800 transition-colors flex items-center justify-between group"
        >
          <div>
            <p className="font-semibold">Browse Open Jobs</p>
            <p className="text-slate-400 text-sm mt-0.5">Find your next BESS role</p>
          </div>
          <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
            <Briefcase size={20} />
          </div>
        </Link>
        <Link
          href="/dashboard/candidate/alerts"
          className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow flex items-center justify-between group"
        >
          <div>
            <p className="font-semibold text-slate-900">Set Up Job Alerts</p>
            <p className="text-slate-500 text-sm mt-0.5">Get notified when new roles land</p>
          </div>
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Bell size={20} className="text-purple-600" />
          </div>
        </Link>
      </div>
    </div>
  );
}
