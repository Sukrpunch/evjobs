// ============================================================
// BESSjobs.com — Careers Page Scrape Targets
// ============================================================
// Each entry defines a company's careers page and how to parse it.
// ATS platforms (Greenhouse, Lever, Workday) have structured APIs —
// we use those where available instead of raw HTML scraping.

export type ATSPlatform =
  | 'greenhouse'
  | 'lever'
  | 'workday'
  | 'ashby'
  | 'rippling'
  | 'html'; // fallback: raw HTML scraping

export interface ScrapeTarget {
  slug: string;               // matches companies.json slug
  name: string;
  ats: ATSPlatform;
  // For ATS platforms: their board token / company ID
  atsId?: string;
  // For raw HTML scraping
  careersUrl?: string;
  // CSS selector for job listing elements (html mode only)
  listingSelector?: string;
  titleSelector?: string;
  locationSelector?: string;
  linkSelector?: string;
  active: boolean;
}

export const SCRAPE_TARGETS: ScrapeTarget[] = [
  // ── Greenhouse ATS ──────────────────────────────────────────
  {
    slug: 'fluence-energy',
    name: 'Fluence Energy',
    ats: 'greenhouse',
    atsId: 'fluenceenergy',
    active: true,
  },
  {
    slug: 'stem-inc',
    name: 'Stem Inc',
    ats: 'greenhouse',
    atsId: 'stem',
    active: true,
  },
  {
    slug: 'form-energy',
    name: 'Form Energy',
    ats: 'greenhouse',
    atsId: 'formenergy',
    active: true,
  },
  {
    slug: 'arevon-energy',
    name: 'Arevon Energy',
    ats: 'greenhouse',
    atsId: 'arevon',
    active: true,
  },
  {
    slug: 'plus-power',
    name: 'Plus Power',
    ats: 'greenhouse',
    atsId: 'pluspower',
    active: true,
  },
  {
    slug: 'primergy-solar',
    name: 'Primergy Solar',
    ats: 'greenhouse',
    atsId: 'primergysolar',
    active: true,
  },
  {
    slug: 'eos-energy-enterprises',
    name: 'Eos Energy Enterprises',
    ats: 'greenhouse',
    atsId: 'eosenergy',
    active: true,
  },
  {
    slug: 'key-capture-energy',
    name: 'Key Capture Energy',
    ats: 'greenhouse',
    atsId: 'keycaptureenergy',
    active: true,
  },
  {
    slug: 'eolian',
    name: 'Eolian',
    ats: 'greenhouse',
    atsId: 'eolian',
    active: true,
  },

  // ── Lever ATS ───────────────────────────────────────────────
  {
    slug: 'powin-energy',
    name: 'Powin Energy',
    ats: 'lever',
    atsId: 'powin',
    active: true,
  },
  {
    slug: 'aypa-power',
    name: 'Aypa Power',
    ats: 'lever',
    atsId: 'aypapower',
    active: true,
  },
  {
    slug: 'jupiter-power',
    name: 'Jupiter Power',
    ats: 'lever',
    atsId: 'jupiterpower',
    active: true,
  },
  {
    slug: 'broad-reach-power',
    name: 'Broad Reach Power',
    ats: 'lever',
    atsId: 'broadreachpower',
    active: true,
  },
  {
    slug: 'nine-dot-energy',
    name: 'NineDot Energy',
    ats: 'lever',
    atsId: 'ninedotenergy',
    active: true,
  },
  {
    slug: 'convergent-energy',
    name: 'Convergent Energy + Power',
    ats: 'lever',
    atsId: 'convergent',
    active: true,
  },

  // ── Workday ATS ─────────────────────────────────────────────
  {
    slug: 'tesla-energy',
    name: 'Tesla Energy',
    ats: 'workday',
    atsId: 'tesla',
    careersUrl: 'https://www.tesla.com/careers/search/?site=US&type=3',
    active: true,
  },
  {
    slug: 'nextера-energy-resources',
    name: 'NextEra Energy Resources',
    ats: 'workday',
    atsId: 'nextera',
    active: true,
  },
  {
    slug: 'aes-clean-energy',
    name: 'AES Clean Energy',
    ats: 'workday',
    atsId: 'aes',
    active: true,
  },
  {
    slug: 'invenergy',
    name: 'Invenergy',
    ats: 'workday',
    atsId: 'invenergy',
    active: true,
  },
  {
    slug: 'burns-mcdonnell',
    name: 'Burns & McDonnell',
    ats: 'workday',
    atsId: 'burnsmcdonnell',
    active: true,
  },

  // ── Ashby ATS ───────────────────────────────────────────────
  {
    slug: 'flexgen-power-systems',
    name: 'FlexGen Power Systems',
    ats: 'ashby',
    atsId: 'flexgen',
    active: true,
  },
  {
    slug: 'ambri',
    name: 'Ambri',
    ats: 'ashby',
    atsId: 'ambri',
    active: true,
  },

  // ── Direct HTML scrape (fallback) ───────────────────────────
  {
    slug: 'esvolta',
    name: 'esVolta',
    ats: 'html',
    careersUrl: 'https://esvolta.com/careers',
    listingSelector: '.job-listing, .career-item, [class*="job"]',
    titleSelector: 'h2, h3, .job-title',
    locationSelector: '.location, [class*="location"]',
    linkSelector: 'a',
    active: true,
  },
  {
    slug: 'hecate-energy',
    name: 'Hecate Energy',
    ats: 'html',
    careersUrl: 'https://hecateenergy.com/careers',
    listingSelector: '.job-listing, .position, [class*="job"]',
    titleSelector: 'h2, h3, .title',
    locationSelector: '.location',
    linkSelector: 'a',
    active: true,
  },
];
