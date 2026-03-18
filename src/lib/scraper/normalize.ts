// ============================================================
// evjobs.ai — Job Data Normalizer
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
  ['battery_engineering', ['battery', 'bms', 'pack design', 'cell chemistry', 'thermal management', 'battery engineer']],
  ['power_electronics', ['power electronics', 'inverter', 'converter', 'semiconductor', 'sic', 'gan', 'power semiconductor']],
  ['charging_infrastructure', ['charging', 'evse', 'dc fast charging', 'charging station', 'grid integration', 'charging infrastructure']],
  ['ev_software_controls', ['software', 'controls', 'firmware', 'developer', 'devops', 'data engineer', 'ml', 'machine learning', 'ai ', 'platform', 'backend', 'frontend', 'fullstack', 'full-stack', 'autosar', 'can bus', 'lin bus']],
  ['vehicle_integration', ['vehicle integration', 'vehicle engineer', 'integration engineer', 'vehicle systems']],
  ['autonomous_systems', ['autonomous', 'adas', 'sensor fusion', 'lidar', 'computer vision', 'perception']],
  ['manufacturing_production', ['manufacturing', 'production', 'npi', 'process engineer', 'quality', 'testing', 'commissioning', 'startup', 'field engineer']],
  ['grid_energy_storage', ['grid', 'energy storage', 'ercot', 'caiso', 'pjm', 'energy management', 'scada', 'ems']],
  ['sales_business_development', ['sales', 'business development', 'account executive', 'account manager', 'partnership', 'commercial', 'revenue', 'growth', 'marketing']],
  ['program_project_management', ['project manager', 'program manager', 'program director', 'project development', 'development manager', 'origination', 'permitting', 'interconnection']],
  ['supply_chain_procurement', ['supply chain', 'procurement', 'logistics', 'sourcing', 'vendor', 'materials', 'warehouse', 'procurement specialist']],
  ['policy_regulatory', ['policy', 'regulatory', 'government', 'affairs', 'compliance', 'legal', 'counsel', 'attorney']],
];

export function inferCategory(title: string, department?: string): JobCategory {
  const text = `${title} ${department ?? ''}`.toLowerCase();
  for (const [category, signals] of CATEGORY_SIGNALS) {
    if (signals.some((s) => text.includes(s))) return category;
  }
  return 'sales_business_development'; // default fallback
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
