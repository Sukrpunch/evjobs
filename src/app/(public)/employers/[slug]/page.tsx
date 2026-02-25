import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Globe, MapPin, Briefcase, ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { JobCard } from '@/components/jobs/JobCard';
import type { Employer, Job } from '@/types';

async function getEmployerWithJobs(slug: string): Promise<{ employer: Employer; jobs: Job[] } | null> {
  const supabase = await createClient();

  const { data: employer } = await supabase
    .from('employers')
    .select('*')
    .eq('company_slug', slug)
    .single();

  if (!employer) return null;

  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, employer:employers(*)')
    .eq('employer_id', employer.id)
    .eq('status', 'active')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  return { employer: employer as Employer, jobs: (jobs as Job[]) ?? [] };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const result = await getEmployerWithJobs(slug);
  if (!result) return { title: 'Employer Not Found' };
  return {
    title: `${result.employer.company_name} — BESS Jobs`,
    description: `View open Battery Energy Storage jobs at ${result.employer.company_name} on BESSjobs.com.`,
  };
}

export default async function EmployerProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = await getEmployerWithJobs(slug);
  if (!result) return notFound();

  const { employer, jobs } = result;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">

        <Link href="/jobs" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={16} /> Back to Jobs
        </Link>

        {/* Company header */}
        <div className="bg-white border border-slate-200 rounded-2xl p-7">
          <div className="flex items-start gap-5">
            {employer.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={employer.logo_url} alt={employer.company_name} className="w-16 h-16 rounded-xl object-contain border border-slate-200" />
            ) : (
              <div className="w-16 h-16 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-2xl font-bold text-slate-500 shrink-0">
                {employer.company_name[0]}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-slate-900">{employer.company_name}</h1>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500">
                {employer.location && (
                  <span className="flex items-center gap-1.5"><MapPin size={14} />{employer.location}</span>
                )}
                {employer.website && (
                  <a href={employer.website} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-emerald-700 hover:underline">
                    <Globe size={14} /> {employer.website.replace(/^https?:\/\//, '')}
                  </a>
                )}
                <span className="flex items-center gap-1.5">
                  <Briefcase size={14} /> {jobs.length} open position{jobs.length !== 1 ? 's' : ''}
                </span>
              </div>
              {employer.description && (
                <p className="mt-4 text-slate-600 text-sm leading-relaxed max-w-2xl">{employer.description}</p>
              )}
            </div>
          </div>
        </div>

        {/* Open jobs */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            Open Positions at {employer.company_name}
          </h2>

          {jobs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <p className="text-slate-500 font-medium">No open positions right now</p>
              <p className="text-sm text-slate-400">Check back soon, or browse all BESS jobs.</p>
              <Link href="/jobs" className="inline-block text-sm text-emerald-700 font-medium hover:underline mt-1">
                Browse all jobs →
              </Link>
            </div>
          ) : (
            jobs.map((job) => <JobCard key={job.id} job={job} />)
          )}
        </div>
      </div>
    </div>
  );
}
