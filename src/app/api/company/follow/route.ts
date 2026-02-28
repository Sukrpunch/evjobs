// POST /api/company/follow
// Saves a candidate's follow + fires alert email to unclaimed company

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { CandidateFollowAlertEmail } from '@/lib/email/templates/CandidateFollowAlertEmail';
import { SCRAPE_TARGETS } from '@/data/scrapeTargets';
import companiesData from '@/data/companies.json';
import type { CompanyContact } from '@/data/companyContacts';
import companyContacts from '@/data/companyContacts.json';

const resend = new Resend(process.env.RESEND_API_KEY);

function getAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

const companies = companiesData as Array<{ slug: string; name: string }>;
const contacts = companyContacts as CompanyContact[];

export async function POST(req: NextRequest) {
  try {
    const { slug, email, name } = await req.json();
    if (!slug || !email) {
      return NextResponse.json({ error: 'Missing slug or email' }, { status: 400 });
    }

    const supabase = getAdminClient();

    // Upsert follow (unique constraint: slug + email)
    const { error: followError } = await supabase
      .from('company_follows')
      .upsert({ company_slug: slug, email, name }, { onConflict: 'company_slug,email' });

    if (followError) {
      return NextResponse.json({ error: followError.message }, { status: 500 });
    }

    // Get total follower count
    const { count } = await supabase
      .from('company_follows')
      .select('*', { count: 'exact', head: true })
      .eq('company_slug', slug);

    // Check if company is unclaimed
    const { data: employer } = await supabase
      .from('employers')
      .select('id')
      .eq('company_slug', slug)
      .single();

    const isClaimed = !!employer;

    // If unclaimed, fire alert email to company contact
    if (!isClaimed) {
      const profile = companies.find((c) => c.slug === slug);
      const contact = contacts.find((c) => c.slug === slug);

      if (profile && contact?.alertEmail) {
        const claimUrl = `${process.env.NEXT_PUBLIC_APP_URL}/register?type=employer&claim=${slug}`;

        await resend.emails.send({
          from: 'Mason at BESSjobs <mason@bessjobs.com>',
          to: contact.alertEmail,
          subject: `A BESS professional wants to work at ${profile.name}`,
          react: CandidateFollowAlertEmail({
            companyName: profile.name,
            companySlug: slug,
            followerCount: count ?? 1,
            newFollowerName: name,
            claimUrl,
          }),
        });

        // Mark alert sent
        await supabase
          .from('company_follows')
          .update({ alert_sent: true })
          .eq('company_slug', slug)
          .eq('email', email);
      }
    }

    return NextResponse.json({ ok: true, followerCount: count ?? 1 });
  } catch (err) {
    console.error('[follow]', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
