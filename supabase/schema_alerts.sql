-- ============================================================
-- BESSjobs.com — Job Alerts Schema (addendum to schema.sql)
-- Run this after the main schema.sql
-- ============================================================

-- -------------------------------------------------------
-- JOB ALERT SUBSCRIPTIONS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS job_alerts (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email             TEXT NOT NULL,
  name              TEXT,
  unsubscribe_token UUID DEFAULT uuid_generate_v4() NOT NULL UNIQUE,
  -- Preferences (all nullable = match anything)
  categories        job_category[] DEFAULT '{}',
  job_types         job_type[] DEFAULT '{}',
  work_modes        work_mode[] DEFAULT '{}',
  keywords          TEXT,             -- free-text keyword filter
  is_active         BOOLEAN DEFAULT TRUE,
  last_sent_at      TIMESTAMPTZ,      -- track last alert batch sent
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(email)
);

-- RLS
ALTER TABLE job_alerts ENABLE ROW LEVEL SECURITY;
-- Only service role (server-side) can access — no public read
CREATE POLICY "Service role only" ON job_alerts USING (FALSE);

-- Index for fast batch queries
CREATE INDEX idx_job_alerts_active ON job_alerts(is_active) WHERE is_active = TRUE;
CREATE INDEX idx_job_alerts_email ON job_alerts(email);
