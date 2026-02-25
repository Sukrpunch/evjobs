import { Metadata } from 'next';
import { Search, SlidersHorizontal } from 'lucide-react';
import { JobCard } from '@/components/jobs/JobCard';
import type { Job, JobCategory, JobType, WorkMode } from '@/types';

export const metadata: Metadata = {
  title: 'Browse BESS Jobs',
  description:
    'Browse all open Battery Energy Storage Systems jobs. Filter by category, location, job type, and more.',
};

// ── Filter options ──────────────────────────────────────────────────
const CATEGORIES: { value: JobCategory | ''; label: string }[] = [
  { value: '', label: 'All Categories' },
  { value: 'project-development', label: 'Project Development' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'operations-maintenance', label: 'Operations & Maintenance' },
  { value: 'commissioning', label: 'Commissioning' },
  { value: 'sales-business-development', label: 'Sales & Business Dev' },
  { value: 'finance-investment', label: 'Finance & Investment' },
  { value: 'policy-regulatory', label: 'Policy & Regulatory' },
  { value: 'software-controls', label: 'Software & Controls' },
  { value: 'supply-chain', label: 'Supply Chain' },
];

const JOB_TYPES: { value: JobType | ''; label: string }[] = [
  { value: '', label: 'All Types' },
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'consulting', label: 'Consulting' },
];

const WORK_MODES: { value: WorkMode | ''; label: string }[] = [
  { value: '', label: 'All Modes' },
  { value: 'onsite', label: 'On-site' },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
];

// ── Types ──────────────────────────────────────────────────────────
interface SearchParams {
  q?: string;
  category?: string;
  job_type?: string;
  work_mode?: string;
  page?: string;
}

interface Props {
  searchParams: Promise<SearchParams>;
}

// ── Data fetching (placeholder until Supabase is connected) ─────────
async function getJobs(_params: SearchParams): Promise<{ jobs: Job[]; total: number }> {
  // TODO: replace with Supabase query
  // Example:
  // const supabase = await createClient();
  // let query = supabase.from('jobs').select('*, employer:employers(*)').eq('status', 'active');
  // if (params.q) query = query.ilike('title', `%${params.q}%`);
  // if (params.category) query = query.eq('category', params.category);
  // ...etc
  return { jobs: [], total: 0 };
}

// ── Page ────────────────────────────────────────────────────────────
export default async function JobsPage({ searchParams }: Props) {
  const params = await searchParams;
  const { jobs, total } = await getJobs(params);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Page header */}
      <div className="bg-white border-b border-slate-200 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-slate-900">BESS Jobs</h1>
          <p className="text-slate-500 mt-1">
            {total > 0 ? `${total} open positions` : 'Be the first to post or browse soon'}
          </p>

          {/* Search bar */}
          <form method="get" className="flex flex-col sm:flex-row gap-3 mt-5 max-w-2xl">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                name="q"
                defaultValue={params.q}
                placeholder="Search job titles, keywords..."
                className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Sidebar Filters ── */}
          <aside className="lg:w-64 shrink-0">
            <form method="get" className="bg-white border border-slate-200 rounded-xl p-5 space-y-5 sticky top-24">
              <div className="flex items-center gap-2 font-semibold text-slate-800 text-sm">
                <SlidersHorizontal size={16} />
                Filters
              </div>

              {params.q && <input type="hidden" name="q" value={params.q} />}

              {/* Category */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Category
                </label>
                <select
                  name="category"
                  defaultValue={params.category ?? ''}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              {/* Job Type */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Job Type
                </label>
                <select
                  name="job_type"
                  defaultValue={params.job_type ?? ''}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {JOB_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              {/* Work Mode */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Work Mode
                </label>
                <select
                  name="work_mode"
                  defaultValue={params.work_mode ?? ''}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {WORK_MODES.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors"
              >
                Apply Filters
              </button>

              {(params.category || params.job_type || params.work_mode) && (
                <a
                  href="/jobs"
                  className="block text-center text-sm text-slate-500 hover:text-slate-700 transition-colors"
                >
                  Clear filters
                </a>
              )}
            </form>
          </aside>

          {/* ── Job Listings ── */}
          <div className="flex-1 space-y-4">
            {jobs.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
                <div className="text-5xl">⚡</div>
                <h2 className="text-xl font-bold text-slate-800">No jobs posted yet</h2>
                <p className="text-slate-500 max-w-sm mx-auto">
                  We&apos;re just getting started. Be the first company to post
                  a BESS job — it&apos;s free during our launch period.
                </p>
                <a
                  href="/employers/post-job"
                  className="inline-block bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors mt-2"
                >
                  Post the First Job →
                </a>
              </div>
            ) : (
              jobs.map((job) => <JobCard key={job.id} job={job} />)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
