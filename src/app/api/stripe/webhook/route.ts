import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Stripe not configured' }, { status: 503 });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const body = await req.text();
  const sig = req.headers.get('stripe-signature') ?? '';

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const supabase = await createClient();

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const { userId, employerId, plan } = session.metadata ?? {};

      if (!userId || !employerId || !plan) break;

      // Map plan → DB values
      const planMap: Record<string, { plan: string; jobCredits: number | null }> = {
        single:     { plan: 'single',    jobCredits: 1 },
        bundle:     { plan: 'bundle',    jobCredits: 5 },
        unlimited:  { plan: 'unlimited', jobCredits: null },
        resume_db:  { plan: 'resume_db', jobCredits: null },
      };

      const planData = planMap[plan];
      if (!planData) break;

      await supabase
        .from('employers')
        .update({
          plan: planData.plan,
          job_credits: planData.jobCredits,
          stripe_customer_id: session.customer as string,
        })
        .eq('id', employerId);

      console.log(`✅ Payment complete: ${plan} for employer ${employerId}`);
      break;
    }

    case 'customer.subscription.deleted': {
      // Subscription cancelled — downgrade to free
      const subscription = event.data.object as Stripe.Subscription;
      const customerId = subscription.customer as string;

      await supabase
        .from('employers')
        .update({ plan: 'free', job_credits: 0 })
        .eq('stripe_customer_id', customerId);

      console.log(`Subscription cancelled for customer ${customerId}`);
      break;
    }

    case 'invoice.payment_failed': {
      // Payment failed — optionally notify or downgrade
      const invoice = event.data.object as Stripe.Invoice;
      console.warn(`Payment failed for customer ${invoice.customer}`);
      break;
    }

    default:
      // Unhandled event type — ignore
      break;
  }

  return NextResponse.json({ received: true });
}
