CREATE TABLE IF NOT EXISTS public_resume_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  location TEXT,
  linkedin_url TEXT,
  notes TEXT,
  resume_url TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'contacted', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_public_submissions_email ON public_resume_submissions(email);
CREATE INDEX IF NOT EXISTS idx_public_submissions_status ON public_resume_submissions(status);

ALTER TABLE public_resume_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_manage_submissions" ON public_resume_submissions FOR ALL TO service_role USING (true) WITH CHECK (true);
