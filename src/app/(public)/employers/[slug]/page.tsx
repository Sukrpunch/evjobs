import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Globe, MapPin, Briefcase, ArrowLeft, Users, Building2,
  Zap, CheckCircle, ChevronRight, BadgeCheck
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { JobCard } from '@/components/jobs/JobCard';
import type { Employer, Job } from '@/types';
import companiesData from '@/data/companies.json';
import { CompanyViewTracker } from '@/components/company/CompanyViewTracker';
import { FollowCompanyButton } from '@/components/company/FollowCompanyButton';

// ── Types ──────────────────────────────────────────────────────────────────

interface CompanyProfile {
  slug: string;
  name: string;
  website: string;
  headquarters: string;
  state: string;
  founded: number;
  employees: string;
  employeeTier: string;
  description: string;
  sectors: string[];
  companyType: string;
  isoMarkets: string[];
  technologies: string[];
  hiringRoles: string[];
  linkedinUrl: string;
  logo: string;
  claimedAt: string | null;
  claimedBy: string | null;
  freePostingsRemaining: number;
  postingThreshold: number;
  featured: boolean;
  tags: string[];
}

const companies = companiesData as CompanyProfile[];

const SECTOR_LABELS: Record<string, string> = {
  'utility-scale': 'Utility-Scale',
  'commercial-industrial': 'C&I',
  'residential': 'Residential',
  'microgrid': 'Microgrid',
  'virtual-power-plant': 'VPP',
  'front-of-meter': 'Front-of-Meter',
  'behind-the-meter': 'Behind-the-Meter',
};

const TYPE_LABELS: Record<string, string> = {
  'oem-integrator': 'OEM / Integrator',
  'developer-ipp': 'Developer / IPP',
  'epc-contractor': 'EPC Contractor',
  'utility': 'Utility',
  'software-controls': 'Software & Controls',
  'financing-investment': 'Financing & Investment',
  'consulting': 'Consulting',
  'staffing': 'Staffing & Recruiting',
  'supply-chain': 'Supply Chain',
};

// ── Data fetchers ───────────────────────────────────────────────────────────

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

async function getSimilarJobs(slug: string, hiringRoles: string[]): Promise<Job[]> {
  const supabase = await createClient();
  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('company_slug', slug)
    .single();

  const query = supabase
    .from('jobs')
    .select('*, employer:employers(*)')
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(6);

  if (employer) {
    query.neq('employer_id', employer.id);
  }

  if (hiringRoles.length > 0) {
    query.in('category', hiringRoles);
  }

  const { data } = await query;
  return (data as Job[]) ?? [];
}

// ── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const profile = companies.find((c) => c.slug === slug);
  const result = await getEmployerWithJobs(slug);
  const name = result?.employer.company_name ?? profile?.name ?? 'Employer';
  return {
    title: `${name} BESS Jobs — BESSjobs.com`,
    description: `View open Battery Energy Storage jobs at ${name}. ${profile?.description?.slice(0, 100) ?? ''}`,
  };
}

