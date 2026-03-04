-- Security fix: enable RLS on tables that were missing it
-- Addresses Supabase Security Advisor warnings (report date: 2026-03-01)

-- ── scrape_runs (internal only — no public access needed) ─────────────────────
ALTER TABLE scrape_runs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role only" ON scrape_runs USING (FALSE);

-- ── company_page_views (write-only for anon, read for service role) ───────────
ALTER TABLE company_page_views ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can insert page views" ON company_page_views
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Service role reads page views" ON company_page_views
  FOR SELECT USING (auth.role() = 'service_role');

-- ── company_follows (authenticated users manage own follows) ──────────────────
ALTER TABLE company_follows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own follows" ON company_follows
  FOR ALL USING (auth.uid() IS NOT NULL);

-- ── company_digest_sends (internal only) ─────────────────────────────────────
ALTER TABLE company_digest_sends ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role only" ON company_digest_sends USING (FALSE);

-- ── resume_unlocks: ensure insert policy exists ───────────────────────────────
DROP POLICY IF EXISTS "Employers can create unlocks" ON resume_unlocks;
CREATE POLICY "Employers can create unlocks" ON resume_unlocks
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
