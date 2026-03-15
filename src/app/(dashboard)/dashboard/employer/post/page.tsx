'use client';

import { useState, useTransition } from 'react';
import { AlertCircle, CheckCircle2, Zap } from 'lucide-react';
import { postJob } from '@/lib/jobs/actions';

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

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

const INPUT =
  'w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white';
const SELECT = INPUT;

export default function PostJobPage() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    // Basic validation
    const desc = (formData.get('description') as string)?.trim();
    if (!desc || desc.length < 50) {
      setError('Job description must be at least 50 characters.');
      return;
    }

    startTransition(async () => {
      const result = await postJob(formData);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Post a New Job</h1>
        <p className="text-slate-500 text-sm mt-1">
          Your listing goes live immediately and stays active for 30 days.
        </p>
      </div>

      {/* Free launch badge */}
      <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-800 font-medium">
        <Zap size={15} fill="currentColor" className="text-emerald-600" />
        Free during our launch period — no payment required
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {error && (
          <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {/* ── Section 1: Role basics ── */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 text-base border-b border-slate-100 pb-3">
            Role Details
          </h2>

          <Field label="Job Title" required>
            <input
              type="text"
              name="title"
              required
              className={INPUT}
              placeholder="e.g. BESS Commissioning Engineer"
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Category" required>
              <select name="category" required className={SELECT}>
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </Field>

            <Field label="Experience Level" required>
              <select name="experience_level" required className={SELECT}>
                <option value="">Select level</option>
                {EXPERIENCE_LEVELS.map((l) => (
                  <option key={l.value} value={l.value}>{l.label}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Job Type" required>
              <select name="job_type" required className={SELECT}>
                <option value="">Select type</option>
                {JOB_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </Field>

            <Field label="Work Mode" required>
              <select name="work_mode" required className={SELECT}>
                <option value="">Select mode</option>
                {WORK_MODES.map((m) => (
                  <option key={m.value} value={m.value}>{m.label}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field
            label="Location"
            hint="City, State or Region — e.g. Austin, TX or ERCOT Market"
          >
            <input
              type="text"
              name="location"
              className={INPUT}
              placeholder="Austin, TX"
            />
          </Field>
        </div>

        {/* ── Section 2: Compensation ── */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 text-base border-b border-slate-100 pb-3">
            Compensation{' '}
            <span className="text-slate-400 font-normal text-sm">(optional — recommended)</span>
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Salary Min (USD / year)">
              <input
                type="number"
                name="salary_min"
                min={0}
                step={1000}
                className={INPUT}
                placeholder="80000"
              />
            </Field>
            <Field label="Salary Max (USD / year)">
              <input
                type="number"
                name="salary_max"
                min={0}
                step={1000}
                className={INPUT}
                placeholder="120000"
              />
            </Field>
          </div>
          <p className="text-xs text-slate-400">
            💡 Jobs with salary ranges get significantly more applicants. Be transparent.
          </p>
        </div>

        {/* ── Section 3: Description ── */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 text-base border-b border-slate-100 pb-3">
            Job Description
          </h2>

          <Field
            label="Description"
            required
            hint="Describe the role, responsibilities, team, and what success looks like. Min 50 characters."
          >
            <textarea
              name="description"
              required
              rows={10}
              className={`${INPUT} resize-y`}
              placeholder={`About the role:\n\nResponsibilities:\n- \n- \n\nWhat you'll be working on:\n`}
            />
          </Field>

          <Field
            label="Requirements"
            hint="List required and preferred qualifications, certifications, and skills."
          >
            <textarea
              name="requirements"
              rows={6}
              className={`${INPUT} resize-y`}
              placeholder={`Required:\n- 3+ years BESS commissioning experience\n- Familiarity with LFP chemistry\n\nPreferred:\n- NABCEP certification\n- NFPA 855 knowledge`}
            />
          </Field>
        </div>

        {/* ── Section 4: How to apply ── */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 text-base border-b border-slate-100 pb-3">
            How to Apply
          </h2>
          <p className="text-sm text-slate-500">
            Provide at least one of the following — a URL (ATS link) or an email address.
          </p>

          <Field
            label="Application URL"
            hint="Link to your ATS (Greenhouse, Lever, Workday, etc.)"
          >
            <input
              type="text"
              name="apply_url"
              className={INPUT}
              placeholder="https://jobs.yourcompany.com/apply/12345"
            />
          </Field>

          <Field label="Application Email" hint="Candidates will email their application here">
            <input
              type="email"
              name="apply_email"
              className={INPUT}
              placeholder="recruiting@yourcompany.com"
            />
          </Field>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={isPending}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold px-8 py-3.5 rounded-xl transition-colors text-sm"
          >
            {isPending ? (
              'Publishing...'
            ) : (
              <>
                <CheckCircle2 size={17} />
                Publish Job — Free
              </>
            )}
          </button>
          <p className="text-xs text-slate-400">
            Goes live immediately · Active for 30 days · Edit anytime
          </p>
        </div>
      </form>
    </div>
  );
}
