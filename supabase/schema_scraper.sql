-- ============================================================
-- BESSjobs.com — Scraper Schema
-- Run after schema.sql
-- ============================================================

-- Add scraper columns to jobs table
ALTER TABLE jobs
  ADD COLUMN IF NOT EXISTS is_scraped    BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS source_url    TEXT UNIQUE,
  ADD COLUMN IF NOT EXISTS scraped_at    TIMESTAMPTZ;

-- Index for fast dedup lookups
CREATE INDEX IF NOT EXISTS idx_jobs_source_url ON jobs (source_url) WHERE source_url IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_jobs_is_scraped ON jobs (is_scraped);

-- Scrape run audit log
CREATE TABLE IF NOT EXISTS scrape_runs (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ran_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  total_upserted  INTEGER DEFAULT 0,
  results         JSONB,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Scraped job attribution view (useful for admin panel)
CREATE OR REPLACE VIEW scraped_jobs_summary AS
  SELECT
    e.company_slug,
    e.company_name,
    COUNT(j.id) AS active_scraped_jobs,
    MAX(j.scraped_at) AS last_scraped_at
  FROM jobs j
  JOIN employers e ON e.id = j.employer_id
  WHERE j.is_scraped = TRUE
    AND j.status = 'active'
  GROUP BY e.company_slug, e.company_name
  ORDER BY active_scraped_jobs DESC;

-- Auto-expire scraped jobs that weren't refreshed in last 35 days
-- (Run via pg_cron or Supabase scheduled function)
-- SELECT expire_stale_scraped_jobs();
CREATE OR REPLACE FUNCTION expire_stale_scraped_jobs()
RETURNS INTEGER AS $$
DECLARE expired_count INTEGER;
BEGIN
  UPDATE jobs
  SET status = 'expired'
  WHERE is_scraped = TRUE
    AND status = 'active'
    AND scraped_at < NOW() - INTERVAL '35 days';
  GET DIAGNOSTICS expired_count = ROW_COUNT;
  RETURN expired_count;
END;
$$ LANGUAGE plpgsql;
