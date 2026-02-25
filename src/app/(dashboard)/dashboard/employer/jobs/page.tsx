import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PlusCircle, Clock, Eye, Edit, Trash2 } from 'lucide-react';

function daysLeft(expiresAt: string) {
  const diff = new Date(expiresAt).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86400000));
}

export default async function ManageJobsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (!employer) redirect('/dashboard/employer');

  const { data: jobs } = await supabase
    .from('jobs')
    .select('*')
    .eq('employer_id', employer.id)
    .order('created_at', { ascending: false });

  const statusGroups = {
    active: jobs?.filter((j) => j.status === 'active') ?? [],
    expired: jobs?.filter((j) => j.status === 'expired') ?? [],
    draft: jobs?.filter((j) => j.status === 'draft') ?? [],
    filled: jobs?.filter((j) => j.status === 'filled') ?? [],
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">My Job Listings</h1>
        <Link
          href="/dashboard/employer/post"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors"
        >
          <PlusCircle size={16} /> Post a Job
        </Link>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(statusGroups).map(([status, list]) => (
          <div key={status} className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-center">
            <div className="text-2xl font-bold text-slate-900">{list.length}</div>
            <div className="text-xs font-medium text-slate-500 capitalize mt-0.5">{status}</div>
          </div>
        ))}
      </div>

      {/* Jobs table */}
      {!jobs || jobs.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl px-5 py-16 text-center space-y-4">
          <p className="text-slate-500 font-medium">No listings yet</p>
          <Link
            href="/dashboard/employer/post"
            className="inline-flex items-center gap-2 bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors text-sm"
          >
            <PlusCircle size={15} /> Post Your First Job — Free
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">Job Title</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Type</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Expires</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
                <th className="text-right px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map((job) => {
                const days = daysLeft(job.expires_at);
                return (
                  <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-800">{job.title}</p>
                      <p className="text-xs text-slate-400 capitalize mt-0.5">{job.work_mode}</p>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell text-slate-600 capitalize">
                      {job.job_type}
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className={`flex items-center gap-1 text-xs font-medium ${
                        days <= 5 ? 'text-orange-600' : 'text-slate-500'
                      }`}>
                        <Clock size={12} />
                        {job.status === 'active' ? `${days}d left` : '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                        job.status === 'active'
                          ? 'bg-emerald-100 text-emerald-700'
                          : job.status === 'expired'
                          ? 'bg-red-50 text-red-600'
                          : job.status === 'filled'
                          ? 'bg-blue-50 text-blue-600'
                          : 'bg-slate-100 text-slate-500'
                      }`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          href={`/jobs/${job.slug}`}
                          target="_blank"
                          className="text-slate-400 hover:text-emerald-700 transition-colors"
                          title="View live"
                        >
                          <Eye size={15} />
                        </Link>
                        <Link
                          href={`/dashboard/employer/jobs/${job.id}/edit`}
                          className="text-slate-400 hover:text-blue-600 transition-colors"
                          title="Edit"
                        >
                          <Edit size={15} />
                        </Link>
                        <Link
                          href={`/dashboard/employer/jobs/${job.id}/delete`}
                          className="text-slate-400 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
