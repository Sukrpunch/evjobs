'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

function slugify(text: string, id: string) {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60) +
    '-' +
    id.slice(0, 8)
  );
}

// ── Post a new job ─────────────────────────────────────────────────
export async function postJob(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not authenticated' };

  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (!employer) return { error: 'Employer profile not found' };

  const title = formData.get('title') as string;
  const category = formData.get('category') as string;
  const job_type = formData.get('job_type') as string;
  const work_mode = formData.get('work_mode') as string;
  const experience_level = formData.get('experience_level') as string;
  const location = formData.get('location') as string;
  const salary_min = formData.get('salary_min') ? Number(formData.get('salary_min')) : null;
  const salary_max = formData.get('salary_max') ? Number(formData.get('salary_max')) : null;
  const description = formData.get('description') as string;
  const requirements = formData.get('requirements') as string;
  const apply_url = formData.get('apply_url') as string;
  const apply_email = formData.get('apply_email') as string;

  // Generate a temp ID for slug
  const tempId = crypto.randomUUID();
  const slug = slugify(title, tempId);

  const { data: job, error } = await supabase
    .from('jobs')
    .insert({
      employer_id: employer.id,
      title,
      slug,
      category,
      job_type,
      work_mode,
      experience_level,
      location: location || null,
      salary_min,
      salary_max,
      description,
      requirements: requirements || null,
      apply_url: apply_url || null,
      apply_email: apply_email || null,
      status: 'active',
    })
    .select()
    .single();

  if (error) return { error: error.message };

  revalidatePath('/jobs');
  revalidatePath('/dashboard/employer/jobs');
  redirect(`/dashboard/employer/jobs/${job.id}?posted=1`);
}

// ── Update a job ───────────────────────────────────────────────────
export async function updateJob(jobId: string, formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not authenticated' };

  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (!employer) return { error: 'Employer profile not found' };

  // Verify ownership
  const { data: existing } = await supabase
    .from('jobs')
    .select('id')
    .eq('id', jobId)
    .eq('employer_id', employer.id)
    .single();

  if (!existing) return { error: 'Job not found or access denied' };

  const { error } = await supabase
    .from('jobs')
    .update({
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      job_type: formData.get('job_type') as string,
      work_mode: formData.get('work_mode') as string,
      experience_level: formData.get('experience_level') as string,
      location: (formData.get('location') as string) || null,
      salary_min: formData.get('salary_min') ? Number(formData.get('salary_min')) : null,
      salary_max: formData.get('salary_max') ? Number(formData.get('salary_max')) : null,
      description: formData.get('description') as string,
      requirements: (formData.get('requirements') as string) || null,
      apply_url: (formData.get('apply_url') as string) || null,
      apply_email: (formData.get('apply_email') as string) || null,
    })
    .eq('id', jobId);

  if (error) return { error: error.message };

  revalidatePath('/jobs');
  revalidatePath('/dashboard/employer/jobs');
  redirect(`/dashboard/employer/jobs/${jobId}?updated=1`);
}

// ── Renew a job (reset expiry 30 days from now) ───────────────────
export async function renewJob(jobId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not authenticated' };

  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (!employer) return { error: 'Employer profile not found' };

  const newExpiry = new Date();
  newExpiry.setDate(newExpiry.getDate() + 30);

  const { error } = await supabase
    .from('jobs')
    .update({ status: 'active', expires_at: newExpiry.toISOString() })
    .eq('id', jobId)
    .eq('employer_id', employer.id);

  if (error) return { error: error.message };

  revalidatePath('/dashboard/employer/jobs');
  return { success: true };
}

// ── Mark job as filled ─────────────────────────────────────────────
export async function markJobFilled(jobId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not authenticated' };

  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (!employer) return { error: 'Employer profile not found' };

  const { error } = await supabase
    .from('jobs')
    .update({ status: 'filled' })
    .eq('id', jobId)
    .eq('employer_id', employer.id);

  if (error) return { error: error.message };

  revalidatePath('/dashboard/employer/jobs');
  return { success: true };
}

// ── Delete a job ───────────────────────────────────────────────────
export async function deleteJob(jobId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not authenticated' };

  const { data: employer } = await supabase
    .from('employers')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (!employer) return { error: 'Employer profile not found' };

  const { error } = await supabase
    .from('jobs')
    .delete()
    .eq('id', jobId)
    .eq('employer_id', employer.id);

  if (error) return { error: error.message };

  revalidatePath('/dashboard/employer/jobs');
  revalidatePath('/jobs');
  redirect('/dashboard/employer/jobs?deleted=1');
}
