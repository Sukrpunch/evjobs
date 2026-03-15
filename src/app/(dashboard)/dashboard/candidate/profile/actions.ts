'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient, createServiceClient } from '@/lib/supabase/server';

export async function updateCandidateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const skills = (formData.get('skills') as string)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const yearsRaw = formData.get('experience_years') as string;
  const experienceYears = yearsRaw ? parseInt(yearsRaw, 10) : null;

  const resume_url = (formData.get('resume_url') as string) || null;

  const rawLinkedin = (formData.get('linkedin_url') as string)?.trim() || '';
  const linkedin_url = rawLinkedin
    ? /^https?:\/\//i.test(rawLinkedin) ? rawLinkedin : `https://${rawLinkedin}`
    : null;

  const updateData: Record<string, unknown> = {
    full_name: formData.get('full_name') as string,
    location: formData.get('location') as string,
    experience_years: experienceYears,
    skills,
    bio: formData.get('bio') as string,
    linkedin_url,
    open_to_contact: formData.get('open_to_contact') === 'true',
    profile_visible: formData.get('profile_visible') === 'true',
  };

  // Only update resume_url if a new one was provided
  if (resume_url) {
    updateData.resume_url = resume_url;
  }

  const service = createServiceClient();
  const { error } = await service
    .from('candidates')
    .upsert({ ...updateData, user_id: user.id }, { onConflict: 'user_id' });

  if (error) {
    console.error('Failed to update candidate profile:', error);
    redirect('/dashboard/candidate/profile?error=1');
  }

  revalidatePath('/dashboard/candidate/profile');
  redirect('/dashboard/candidate/profile?saved=1');
}
