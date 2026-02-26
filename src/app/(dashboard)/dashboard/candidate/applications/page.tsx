import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FileText, ExternalLink, Clock, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  pending:   { label: 'Under Review', color: 'bg-amber-100 text-amber-800', icon: Clock },
  reviewed:  { label: 'Reviewed', color: 'bg-blue-100 text-blue-800', icon: Loader2 },
  shortlisted: { label: 'Shortlisted', color: 'bg-emerald-100 text-emerald-800', icon: CheckCircle2 },
  rejected:  { label: 'Not Selected', color: 'bg-slate-100 text-slate-500', icon: XCircle },
  hired:     { label: 'Hired 🎉', color: 'bg-emerald-100 text-emerald-800', icon: CheckCircle2 },
};

export default async function CandidateApplicationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: applications } = await supabase
    .from('applications')
    .select('*, job:jobs(title, location, employer:employers(company_name, company_slug))')
    .eq('candidate_id', user.id)
    .order('created_at', { ascending: false });

  const apps = applications ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Applications</h1>
        <p className="text-slate-500 mt-1">{apps.length} application{apps.length !== 1 ? 's' : ''} submitted</p>
      </div>

      {apps.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
          <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
            <FileText size={24} className="text-slate-400" />
          </div>
          <div>
            <p className="font-semibold text-slate-700">No applications yet</p>
            <p className="text-sm text-slate-500 mt-1">Start applying to BESS jobs to track them here.</p>
          </div>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
          >
            Browse Open Jobs
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {apps.map((app) => {
            const status = STATUS_CONFIG[app.status] ?? STATUS_CONFIG.pending;
            const StatusIcon = status.icon;
            const job = app.job as { title: string; location: string; employer: { company_name: string; company_slug: string } } | null;

            return (
              <div key={app.id} className="bg-white border border-slate-200 rounded-xl p-5 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-start gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900">{job?.title ?? 'Role'}</h3>
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                      <StatusIcon size={12} />
                      {status.label}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">
                    {job?.employer?.company_name ?? 'Company'} · {job?.location ?? 'Location'}
                  </p>
                  <p className="text-xs text-slate-400">
                    Applied {new Date(app.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <Link
                  href={`/jobs`}
                  className="shrink-0 text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                  title="View job"
                >
                  <ExternalLink size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
