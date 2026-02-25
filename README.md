# BESSjobs.com

**The job board for the Battery Energy Storage Systems (BESS) industry.**

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS |
| Database | Supabase (Postgres) |
| Auth | Supabase Auth |
| Payments | Stripe |
| Email | Resend |
| Hosting | Vercel |

---

## Getting Started

### 1. Clone & Install
```bash
git clone <repo>
cd bessjobs
npm install
```

### 2. Environment Variables
```bash
cp .env.example .env.local
# Fill in your Supabase, Stripe, and Resend keys
```

### 3. Database Setup
- Create a Supabase project at supabase.com
- Run `supabase/schema.sql` in the Supabase SQL Editor

### 4. Run Dev Server
```bash
npm run dev
# Open http://localhost:3000
```

---

## Project Structure

```
src/
  app/              # Next.js App Router pages
    (public)/       # Public-facing pages (jobs, employers, pricing)
    (auth)/         # Login / Register
    (dashboard)/    # Employer & Candidate dashboards
  components/       # Reusable UI components
  lib/              # Supabase, Stripe, utility functions
  types/            # TypeScript type definitions
supabase/
  schema.sql        # Full database schema
```

---

## Build Phases

### Phase 1 — MVP
- Job listings (post, search, view, apply)
- Employer dashboard
- Candidate profiles + resume upload
- Auto-expiry at 30 days
- Stripe payments
- Email notifications

### Phase 2 — Monetize
- Cloaked resume database
- Featured listings
- Employer subscriptions
- Newsletter

### Phase 3 — Scale
- Programmatic SEO pages (by role, by market/ISO)
- Blog / news
- Partnerships

---

## Launch Strategy

- **Free launch period:** Unlimited job postings free for employers
- **Candidate acquisition:** Concierge resume upload (Mason builds profiles from submitted resumes)
- **Pricing:** Goes live post-launch (date TBD)
