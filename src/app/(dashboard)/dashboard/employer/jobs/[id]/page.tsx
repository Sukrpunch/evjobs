import { createClient } from '@/lib/supabase/server';
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye, CheckCircle, RefreshCw, Trash2, AlertCircle } from 'lucide-react';
import { renewJob, markJobFilled, deleteJob } from '@/lib/jobs/actions';

function daysLeft(expiresAt: string) {
  return Math.max(0, Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 86400000));
}

export default async function JobManagePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ posted?: string; updated?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { id } = await params;
  const sp = await searchParams;

  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (!employer) redirect('/dashboard/employer');

  const { data: job } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .eq('employer_id', employer.id)
    .single();

  if (!job) return notFound();

  const days = daysLeft(job.expires_at);

  // Wrappers for server actions with id bound
  async function handleRenew() { 'use server'; await renewJob(id); }
  async function handleFilled() { 'use server'; await markJobFilled(id); }
  async function handleDelete() { 'use server'; await deleteJob(id); }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/employer/jobs" className="text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 truncate">{job.title}</h1>
        <span className={`ml-auto text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
          job.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
          job.status === 'expired' ? 'bg-red-50 text-red-600' :
          job.status === 'filled' ? 'bg-blue-50 text-blue-600' :
          'bg-slate-100 text-slate-500'
        }`}>{job.status}</span>
      </div>

      {/* Success banners */}
      {sp.posted && (
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm px-4 py-3 rounded-xl">
          <CheckCircle size={16} /> Your job is live! Candidates can find it now.
        </div>
      )}
      {sp.updated && (
        <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-800 text-sm px-4 py-3 rounded-xl">
          <CheckCircle size={16} /> Listing updated successfully.
        </div>
      )}

      {/* Expiry warning */}
      {job.status === 'active' && days <= 5 && (
        <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-800 text-sm px-4 py-3 rounded-xl">
          <AlertCircle size={16} /> This listing expires in {days} day{days !== 1 ? 's' : ''}.
        </div>
      )}

      {/* Job details summary */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="font-semibold text-slate-800">Listing Details</h2>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {[
            ['Category', job.category?.replace(/-/g, ' ')],
            ['Type', job.job_type?.replace(/-/g, ' ')],
            ['Work Mode', job.work_mode],
            ['Experience', job.experience_level],
            ['Location', job.location ?? '—'],
            ['Salary', job.salary_min ? `$${job.salary_min.toLocaleString()} – $${job.salary_max?.toLocaleString() ?? '?'}` : '—'],
            ['Posted', new Date(job.created_at).toLocaleDateString()],
            ['Expires', `${new Date(job.expires_at).toLocaleDateString()} (${days}d left)`],
          ].map(([label, val]) => (
            <div key={label}>
              <dt className="text-slate-400 text-xs uppercase tracking-wide font-medium">{label}</dt>
              <dd className="text-slate-800 capitalize mt-0.5">{val}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Actions */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <h2 className="font-semibold text-slate-800 mb-4">Actions</h2>

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/jobs/${job.slug}`}
            target="_blank"
            className="flex items-center gap-2 border border-slate-300 text-slate-700 font-medium px-4 py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-colors"
          >
            <Eye size={15} /> View Live Listing
          </Link>

          <Link
            href={`/dashboard/employer/jobs/${id}/edit`}
            className="flex items-center gap-2 border border-slate-300 text-slate-700 font-medium px-4 py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-colors"
          >
            Edit Listing
          </Link>
        </div>

        <hr className="border-slate-100 my-2" />

        {job.status !== 'filled' && (
          <form action={handleFilled}>
            <button type="submit" className="flex items-center gap-2 text-blue-700 border border-blue-200 bg-blue-50 hover:bg-blue-100 font-medium px-4 py-2.5 rounded-xl text-sm transition-colors">
              <CheckCircle size={15} /> Mark as Filled
            </button>
          </form>
        )}

        {(job.status === 'expired' || job.status === 'filled') && (
          <form action={handleRenew}>
            <button type="submit" className="flex items-center gap-2 text-emerald-700 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 font-medium px-4 py-2.5 rounded-xl text-sm transition-colors">
              <RefreshCw size={15} /> Renew Listing (30 more days)
            </button>
          </form>
        )}

        <hr className="border-slate-100 my-2" />

        <form action={handleDelete}>
          <button
            type="submit"
            className="flex items-center gap-2 text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 font-medium px-4 py-2.5 rounded-xl text-sm transition-colors"
            onClick={() => confirm('Delete this listing permanently?')}
          >
            <Trash2 size={15} /> Delete Listing
          </button>
        </form>
      </div>
    </div>
  );
}
