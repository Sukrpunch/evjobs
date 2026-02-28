// ============================================================
// BESSjobs.com — Job Data Normalizer
// Converts raw scraped job data into our Job schema
// ============================================================

import type { JobCategory, JobType, WorkMode, ExperienceLevel } from '@/types';

export interface RawScrapedJob {
  title: string;
  location?: string;
  department?: string;
  url: string;
  description?: string;
  employmentType?: string;
}

export interface NormalizedJob {
  title: string;
  slug: string;
  category: JobCategory;
  job_type: JobType;
  work_mode: WorkMode;
  experience_level: ExperienceLevel;
  location: string;
  description: string;
  apply_url: string;
  source_url: string;
  source_company_slug: string;
  is_scraped: boolean;
  scraped_at: string;
}

// ── Category inference from title/department ──────────────────

const CATEGORY_SIGNALS: [JobCategory, string[]][] = [
  ['engineering', ['engineer', 'engineering', 'electrical', 'mechanical', 'structural', 'power systems', 'grid', 'battery', 'thermal', 'hardware']],
  ['software-controls', ['software', 'controls', 'scada', 'firmware', 'developer', 'devops', 'data engineer', 'ml', 'machine learning', 'ai ', 'platform', 'backend', 'frontend', 'fullstack', 'full-stack']],
  ['project-development', ['project manager', 'program manager', 'project developer', 'development manager', 'origination', 'project management', 'permitting', 'interconnection', 'land']],
  ['commissioning', ['commissioning', 'startup', 'start-up', 'field engineer', 'site engineer', 'testing', 'quality']],
  ['operations-maintenance', ['operations', 'o&m', 'maintenance', 'asset management', 'plant manager', 'site manager', 'facility']],
  ['sales-business-development', ['sales', 'business development', 'account executive', 'account manager', 'partnership', 'commercial', 'revenue', 'growth', 'marketing']],
  ['finance-investment', ['finance', 'financial', 'investment', 'analyst', 'treasury', 'accounting', 'controller', 'cfo', 'procurement', 'contracts']],
  ['policy-regulatory', ['policy', 'regulatory', 'government', 'affairs', 'compliance', 'legal', 'counsel', 'attorney']],
  ['supply-chain', ['supply chain', 'procurement', 'logistics', 'sourcing', 'vendor', 'materials', 'warehouse']],
];

export function inferCategory(title: string, department?: string): JobCategory {
  const text = `${title} ${department ?? ''}`.toLowerCase();
  for (const [category, signals] of CATEGORY_SIGNALS) {
    if (signals.some((s) => text.includes(s))) return category;
  }
  return 'other';
}

// ── Work mode inference ────────────────────────────────────────

export function inferWorkMode(title: string, location?: string): WorkMode {
  const text = `${title} ${location ?? ''}`.toLowerCase();
  if (text.includes('remote')) return 'remote';
  if (text.includes('hybrid')) return 'hybrid';
  return 'onsite';
}

// ── Experience level inference ─────────────────────────────────

export function inferExperienceLevel(title: string): ExperienceLevel {
  const t = title.toLowerCase();
  if (t.includes('vp ') || t.includes('vice president') || t.includes('chief') || t.includes('cto') || t.includes('ceo') || t.includes('cfo') || t.includes('director')) return 'executive';
  if (t.includes('senior') || t.includes(' sr ') || t.includes('sr.') || t.includes('lead') || t.includes('principal') || t.includes('staff ')) return 'senior';
  if (t.includes('junior') || t.includes(' jr ') || t.includes('associate') || t.includes('entry') || t.includes('intern')) return 'entry';
  if (t.includes('manager') || t.includes('head of')) return 'lead';
  return 'mid';
}

// ── Job type inference ─────────────────────────────────────────

export function inferJobType(raw?: string): JobType {
  if (!raw) return 'full-time';
  const t = raw.toLowerCase();
  if (t.includes('contract') || t.includes('contractor')) return 'contract';
  if (t.includes('part')) return 'part-time';
  if (t.includes('consult')) return 'consulting';
  return 'full-time';
}

// ── Slug generator ─────────────────────────────────────────────

export function makeSlug(companySlug: string, title: string, suffix?: string): string {
  const base = `${companySlug}-${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
  return suffix ? `${base}-${suffix}` : base;
}

// ── Main normalizer ────────────────────────────────────────────

export function normalizeJob(raw: RawScrapedJob, companySlug: string): NormalizedJob {
  return {
    title: raw.title.trim(),
    slug: makeSlug(companySlug, raw.title, Date.now().toString(36)),
    category: inferCategory(raw.title, raw.department),
    job_type: inferJobType(raw.employmentType),
    work_mode: inferWorkMode(raw.title, raw.location),
    experience_level: inferExperienceLevel(raw.title),
    location: raw.location?.trim() ?? 'United States',
    description: raw.description ?? `<p>View full job description at the company's careers page.</p>`,
    apply_url: raw.url,
    source_url: raw.url,
    source_company_slug: companySlug,
    is_scraped: true,
    scraped_at: new Date().toISOString(),
  };
}
