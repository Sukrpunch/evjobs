# EVjobs.ai Setup Guide

## Environment Variables

Fill these in at Vercel and in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
NEXT_PUBLIC_APP_URL=https://evjobs.ai
RESEND_API_KEY=your_resend_key
ANTHROPIC_API_KEY=your_anthropic_key
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_SINGLE_POST=price_...
STRIPE_PRICE_BUNDLE=price_...
STRIPE_PRICE_UNLIMITED=price_...
STRIPE_PRICE_RESUME_DB=price_...
ADMIN_EMAILS=chris@evjobs.ai
FREE_LAUNCH_MODE=true
NEXT_PUBLIC_FREE_LAUNCH_END_DATE=2026-07-04
SCRAPER_SECRET=random_secret
BEEHIIV_API_KEY=optional
BEEHIIV_PUBLICATION_ID=optional
```

## Setup Steps

1. Create Supabase project → copy URL + keys
2. Run `supabase/schema.sql` in Supabase SQL editor
3. Add env vars to Vercel project
4. Add `evjobs.ai` as custom domain in Vercel
5. Create Stripe products → update price IDs
6. Verify `evjobs.ai` domain in Resend
7. Add Stripe webhook: `https://evjobs.ai/api/stripe/webhook`
