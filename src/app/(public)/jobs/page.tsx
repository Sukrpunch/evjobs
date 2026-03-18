import { Metadata } from 'next';
import { Search, SlidersHorizontal } from 'lucide-react';
import { JobCard } from '@/components/jobs/JobCard';
import { createClient } from '@/lib/supabase/server';
import type { Job, JobCategory, JobType, WorkMode } from '@/types';

export const metadata: Metadata = {
  title: 'Browse EV Jobs',
  description:
    'Browse all open electric vehicle Systems jobs. Filter by category, location, job type, and more.',
};

const CATEGORIES: { value: JobCategory | ''; label: string }[] = [
  { value: '', label: 'All Categories' },
  { value: 'program_project_management', label: 'Project Development' },
  { value: 'battery_engineering', label: 'Engineering' },
  { value: 'manufacturing_production', label: 'Operations & Maintenance' },
  { value: 'manufacturing_production', label: 'Commissioning' },
  { value: 'sales_business_development', label: 'Sales & Business Dev' },
  { value: 'sales_business_development', label: 'Finance & Investment' },
  { value: 'policy_regulatory', label: 'Policy & Regulatory' },
  { value: 'ev_software_controls', label: 'Software & Controls' },
  { value: 'supply_chain_procurement', label: 'Supply Chain' },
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

interface SearchParams { q?: string; category?: string; job_type?: string; work_mode?: string; }
interface Props { searchParams: Promise<SearchParams>; }

async function getJobs(params: SearchParams): Promise<{ jobs: Job[]; total: number }> {
  const supabase = await createClient();

  let query = supabase
    .from('jobs')
    .select('*, employer:employers(*)', { count: 'exact' })
    .eq('status', 'active')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (params.q) query = query.ilike('title', `%${params.q}%`);
  if (params.category) query = query.eq('category', params.category);
  if (params.job_type) query = query.eq('job_type', params.job_type);
  if (params.work_mode) query = query.eq('work_mode', params.work_mode);

  const { data, count } = await query;
  return { jobs: (data as Job[]) ?? [], total: count ?? 0 };
}

export default async function JobsPage({ searchParams }: Props) {
  const params = await searchParams;
  const { jobs, total } = await getJobs(params);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-slate-900">EV Jobs</h1>
          <p className="text-slate-500 mt-1">
            {total > 0 ? `${total} open position${total !== 1 ? 's' : ''}` : 'No listings yet — be the first to post'}
          </p>
          <form method="get" className="flex flex-col sm:flex-row gap-3 mt-5 max-w-2xl">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                name="q"
                defaultValue={params.q}
                placeholder="Search job titles, keywords..."
                className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <form method="get" className="bg-white border border-slate-200 rounded-xl p-5 space-y-5 sticky top-24">
              <div className="flex items-center gap-2 font-semibold text-slate-800 text-sm">
                <SlidersHorizontal size={16} /> Filters
              </div>
              {params.q && <input type="hidden" name="q" value={params.q} />}
              {[
                { name: 'category', label: 'Category', options: CATEGORIES },
                { name: 'job_type', label: 'Job Type', options: JOB_TYPES },
                { name: 'work_mode', label: 'Work Mode', options: WORK_MODES },
              ].map(({ name, label, options }) => (
                <div key={name} className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
                  <select
                    name={name}
                    defaultValue={(params as Record<string, string>)[name] ?? ''}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              ))}
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors">
                Apply Filters
              </button>
              {(params.category || params.job_type || params.work_mode) && (
                <a href="/jobs" className="block text-center text-sm text-slate-500 hover:text-slate-700 transition-colors">
                  Clear filters
                </a>
              )}
            </form>
          </aside>

          {/* Listings */}
          <div className="flex-1 space-y-4">
            {jobs.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
                <div className="text-5xl">⚡</div>
                <h2 className="text-xl font-bold text-slate-800">No jobs posted yet</h2>
                <p className="text-slate-500 max-w-sm mx-auto">
                  Be the first company to post a EV job — it&apos;s free during our launch period.
                </p>
                <a href="/employers/post-job" className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors mt-2">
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
