// ============================================================
// evjobs.ai — Core Type Definitions
// ============================================================

export type JobStatus = 'active' | 'expired' | 'draft' | 'filled';
export type JobType = 'full-time' | 'part-time' | 'contract' | 'consulting';
export type WorkMode = 'onsite' | 'remote' | 'hybrid';
export type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'lead' | 'executive';

export type JobCategory =
  | 'battery_engineering'
  | 'power_electronics'
  | 'charging_infrastructure'
  | 'ev_software_controls'
  | 'manufacturing_production'
  | 'autonomous_systems'
  | 'vehicle_integration'
  | 'grid_energy_storage'
  | 'sales_business_development'
  | 'program_project_management'
  | 'supply_chain_procurement'
  | 'policy_regulatory';

// -------------------------------------------------------
// Employer
// -------------------------------------------------------
export interface Employer {
  id: string;
  user_id: string;
  company_name: string;
  company_slug: string;
  logo_url?: string;
  website?: string;
  description?: string;
  location?: string;
  created_at: string;
  updated_at: string;
}

// -------------------------------------------------------
// Job Listing
// -------------------------------------------------------
export interface Job {
  id: string;
  employer_id: string;
  employer?: Employer;
  title: string;
  slug: string;
  category: JobCategory;
  job_type: JobType;
  work_mode: WorkMode;
  experience_level: ExperienceLevel;
  location?: string;
  salary_min?: number;
  salary_max?: number;
  salary_currency?: string;
  description: string;          // Rich text / markdown
  requirements?: string;
  status: JobStatus;
  is_featured: boolean;
  apply_url?: string;           // External apply link (optional)
  apply_email?: string;         // Direct apply email (optional)
  expires_at: string;           // Auto-expire after 30 days
  created_at: string;
  updated_at: string;
}

// -------------------------------------------------------
// Candidate
// -------------------------------------------------------
export interface Candidate {
  id: string;
  user_id: string;
  full_name: string;
  email: string;                // Cloaked from employers until unlocked
  phone?: string;               // Cloaked
  location?: string;
  resume_url?: string;
  linkedin_url?: string;
  bio?: string;
  skills: string[];             // EV-specific skill tags
  experience_years?: number;
  desired_job_types: JobType[];
  desired_work_modes: WorkMode[];
  desired_categories: JobCategory[];
  open_to_contact: boolean;     // Candidate opts in to be contactable
  profile_visible: boolean;     // Can employers see this profile?
  created_at: string;
  updated_at: string;
}

// -------------------------------------------------------
// Application
// -------------------------------------------------------
export interface Application {
  id: string;
  job_id: string;
  job?: Job;
  candidate_id: string;
  candidate?: Candidate;
  cover_letter?: string;
  status: 'submitted' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired';
  created_at: string;
  updated_at: string;
}

// -------------------------------------------------------
// Resume Unlock (Cloaked Contact Reveal)
// -------------------------------------------------------
export interface ResumeUnlock {
  id: string;
  employer_id: string;
  candidate_id: string;
  unlocked_at: string;
}

// -------------------------------------------------------
// Pricing / Plans
// -------------------------------------------------------
export interface Plan {
  id: string;
  name: string;
  slug: string;
  description: string;
  price_cents: number;          // 0 during free launch period
  stripe_price_id?: string;
  features: string[];
  is_active: boolean;
}
