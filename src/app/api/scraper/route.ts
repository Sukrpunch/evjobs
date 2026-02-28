// ============================================================
// BESSjobs.com — Scraper API Route
// POST /api/scraper
// Protected by SCRAPER_SECRET header
// Called by cron job (Vercel Cron or external scheduler)
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { SCRAPE_TARGETS } from '@/data/scrapeTargets';
import { fetchJobsForTarget } from '@/lib/scraper/fetchJobs';

const SCRAPER_SECRET = process.env.SCRAPER_SECRET ?? '';

// Use service role for upserts (bypasses RLS)
function getAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export async function POST(req: NextRequest) {
  // Auth check
  const authHeader = req.headers.get('authorization');
  if (!SCRAPER_SECRET || authHeader !== `Bearer ${SCRAPER_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getAdminClient();
  const results: Record<string, { found: number; upserted: number; error?: string }> = {};
  let totalUpserted = 0;

  for (const target of SCRAPE_TARGETS) {
    if (!target.active) continue;

    try {
      const jobs = await fetchJobsForTarget(target);
      let upserted = 0;

      for (const job of jobs) {
        // Look up or create a scraped employer record
        const { data: employer } = await supabase
          .from('employers')
          .select('id')
          .eq('company_slug', target.slug)
          .single();

        if (!employer) {
          // Skip — employer not in DB yet; company profile page exists via static data
          continue;
        }

        // Upsert by source_url (prevents duplicates across runs)
        const { error } = await supabase
          .from('jobs')
          .upsert(
            {
              employer_id: employer.id,
              title: job.title,
              slug: job.slug,
              category: job.category,
              job_type: job.job_type,
              work_mode: job.work_mode,
              experience_level: job.experience_level,
              location: job.location,
              description: job.description,
              apply_url: job.apply_url,
              status: 'active',
              is_featured: false,
              is_scraped: true,
              source_url: job.source_url,
              scraped_at: job.scraped_at,
              // Scraped jobs expire after 30 days — refreshed on next scrape
              expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            },
            {
              onConflict: 'source_url',
              ignoreDuplicates: false,
            }
          );

        if (!error) upserted++;
        else console.error(`[scraper] upsert error for ${job.title}:`, error.message);
      }

      results[target.slug] = { found: jobs.length, upserted };
      totalUpserted += upserted;

    } catch (err) {
      results[target.slug] = {
        found: 0,
        upserted: 0,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  // Log the scrape run
  await supabase.from('scrape_runs').insert({
    ran_at: new Date().toISOString(),
    total_upserted: totalUpserted,
    results: JSON.stringify(results),
  });

  return NextResponse.json({
    ok: true,
    totalUpserted,
    companies: Object.keys(results).length,
    results,
  });
}

// Allow GET for manual test pings (returns target list only, no scrape)
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!SCRAPER_SECRET || authHeader !== `Bearer ${SCRAPER_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({
    targets: SCRAPE_TARGETS.filter((t) => t.active).map((t) => ({
      slug: t.slug,
      name: t.name,
      ats: t.ats,
    })),
  });
}
