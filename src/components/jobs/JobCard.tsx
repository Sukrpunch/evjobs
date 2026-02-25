import Link from 'next/link';
import { MapPin, Clock, Briefcase, DollarSign, Star } from 'lucide-react';
import type { Job } from '@/types';

interface JobCardProps {
  job: Job;
}

const CATEGORY_LABELS: Record<string, string> = {
  'project-development': 'Project Development',
  'engineering': 'Engineering',
  'operations-maintenance': 'Operations & Maintenance',
  'commissioning': 'Commissioning',
  'sales-business-development': 'Sales & Business Dev',
  'finance-investment': 'Finance & Investment',
  'policy-regulatory': 'Policy & Regulatory',
  'software-controls': 'Software & Controls',
  'supply-chain': 'Supply Chain',
  'other': 'Other',
};

const JOB_TYPE_LABELS: Record<string, string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  'contract': 'Contract',
  'consulting': 'Consulting',
};

const WORK_MODE_COLORS: Record<string, string> = {
  remote: 'bg-blue-50 text-blue-700 border-blue-200',
  hybrid: 'bg-purple-50 text-purple-700 border-purple-200',
  onsite: 'bg-slate-100 text-slate-600 border-slate-200',
};

function formatSalary(min?: number, max?: number, currency = 'USD') {
  if (!min && !max) return null;
  const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(n);
  if (min && max) return `${fmt(min)} – ${fmt(max)}`;
  if (min) return `${fmt(min)}+`;
  if (max) return `Up to ${fmt(max)}`;
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export function JobCard({ job }: JobCardProps) {
  const salary = formatSalary(job.salary_min, job.salary_max, job.salary_currency);

  return (
    <Link
      href={`/jobs/${job.slug}`}
      className={`group block bg-white border rounded-xl p-5 hover:shadow-md hover:border-emerald-300 transition-all ${
        job.is_featured ? 'border-emerald-400 ring-1 ring-emerald-200' : 'border-slate-200'
      }`}
    >
      {job.is_featured && (
        <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700 mb-3">
          <Star size={12} fill="currentColor" />
          Featured
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Company logo placeholder */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-sm font-bold text-slate-500">
              {job.employer?.company_name?.[0] ?? '?'}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 truncate">{job.employer?.company_name}</p>
              <h3 className="font-semibold text-slate-900 text-base leading-tight group-hover:text-emerald-700 transition-colors truncate">
                {job.title}
              </h3>
            </div>
          </div>

          {/* Tags row */}
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
              {CATEGORY_LABELS[job.category] ?? job.category}
            </span>
            <span className="text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-0.5 rounded-full">
              {JOB_TYPE_LABELS[job.job_type] ?? job.job_type}
            </span>
            <span className={`text-xs font-medium border px-2.5 py-0.5 rounded-full ${WORK_MODE_COLORS[job.work_mode]}`}>
              {job.work_mode.charAt(0).toUpperCase() + job.work_mode.slice(1)}
            </span>
          </div>

          {/* Details row */}
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-500">
            {job.location && (
              <span className="flex items-center gap-1">
                <MapPin size={12} /> {job.location}
              </span>
            )}
            {salary && (
              <span className="flex items-center gap-1">
                <DollarSign size={12} /> {salary}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock size={12} /> {timeAgo(job.created_at)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
