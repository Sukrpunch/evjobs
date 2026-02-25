import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';

export default async function AdminJobsPage() {
  const supabase = await createClient();

  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, employer:employers(company_name)')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">All Job Listings</h1>
        <p className="text-slate-500 text-sm mt-1">{jobs?.length ?? 0} total listings</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {!jobs || jobs.length === 0 ? (
          <div className="px-5 py-16 text-center text-slate-400 text-sm">No jobs yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">Job</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Employer</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Posted</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
                <th className="text-right px-5 py-3 font-semibold">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map((job: any) => (
                <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-800">{job.title}</p>
                    <p className="text-xs text-slate-400 capitalize mt-0.5">{job.category?.replace(/-/g, ' ')}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell text-slate-600 text-sm">{job.employer?.company_name}</td>
                  <td className="px-4 py-3.5 hidden lg:table-cell text-slate-500 text-xs">
                    {new Date(job.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                      job.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                      job.status === 'expired' ? 'bg-red-50 text-red-500' :
                      job.status === 'filled' ? 'bg-blue-50 text-blue-600' :
                      'bg-slate-100 text-slate-500'}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link href={`/jobs/${job.slug}`} target="_blank"
                      className="text-xs text-emerald-700 hover:underline font-medium">
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
