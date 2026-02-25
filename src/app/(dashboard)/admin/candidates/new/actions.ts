'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function createCandidate(formData: FormData) {
  const supabase = await createClient();

  const skillsRaw = (formData.get('skills') as string) || '';
  const skills = skillsRaw.split(',').map((s) => s.trim()).filter(Boolean);

  const { error } = await supabase.from('candidates').insert({
    full_name: formData.get('full_name') as string,
    email: formData.get('email') as string,
    phone: (formData.get('phone') as string) || null,
    location: (formData.get('location') as string) || null,
    linkedin_url: (formData.get('linkedin_url') as string) || null,
    resume_url: (formData.get('resume_url') as string) || null,
    bio: (formData.get('bio') as string) || null,
    skills,
    experience_years: formData.get('experience_years') ? Number(formData.get('experience_years')) : null,
    open_to_contact: formData.get('open_to_contact') === 'on',
    profile_visible: formData.get('profile_visible') === 'on',
  });

  if (error) console.error('Create candidate error:', error);

  revalidatePath('/admin/candidates');
  redirect('/admin/candidates?created=1');
}
