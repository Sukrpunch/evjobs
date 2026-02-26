-- -------------------------------------------------------
-- NEWSLETTER SUBSCRIBERS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email       TEXT UNIQUE NOT NULL,
  active      BOOLEAN DEFAULT TRUE,
  source      TEXT,           -- 'homepage', 'jobs', 'newsletter_page', etc.
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Only service role can read subscriber list (admin use only)
CREATE POLICY "Service role only" ON newsletter_subscribers
  FOR ALL USING (false);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_active ON newsletter_subscribers(active);
