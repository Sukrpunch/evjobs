// POST /api/company/track-view
// Lightweight page view tracker — called client-side on company profile load

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

function getAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export async function POST(req: NextRequest) {
  try {
    const { slug, sessionId } = await req.json();
    if (!slug) return NextResponse.json({ ok: false }, { status: 400 });

    const supabase = getAdminClient();

    // Rate limit: one view per session per company per hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { data: existing } = await supabase
      .from('company_page_views')
      .select('id')
      .eq('company_slug', slug)
      .eq('session_id', sessionId ?? 'anon')
      .gte('viewed_at', oneHourAgo)
      .single();

    if (existing) return NextResponse.json({ ok: true, tracked: false });

    await supabase.from('company_page_views').insert({
      company_slug: slug,
      session_id: sessionId ?? 'anon',
    });

    return NextResponse.json({ ok: true, tracked: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
