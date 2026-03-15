'use client';

import { useState, useTransition, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, AlertCircle, CheckCircle2, Zap } from 'lucide-react';
import { updateJob } from '@/lib/jobs/actions';
import { createClient } from '@/lib/supabase/client';
import type { Job } from '@/types';

const CATEGORIES = [
  { value: 'project-development', label: 'Project Development' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'operations-maintenance', label: 'Operations & Maintenance' },
  { value: 'commissioning', label: 'Commissioning' },
  { value: 'sales-business-development', label: 'Sales & Business Development' },
  { value: 'finance-investment', label: 'Finance & Investment' },
  { value: 'policy-regulatory', label: 'Policy & Regulatory' },
  { value: 'software-controls', label: 'Software & Controls' },
  { value: 'supply-chain', label: 'Supply Chain' },
  { value: 'other', label: 'Other' },
];

const JOB_TYPES = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'consulting', label: 'Consulting' },
];

const WORK_MODES = [
  { value: 'onsite', label: 'On-site' },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
];

const EXPERIENCE_LEVELS = [
  { value: 'entry', label: 'Entry Level (0–2 years)' },
  { value: 'mid', label: 'Mid Level (3–5 years)' },
  { value: 'senior', label: 'Senior (6–10 years)' },
  { value: 'lead', label: 'Lead / Staff (10+ years)' },
  { value: 'executive', label: 'Executive / Director' },
];

const INPUT = 'w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white';

export default function EditJobPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    async function fetchJob() {
      const supabase = createClient();
      const { data } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .single();
      setJob(data as Job);
      setLoading(false);
    }
    fetchJob();
  }, [id]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await updateJob(id, formData);
      if (result?.error) setError(result.error);
    });
  }

  if (loading) return (
    <div className="flex items-center justify-center py-20 text-slate-400 text-sm">Loading...</div>
  );

  if (!job) return (
    <div className="text-center py-20 space-y-3">
      <p className="text-slate-500">Job not found.</p>
      <Link href="/dashboard/employer/jobs" className="text-emerald-700 hover:underline text-sm">← Back to jobs</Link>
    </div>
  );

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href={`/dashboard/employer/jobs/${id}`} className="text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Edit Job</h1>
          <p className="text-slate-500 text-sm mt-0.5 truncate">{job.title}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-800 font-medium">
        <Zap size={15} fill="currentColor" className="text-emerald-600" />
        Edits go live immediately
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
            <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
          </div>
        )}

        {/* Role Details */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 border-b border-slate-100 pb-3">Role Details</h2>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Job Title <span className="text-red-500">*</span></label>
            <input type="text" name="title" required defaultValue={job.title} className={INPUT} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Category <span className="text-red-500">*</span></label>
              <select name="category" required defaultValue={job.category} className={INPUT}>
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Experience Level <span className="text-red-500">*</span></label>
              <select name="experience_level" required defaultValue={job.experience_level} className={INPUT}>
                {EXPERIENCE_LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Job Type <span className="text-red-500">*</span></label>
              <select name="job_type" required defaultValue={job.job_type} className={INPUT}>
                {JOB_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Work Mode <span className="text-red-500">*</span></label>
              <select name="work_mode" required defaultValue={job.work_mode} className={INPUT}>
                {WORK_MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Location</label>
            <input type="text" name="location" defaultValue={job.location ?? ''} className={INPUT} placeholder="Austin, TX" />
          </div>
        </div>

        {/* Compensation */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 border-b border-slate-100 pb-3">Compensation</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Salary Min (USD)</label>
              <input type="number" name="salary_min" min={0} step={1000} defaultValue={job.salary_min ?? ''} className={INPUT} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Salary Max (USD)</label>
              <input type="number" name="salary_max" min={0} step={1000} defaultValue={job.salary_max ?? ''} className={INPUT} />
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 border-b border-slate-100 pb-3">Job Description</h2>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Description <span className="text-red-500">*</span></label>
            <textarea name="description" required rows={10} defaultValue={job.description} className={`${INPUT} resize-y`} />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Requirements</label>
            <textarea name="requirements" rows={6} defaultValue={job.requirements ?? ''} className={`${INPUT} resize-y`} />
          </div>
        </div>

        {/* Apply */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 border-b border-slate-100 pb-3">How to Apply</h2>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Application URL</label>
            <input type="text" name="apply_url" defaultValue={job.apply_url ?? ''} className={INPUT} />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Application Email</label>
            <input type="email" name="apply_email" defaultValue={job.apply_email ?? ''} className={INPUT} />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button type="submit" disabled={isPending}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold px-8 py-3.5 rounded-xl transition-colors text-sm">
            {isPending ? 'Saving...' : <><CheckCircle2 size={17} /> Save Changes</>}
          </button>
          <Link href={`/dashboard/employer/jobs/${id}`} className="text-sm text-slate-500 hover:text-slate-700">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
