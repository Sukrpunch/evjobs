import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Users, Eye } from 'lucide-react';

export default async function ApplicantsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (!employer) redirect('/dashboard/employer');

  // Get applications with job and candidate data
  const { data: applications } = await supabase
    .from('applications')
    .select(`
      *,
      job:jobs!inner(*),
      candidate:candidates(id, full_name, location, experience_years, skills, resume_url)
    `)
    .eq('jobs.employer_id', employer.id)
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Applicants</h1>
        <p className="text-slate-500 text-sm mt-1">
          {applications?.length ?? 0} total application{applications?.length !== 1 ? 's' : ''}
        </p>
      </div>

      {!applications || applications.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl px-5 py-16 text-center space-y-3">
          <Users size={36} className="text-slate-300 mx-auto" />
          <p className="text-slate-500 font-medium">No applications yet</p>
          <p className="text-sm text-slate-400">Applications will appear here once candidates apply to your listings.</p>
          <Link href="/dashboard/employer/post" className="inline-block text-sm text-emerald-700 font-medium hover:underline mt-2">
            Post a job to start receiving applicants →
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">Candidate</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Applied For</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Applied</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
                <th className="text-right px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-800">{app.candidate?.full_name ?? 'Anonymous'}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{app.candidate?.location ?? '—'}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell text-slate-600 text-xs">
                    {app.job?.title}
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell text-slate-500 text-xs">
                    {new Date(app.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                      app.status === 'submitted' ? 'bg-slate-100 text-slate-600' :
                      app.status === 'shortlisted' ? 'bg-emerald-100 text-emerald-700' :
                      app.status === 'hired' ? 'bg-blue-100 text-blue-700' :
                      app.status === 'rejected' ? 'bg-red-50 text-red-500' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link
                      href={`/dashboard/employer/applicants/${app.id}`}
                      className="inline-flex items-center gap-1 text-xs text-emerald-700 hover:underline font-medium"
                    >
                      <Eye size={13} /> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
