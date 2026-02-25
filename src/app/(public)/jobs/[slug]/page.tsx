import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  Building2,
  ArrowLeft,
  Globe,
  Share2,
  Flag,
} from 'lucide-react';
import type { Job } from '@/types';

// ── Data fetching (placeholder until Supabase) ───────────────────────
async function getJob(_slug: string): Promise<Job | null> {
  // TODO: replace with Supabase query
  // const supabase = await createClient();
  // const { data } = await supabase
  //   .from('jobs')
  //   .select('*, employer:employers(*)')
  //   .eq('slug', slug)
  //   .eq('status', 'active')
  //   .single();
  // return data ?? null;
  return null;
}

// ── Metadata ─────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) return { title: 'Job Not Found' };
  return {
    title: `${job.title} at ${job.employer?.company_name}`,
    description: `${job.title} — ${job.work_mode}, ${job.location ?? 'Location TBD'}. Apply on BESSjobs.com.`,
  };
}

const JOB_TYPE_LABELS: Record<string, string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  contract: 'Contract',
  consulting: 'Consulting',
};

const EXPERIENCE_LABELS: Record<string, string> = {
  entry: 'Entry Level',
  mid: 'Mid Level',
  senior: 'Senior',
  lead: 'Lead / Staff',
  executive: 'Executive',
};

function formatSalary(min?: number, max?: number, currency = 'USD') {
  if (!min && !max) return null;
  const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(n);
  if (min && max) return `${fmt(min)} – ${fmt(max)} / year`;
  if (min) return `${fmt(min)}+ / year`;
  if (max) return `Up to ${fmt(max)} / year`;
}

function daysUntilExpiry(expiresAt: string) {
  const diff = new Date(expiresAt).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86400000));
}

// ── Page ─────────────────────────────────────────────────────────────
export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJob(slug);

  if (!job) return notFound();

  const salary = formatSalary(job.salary_min, job.salary_max, job.salary_currency);
  const daysLeft = daysUntilExpiry(job.expires_at);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Back */}
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back to Jobs
        </Link>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Main Content ── */}
          <div className="flex-1 space-y-6">

            {/* Header card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-7">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-xl font-bold text-slate-500 shrink-0">
                  {job.employer?.company_name?.[0] ?? '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-500">{job.employer?.company_name}</p>
                  <h1 className="text-2xl font-bold text-slate-900 mt-0.5">{job.title}</h1>
                  <div className="flex flex-wrap gap-3 mt-3 text-sm text-slate-600">
                    {job.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-slate-400" />
                        {job.location}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={14} className="text-slate-400" />
                      {JOB_TYPE_LABELS[job.job_type] ?? job.job_type}
                    </span>
                    <span className="flex items-center gap-1.5 capitalize">
                      <Building2 size={14} className="text-slate-400" />
                      {job.work_mode}
                    </span>
                    {salary && (
                      <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                        <DollarSign size={14} />
                        {salary}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Experience + expiry badges */}
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-1 rounded-full">
                  {EXPERIENCE_LABELS[job.experience_level] ?? job.experience_level}
                </span>
                {daysLeft <= 7 && (
                  <span className="text-xs font-medium bg-orange-50 text-orange-700 border border-orange-200 px-2.5 py-1 rounded-full">
                    ⏰ Expires in {daysLeft} day{daysLeft !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white border border-slate-200 rounded-2xl p-7">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Job Description</h2>
              <div
                className="prose text-slate-700 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: job.description }}
              />
            </div>

            {/* Requirements */}
            {job.requirements && (
              <div className="bg-white border border-slate-200 rounded-2xl p-7">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Requirements</h2>
                <div
                  className="prose text-slate-700 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: job.requirements }}
                />
              </div>
            )}

            {/* Report / share */}
            <div className="flex gap-4 text-xs text-slate-400">
              <button className="flex items-center gap-1 hover:text-slate-600 transition-colors">
                <Share2 size={12} /> Share
              </button>
              <button className="flex items-center gap-1 hover:text-slate-600 transition-colors">
                <Flag size={12} /> Report listing
              </button>
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div className="lg:w-72 shrink-0 space-y-5">

            {/* Apply card */}
            <div className="bg-white border border-emerald-300 rounded-2xl p-6 space-y-4 sticky top-24">
              <h3 className="font-bold text-slate-900 text-lg">Apply for this role</h3>

              {job.apply_url ? (
                <a
                  href={job.apply_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl text-center transition-colors"
                >
                  Apply Now →
                </a>
              ) : job.apply_email ? (
                <a
                  href={`mailto:${job.apply_email}?subject=Application: ${encodeURIComponent(job.title)}`}
                  className="block w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl text-center transition-colors"
                >
                  Apply via Email →
                </a>
              ) : (
                <p className="text-sm text-slate-500">
                  Contact the employer directly for application instructions.
                </p>
              )}

              <p className="text-xs text-slate-400 text-center">
                <Clock size={11} className="inline mr-1" />
                {daysLeft > 0
                  ? `Listing expires in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}`
                  : 'Listing has expired'}
              </p>
            </div>

            {/* Company card */}
            {job.employer && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider text-slate-500">
                  About the Company
                </h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-500">
                    {job.employer.company_name[0]}
                  </div>
                  <span className="font-semibold text-slate-800">{job.employer.company_name}</span>
                </div>
                {job.employer.description && (
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-4">
                    {job.employer.description}
                  </p>
                )}
                {job.employer.website && (
                  <a
                    href={job.employer.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-emerald-700 hover:underline"
                  >
                    <Globe size={13} /> Visit website
                  </a>
                )}
                <Link
                  href={`/employers/${job.employer.company_slug}`}
                  className="block text-sm text-slate-500 hover:text-emerald-700 transition-colors"
                >
                  View all jobs from {job.employer.company_name} →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