export async function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function EmployerProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const profile = companies.find((c) => c.slug === slug);
  const result = await getEmployerWithJobs(slug);

  // Must exist in either our companies list or Supabase
  if (!profile && !result) return notFound();

  const employer = result?.employer ?? null;
  const jobs = result?.jobs ?? [];
  const isClaimed = !!employer;
  const activeJobCount = jobs.length;
  const meetsThreshold = profile ? activeJobCount >= profile.postingThreshold : true;

  const similarJobs = meetsThreshold
    ? []
    : await getSimilarJobs(slug, profile?.hiringRoles ?? []);

  const displayName = employer?.company_name ?? profile?.name ?? '';
  const displayLocation = employer?.location ?? profile?.headquarters ?? '';
  const displayWebsite = employer?.website ?? profile?.website ?? '';
  const displayDescription = employer?.description ?? profile?.description ?? '';
  const displayLogo = employer?.logo_url ?? profile?.logo ?? '';

  return (
    <div className="min-h-screen bg-slate-50">
      <CompanyViewTracker slug={slug} />

      {/* Unclaimed banner */}
      {!isClaimed && profile && (
        <div className="bg-emerald-600 text-white py-3 px-4">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="font-semibold text-sm">
                🏢 Is this your company? Claim your free profile.
              </p>
              <p className="text-emerald-100 text-xs">
                Get <strong>3 free job postings</strong>, a branded employer page, and access to the BESS talent pool. No credit card required.
              </p>
            </div>
            <Link
              href={`/register?type=employer&claim=${slug}`}
              className="shrink-0 bg-white text-emerald-700 font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-emerald-50 transition-colors whitespace-nowrap"
            >
              Claim Your Profile →
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">

        <Link href="/employers" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={16} /> All Companies
        </Link>

        {/* Company header card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-7">
          <div className="flex items-start gap-5">
            {displayLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={displayLogo} alt={displayName} className="w-16 h-16 rounded-xl object-contain border border-slate-200 shrink-0" />
            ) : (
              <div className="w-16 h-16 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-2xl font-bold text-emerald-600 shrink-0">
                {displayName[0]}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-slate-900">{displayName}</h1>
                {isClaimed && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    <BadgeCheck size={12} /> Verified
                  </span>
                )}
                {profile?.featured && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                    ⭐ Featured
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500">
                {displayLocation && (
                  <span className="flex items-center gap-1.5"><MapPin size={14} />{displayLocation}</span>
                )}
                {displayWebsite && (
                  <a href={displayWebsite} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-emerald-700 hover:underline">
                    <Globe size={14} /> {displayWebsite.replace(/^https?:\/\//, '')}
                  </a>
                )}
                {profile?.employees && (
                  <span className="flex items-center gap-1.5"><Users size={14} />{profile.employees} employees</span>
                )}
                {profile?.founded && (
                  <span className="flex items-center gap-1.5"><Building2 size={14} />Founded {profile.founded}</span>
                )}
                <span className="flex items-center gap-1.5">
                  <Briefcase size={14} /> {activeJobCount} open position{activeJobCount !== 1 ? 's' : ''}
                </span>
              </div>

              {displayDescription && (
                <p className="mt-4 text-slate-600 text-sm leading-relaxed max-w-2xl">{displayDescription}</p>
              )}
            </div>
          </div>

          {/* Follow button */}
          <div className="mt-5 max-w-xs">
            <FollowCompanyButton companySlug={slug} companyName={displayName} />
          </div>

          {/* Metadata tags */}
          {profile && (
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
              <div className="flex flex-wrap gap-2">
                {profile.companyType && (
                  <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {TYPE_LABELS[profile.companyType] ?? profile.companyType}
                  </span>
                )}
                {profile.sectors.map((s) => (
                  <span key={s} className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-100">
                    {SECTOR_LABELS[s] ?? s}
                  </span>
                ))}
                {profile.isoMarkets.map((m) => (
                  <span key={m} className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full border border-blue-100">
                    {m}
                  </span>
                ))}
              </div>
              {profile.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {profile.technologies.map((t) => (
                    <span key={t} className="bg-slate-800 text-slate-300 text-xs px-2.5 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Open positions */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            Open Positions at {displayName}
          </h2>

          {jobs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              {!isClaimed ? (
                <>
                  <Zap size={32} className="text-emerald-400 mx-auto" />
                  <p className="text-slate-700 font-semibold">No listings yet — this profile hasn&apos;t been claimed.</p>
                  <p className="text-sm text-slate-400 max-w-sm mx-auto">
                    Are you from {displayName}? Claim this page and post your first 3 jobs for free.
                  </p>
                  <Link
                    href={`/register?type=employer&claim=${slug}`}
                    className="inline-flex items-center gap-1.5 bg-emerald-600 text-white font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors mt-2"
                  >
                    Claim & Post Jobs <ChevronRight size={14} />
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-slate-500 font-medium">No open positions right now.</p>
                  <p className="text-sm text-slate-400">Check back soon, or set a job alert.</p>
                  <Link href="/jobs" className="inline-block text-sm text-emerald-700 font-medium hover:underline mt-1">
                    Browse all BESS jobs →
                  </Link>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          )}
        </div>

        {/* Claim perks (unclaimed only) */}
        {!isClaimed && profile && (
          <div className="bg-white border border-emerald-200 rounded-2xl p-7">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              What you get when you claim this page
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { icon: '🎁', title: '3 Free Job Postings', desc: 'Yours to keep — even after our free launch period ends.' },
                { icon: '📊', title: 'Employer Dashboard', desc: 'Post, manage, and track all listings in one place.' },
                { icon: '🔍', title: 'BESS Talent Pool', desc: 'Reach candidates who are specifically looking for BESS roles.' },
              ].map((perk) => (
                <div key={perk.title} className="flex gap-3">
                  <span className="text-2xl shrink-0">{perk.icon}</span>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">{perk.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{perk.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href={`/register?type=employer&claim=${slug}`}
              className="inline-flex items-center gap-2 bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors"
            >
              <CheckCircle size={16} />
              Claim Your Free Profile
            </Link>
          </div>
        )}

        {/* Similar jobs (shown when below posting threshold) */}
        {!meetsThreshold && similarJobs.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Similar BESS Jobs You Might Like
              </h2>
              <Link href="/jobs" className="text-sm text-emerald-700 font-medium hover:underline">
                View all jobs →
              </Link>
            </div>
            <div className="space-y-3">
              {similarJobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
