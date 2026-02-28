// ============================================================
// BESSjobs.com — Monthly Company Digest Cron
// POST /api/cron/company-digest
// Runs 1st of every month — sends page view + follow stats
// to unclaimed companies to drive profile claims
// Vercel Cron: "0 9 1 * *" (9 AM on 1st of month)
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { CompanyPageDigestEmail } from '@/lib/email/templates/CompanyPageDigestEmail';
import companyContacts from '@/data/companyContacts.json';

const resend = new Resend(process.env.RESEND_API_KEY);
const SCRAPER_SECRET = process.env.SCRAPER_SECRET ?? '';

function getAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

interface CompanyContact {
  slug: string;
  name: string;
  alertEmail: string;
  unsubscribed?: boolean;
}

const contacts = companyContacts as CompanyContact[];

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!SCRAPER_SECRET || authHeader !== `Bearer ${SCRAPER_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getAdminClient();
  const now = new Date();
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const period = lastMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const periodKey = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;
  const periodStart = lastMonth.toISOString();
  const periodEnd = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const results: Record<string, string> = {};
  let sent = 0;

  for (const contact of contacts) {
    if (contact.unsubscribed) continue;

    // Skip already-claimed companies
    const { data: employer } = await supabase
      .from('employers')
      .select('id')
      .eq('company_slug', contact.slug)
      .single();
    if (employer) continue;

    // Skip if already sent this month
    const { data: alreadySent } = await supabase
      .from('company_digest_sends')
      .select('id')
      .eq('company_slug', contact.slug)
      .eq('period', periodKey)
      .single();
    if (alreadySent) { results[contact.slug] = 'already_sent'; continue; }

    // Get view count for last month
    const { count: viewCount } = await supabase
      .from('company_page_views')
      .select('*', { count: 'exact', head: true })
      .eq('company_slug', contact.slug)
      .gte('viewed_at', periodStart)
      .lt('viewed_at', periodEnd);

    // Get follow count for last month
    const { count: followCount } = await supabase
      .from('company_follows')
      .select('*', { count: 'exact', head: true })
      .eq('company_slug', contact.slug)
      .gte('followed_at', periodStart)
      .lt('followed_at', periodEnd);

    // Only send if there was any activity (avoid cold emails with zero stats)
    const views = viewCount ?? 0;
    const follows = followCount ?? 0;
    if (views === 0 && follows === 0) {
      results[contact.slug] = 'no_activity';
      continue;
    }

    const claimUrl = `${process.env.NEXT_PUBLIC_APP_URL}/register?type=employer&claim=${contact.slug}`;

    try {
      await resend.emails.send({
        from: 'Mason at BESSjobs <mason@bessjobs.com>',
        to: contact.alertEmail,
        subject: `${contact.name}'s BESSjobs profile had ${views} views in ${period}`,
        react: CompanyPageDigestEmail({
          companyName: contact.name,
          companySlug: contact.slug,
          period,
          viewCount: views,
          followCount: follows,
          openJobCount: 0,
          claimUrl,
        }),
      });

      // Log the send
      await supabase.from('company_digest_sends').insert({
        company_slug: contact.slug,
        period: periodKey,
        sent_to: contact.alertEmail,
        views_count: views,
        follows_count: follows,
      });

      results[contact.slug] = 'sent';
      sent++;

      // Small delay to avoid Resend rate limits
      await new Promise((r) => setTimeout(r, 200));

    } catch (err) {
      results[contact.slug] = `error: ${err instanceof Error ? err.message : String(err)}`;
    }
  }

  return NextResponse.json({ ok: true, sent, results });
}
