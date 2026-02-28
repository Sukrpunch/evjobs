-- ============================================================
-- BESSjobs.com — Company Engagement Tracking Schema
-- Run after schema.sql and schema_scraper.sql
-- ============================================================

-- Company page view tracking
CREATE TABLE IF NOT EXISTS company_page_views (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_slug  TEXT NOT NULL,
  session_id    TEXT,                    -- anonymous session fingerprint
  viewed_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cpv_slug    ON company_page_views (company_slug);
CREATE INDEX IF NOT EXISTS idx_cpv_viewed  ON company_page_views (viewed_at);

-- Company follows ("Notify me of jobs here")
CREATE TABLE IF NOT EXISTS company_follows (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_slug    TEXT NOT NULL,
  email           TEXT NOT NULL,
  name            TEXT,
  alert_sent      BOOLEAN DEFAULT FALSE,   -- have we notified the company yet?
  followed_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (company_slug, email)
);

CREATE INDEX IF NOT EXISTS idx_cf_slug  ON company_follows (company_slug);
CREATE INDEX IF NOT EXISTS idx_cf_email ON company_follows (email);

-- Monthly digest log (prevents double-sending)
CREATE TABLE IF NOT EXISTS company_digest_sends (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_slug  TEXT NOT NULL,
  period        TEXT NOT NULL,            -- e.g. "2026-02"
  sent_to       TEXT NOT NULL,
  views_count   INTEGER DEFAULT 0,
  follows_count INTEGER DEFAULT 0,
  sent_at       TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (company_slug, period)
);

-- Convenience view: monthly stats per company
CREATE OR REPLACE VIEW company_monthly_stats AS
  SELECT
    cpv.company_slug,
    TO_CHAR(DATE_TRUNC('month', cpv.viewed_at), 'YYYY-MM') AS period,
    COUNT(DISTINCT cpv.id)                                  AS view_count,
    COUNT(DISTINCT cf.id)                                   AS follow_count
  FROM company_page_views cpv
  LEFT JOIN company_follows cf
    ON cf.company_slug = cpv.company_slug
    AND DATE_TRUNC('month', cf.followed_at) = DATE_TRUNC('month', cpv.viewed_at)
  GROUP BY cpv.company_slug, DATE_TRUNC('month', cpv.viewed_at);
