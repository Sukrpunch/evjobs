import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@/lib/supabase/server';

const PLANS: Record<string, { priceId: string; name: string; posts: number | null }> = {
  single: {
    priceId: process.env.STRIPE_PRICE_SINGLE_POST ?? '',
    name: 'Single Job Post',
    posts: 1,
  },
  bundle: {
    priceId: process.env.STRIPE_PRICE_BUNDLE ?? '',
    name: '5-Job Bundle',
    posts: 5,
  },
  unlimited: {
    priceId: process.env.STRIPE_PRICE_UNLIMITED ?? '',
    name: 'Unlimited Monthly',
    posts: null,
  },
  resume_db: {
    priceId: process.env.STRIPE_PRICE_RESUME_DB ?? '',
    name: 'Resume Database',
    posts: null,
  },
};

export async function POST(req: NextRequest) {
  // Guard: no Stripe key configured
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: 'Stripe is not configured yet. Please check back soon.' },
      { status: 503 }
    );
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const supabase = await createClient();

  // Require auth
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { plan } = body as { plan: string };

  const planConfig = PLANS[plan];
  if (!planConfig || !planConfig.priceId) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
  }

  // Get employer record for metadata
  const { data: employer } = await supabase
    .from('employers')
    .select('id, company_name')
    .eq('user_id', user.id)
    .single();

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://bessjobs.com';

  const session = await stripe.checkout.sessions.create({
    mode: planConfig.priceId.startsWith('price_') ? 'subscription' : 'payment',
    line_items: [{ price: planConfig.priceId, quantity: 1 }],
    success_url: `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&plan=${plan}`,
    cancel_url: `${appUrl}/payment/cancel?plan=${plan}`,
    customer_email: user.email,
    metadata: {
      userId: user.id,
      employerId: employer?.id ?? '',
      plan,
      planName: planConfig.name,
    },
    allow_promotion_codes: true,
  });

  return NextResponse.json({ url: session.url });
}
