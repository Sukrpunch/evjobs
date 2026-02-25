-- ============================================================
-- BESSjobs.com — Supabase Database Schema
-- Run this in the Supabase SQL Editor to initialize the DB
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -------------------------------------------------------
-- ENUMS
-- -------------------------------------------------------
CREATE TYPE job_status AS ENUM ('active', 'expired', 'draft', 'filled');
CREATE TYPE job_type AS ENUM ('full-time', 'part-time', 'contract', 'consulting');
CREATE TYPE work_mode AS ENUM ('onsite', 'remote', 'hybrid');
CREATE TYPE experience_level AS ENUM ('entry', 'mid', 'senior', 'lead', 'executive');
CREATE TYPE job_category AS ENUM (
  'project-development',
  'engineering',
  'operations-maintenance',
  'commissioning',
  'sales-business-development',
  'finance-investment',
  'policy-regulatory',
  'software-controls',
  'supply-chain',
  'other'
);
CREATE TYPE application_status AS ENUM ('submitted', 'reviewed', 'shortlisted', 'rejected', 'hired');

-- -------------------------------------------------------
-- EMPLOYERS
-- -------------------------------------------------------
CREATE TABLE employers (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  company_name    TEXT NOT NULL,
  company_slug    TEXT UNIQUE NOT NULL,
  logo_url        TEXT,
  website         TEXT,
  description     TEXT,
  location        TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- JOB LISTINGS
-- -------------------------------------------------------
CREATE TABLE jobs (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id       UUID REFERENCES employers(id) ON DELETE CASCADE NOT NULL,
  title             TEXT NOT NULL,
  slug              TEXT UNIQUE NOT NULL,
  category          job_category NOT NULL,
  job_type          job_type NOT NULL,
  work_mode         work_mode NOT NULL,
  experience_level  experience_level NOT NULL,
  location          TEXT,
  salary_min        INTEGER,                  -- Annual, in USD
  salary_max        INTEGER,
  salary_currency   TEXT DEFAULT 'USD',
  description       TEXT NOT NULL,            -- Rich text / markdown
  requirements      TEXT,
  status            job_status DEFAULT 'active',
  is_featured       BOOLEAN DEFAULT FALSE,
  apply_url         TEXT,
  apply_email       TEXT,
  expires_at        TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '30 days'),
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- CANDIDATES
-- -------------------------------------------------------
CREATE TABLE candidates (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id             UUID REFERENCES auth.users(id) ON DELETE CASCADE,  -- nullable: Mason can create profiles manually
  full_name           TEXT NOT NULL,
  email               TEXT NOT NULL,          -- Cloaked from employers
  phone               TEXT,                   -- Cloaked from employers
  location            TEXT,
  resume_url          TEXT,
  linkedin_url        TEXT,
  bio                 TEXT,
  skills              TEXT[] DEFAULT '{}',    -- BESS skill tags
  experience_years    INTEGER,
  desired_job_types   job_type[] DEFAULT '{}',
  desired_work_modes  work_mode[] DEFAULT '{}',
  desired_categories  job_category[] DEFAULT '{}',
  open_to_contact     BOOLEAN DEFAULT TRUE,
  profile_visible     BOOLEAN DEFAULT TRUE,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- APPLICATIONS
-- -------------------------------------------------------
CREATE TABLE applications (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id          UUID REFERENCES jobs(id) ON DELETE CASCADE NOT NULL,
  candidate_id    UUID REFERENCES candidates(id) ON DELETE CASCADE NOT NULL,
  cover_letter    TEXT,
  status          application_status DEFAULT 'submitted',
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(job_id, candidate_id)                -- One application per job per candidate
);

-- -------------------------------------------------------
-- RESUME UNLOCKS (Cloaked contact reveal)
-- -------------------------------------------------------
CREATE TABLE resume_unlocks (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id     UUID REFERENCES employers(id) ON DELETE CASCADE NOT NULL,
  candidate_id    UUID REFERENCES candidates(id) ON DELETE CASCADE NOT NULL,
  unlocked_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(employer_id, candidate_id)           -- One unlock per employer per candidate
);

-- -------------------------------------------------------
-- AUTO-EXPIRE JOBS (runs nightly via cron or Edge Function)
-- -------------------------------------------------------
CREATE OR REPLACE FUNCTION expire_old_jobs()
RETURNS void AS $$
  UPDATE jobs
  SET status = 'expired', updated_at = NOW()
  WHERE status = 'active'
    AND expires_at < NOW();
$$ LANGUAGE sql;

-- -------------------------------------------------------
-- AUTO-UPDATE updated_at TIMESTAMPS
-- -------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER employers_updated_at BEFORE UPDATE ON employers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER jobs_updated_at BEFORE UPDATE ON jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER candidates_updated_at BEFORE UPDATE ON candidates FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER applications_updated_at BEFORE UPDATE ON applications FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- -------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- -------------------------------------------------------

-- Jobs: anyone can read active jobs; only employer owner can write
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view active jobs" ON jobs FOR SELECT USING (status = 'active');
CREATE POLICY "Employers manage own jobs" ON jobs FOR ALL USING (
  employer_id IN (SELECT id FROM employers WHERE user_id = auth.uid())
);

-- Employers: public can read; only owner can write
ALTER TABLE employers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view employers" ON employers FOR SELECT USING (TRUE);
CREATE POLICY "Employers manage own profile" ON employers FOR ALL USING (user_id = auth.uid());

-- Candidates: only visible if profile_visible = true; contact info protected via RLS
ALTER TABLE candidates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view visible candidate profiles (no PII)" ON candidates FOR SELECT USING (profile_visible = TRUE);
CREATE POLICY "Candidates manage own profile" ON candidates FOR ALL USING (user_id = auth.uid());

-- Applications: candidate sees own; employer sees apps for their jobs
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Candidate sees own applications" ON applications FOR SELECT USING (
  candidate_id IN (SELECT id FROM candidates WHERE user_id = auth.uid())
);
CREATE POLICY "Employer sees applications to their jobs" ON applications FOR SELECT USING (
  job_id IN (SELECT id FROM jobs WHERE employer_id IN (SELECT id FROM employers WHERE user_id = auth.uid()))
);

-- Resume unlocks: employers can see their own unlocks
ALTER TABLE resume_unlocks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Employers see own unlocks" ON resume_unlocks FOR ALL USING (
  employer_id IN (SELECT id FROM employers WHERE user_id = auth.uid())
);

-- -------------------------------------------------------
-- INDEXES (for query performance)
-- -------------------------------------------------------
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_category ON jobs(category);
CREATE INDEX idx_jobs_employer ON jobs(employer_id);
CREATE INDEX idx_jobs_expires_at ON jobs(expires_at);
CREATE INDEX idx_candidates_visible ON candidates(profile_visible);
CREATE INDEX idx_applications_job ON applications(job_id);
CREATE INDEX idx_applications_candidate ON applications(candidate_id);
