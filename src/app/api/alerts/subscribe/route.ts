import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, categories, job_types, work_modes, keywords } = body;

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Use service role for this — alerts are not user-scoped
    const supabase = await createClient();

    const { error } = await supabase
      .from('job_alerts')
      .upsert(
        {
          email: email.toLowerCase().trim(),
          name: name || null,
          categories: categories || [],
          job_types: job_types || [],
          work_modes: work_modes || [],
          keywords: keywords || null,
          is_active: true,
        },
        { onConflict: 'email' }
      );

    if (error) {
      console.error('Alert subscribe error:', error);
      return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Alert subscribe exception:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
