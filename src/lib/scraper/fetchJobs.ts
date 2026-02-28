// ============================================================
// BESSjobs.com — ATS Job Fetchers
// Pulls job listings from Greenhouse, Lever, Ashby, and HTML
// ============================================================

import type { ScrapeTarget } from '@/data/scrapeTargets';
import { normalizeJob, type RawScrapedJob, type NormalizedJob } from './normalize';

// ── Greenhouse ─────────────────────────────────────────────────
// Public API: https://boards-api.greenhouse.io/v1/boards/{token}/jobs
async function fetchGreenhouse(target: ScrapeTarget): Promise<NormalizedJob[]> {
  const url = `https://boards-api.greenhouse.io/v1/boards/${target.atsId}/jobs?content=true`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Greenhouse fetch failed for ${target.slug}: ${res.status}`);
  const data = await res.json();

  const jobs: RawScrapedJob[] = (data.jobs ?? [])
    .filter((j: Record<string, unknown>) => {
      // Filter for BESS-relevant roles only
      const title = ((j.title as string) ?? '').toLowerCase();
      return isBESSRelevant(title);
    })
    .map((j: Record<string, unknown>) => ({
      title: j.title as string,
      location: (j.location as Record<string, string>)?.name,
      department: ((j.departments as Array<Record<string, string>>)?.[0])?.name,
      url: j.absolute_url as string,
      description: j.content as string | undefined,
      employmentType: 'full-time',
    }));

  return jobs.map((r) => normalizeJob(r, target.slug));
}

// ── Lever ──────────────────────────────────────────────────────
// Public API: https://api.lever.co/v0/postings/{company}
async function fetchLever(target: ScrapeTarget): Promise<NormalizedJob[]> {
  const url = `https://api.lever.co/v0/postings/${target.atsId}?mode=json`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Lever fetch failed for ${target.slug}: ${res.status}`);
  const data: Array<Record<string, unknown>> = await res.json();

  const jobs: RawScrapedJob[] = data
    .filter((j) => isBESSRelevant((j.text as string ?? '').toLowerCase()))
    .map((j) => ({
      title: j.text as string,
      location: (j.categories as Record<string, string>)?.location,
      department: (j.categories as Record<string, string>)?.department,
      url: j.hostedUrl as string,
      description: (j.descriptionPlain as string | undefined) ?? (j.description as string | undefined),
      employmentType: (j.categories as Record<string, string>)?.commitment,
    }));

  return jobs.map((r) => normalizeJob(r, target.slug));
}

// ── Ashby ──────────────────────────────────────────────────────
// Public API: https://jobs.ashbyhq.com/api/non-user-graphql
async function fetchAshby(target: ScrapeTarget): Promise<NormalizedJob[]> {
  const res = await fetch('https://jobs.ashbyhq.com/api/non-user-graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: 'ApiJobBoardWithTeams',
      variables: { organizationHostedJobsPageName: target.atsId },
      query: `query ApiJobBoardWithTeams($organizationHostedJobsPageName: String!) {
        jobBoard: jobBoardWithTeams(organizationHostedJobsPageName: $organizationHostedJobsPageName) {
          jobPostings {
            id title locationName departmentName employmentType
            externalLink
            descriptionSections { descriptionHtml }
          }
        }
      }`,
    }),
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Ashby fetch failed for ${target.slug}: ${res.status}`);
  const data = await res.json();
  const postings: Array<Record<string, unknown>> = data?.data?.jobBoard?.jobPostings ?? [];

  const jobs: RawScrapedJob[] = postings
    .filter((j) => isBESSRelevant((j.title as string ?? '').toLowerCase()))
    .map((j) => ({
      title: j.title as string,
      location: j.locationName as string | undefined,
      department: j.departmentName as string | undefined,
      url: (j.externalLink as string) ?? `https://jobs.ashbyhq.com/${target.atsId}/${j.id}`,
      description: ((j.descriptionSections as Array<Record<string, string>>)?.[0])?.descriptionHtml,
      employmentType: j.employmentType as string | undefined,
    }));

  return jobs.map((r) => normalizeJob(r, target.slug));
}

// ── HTML fallback ──────────────────────────────────────────────
// Basic HTML scrape — server-side using fetch + regex patterns
// (No Puppeteer/Playwright needed for most static careers pages)
async function fetchHTML(target: ScrapeTarget): Promise<NormalizedJob[]> {
  if (!target.careersUrl) return [];
  const res = await fetch(target.careersUrl, {
    headers: { 'User-Agent': 'BESSjobs.com Job Aggregator (contact: hello@bessjobs.com)' },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`HTML fetch failed for ${target.slug}: ${res.status}`);
  const html = await res.text();

  // Extract JSON-LD JobPosting schema if present (most modern career pages include it)
  const jsonLdMatches = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi) ?? [];
  const jobs: RawScrapedJob[] = [];

  for (const block of jsonLdMatches) {
    try {
      const content = block.replace(/<script[^>]*>/, '').replace(/<\/script>/, '');
      const parsed = JSON.parse(content);
      const postings = Array.isArray(parsed)
        ? parsed.filter((p: Record<string, unknown>) => p['@type'] === 'JobPosting')
        : parsed['@type'] === 'JobPosting' ? [parsed] : [];

      for (const posting of postings) {
        const title = posting.title ?? posting.name;
        if (!title || !isBESSRelevant(title.toLowerCase())) continue;
        jobs.push({
          title,
          location: posting.jobLocation?.address?.addressLocality
            ?? posting.jobLocation?.address?.addressRegion
            ?? posting.jobLocation?.address?.name,
          url: posting.url ?? posting.sameAs ?? target.careersUrl!,
          description: posting.description,
          employmentType: posting.employmentType,
        });
      }
    } catch {
      // Skip malformed JSON-LD blocks
    }
  }

  return jobs.map((r) => normalizeJob(r, target.slug));
}

// ── BESS relevance filter ──────────────────────────────────────
// Filters out HR, marketing, legal roles at large companies like Tesla
// that have thousands of non-BESS jobs
function isBESSRelevant(title: string): boolean {
  const BESS_SIGNALS = [
    'battery', 'bess', 'energy storage', 'storage', 'grid', 'power',
    'electrical', 'commissioning', 'pv', 'solar', 'inverter', 'scada',
    'controls', 'renewable', 'microgrid', 'ems', 'bms', 'pcs',
    'project manager', 'project engineer', 'project developer',
    'operations', 'field technician', 'field engineer', 'asset',
    'interconnection', 'permitting', 'procurement', 'supply chain',
  ];
  const EXCLUDE_SIGNALS = [
    'autopilot', 'fsd', 'vehicle', 'manufacturing line', 'body',
    'paint', 'gigafactory assembly', 'retail', 'service technician',
    'collision', 'insurance', 'customer service rep',
  ];
  const hasSignal = BESS_SIGNALS.some((s) => title.includes(s));
  const excluded = EXCLUDE_SIGNALS.some((s) => title.includes(s));
  return hasSignal && !excluded;
}

// ── Main dispatcher ────────────────────────────────────────────

export async function fetchJobsForTarget(target: ScrapeTarget): Promise<NormalizedJob[]> {
  if (!target.active) return [];
  try {
    switch (target.ats) {
      case 'greenhouse': return await fetchGreenhouse(target);
      case 'lever':      return await fetchLever(target);
      case 'ashby':      return await fetchAshby(target);
      case 'html':       return await fetchHTML(target);
      default:           return [];
    }
  } catch (err) {
    console.error(`[scraper] Failed to fetch ${target.slug}:`, err);
    return [];
  }
}
