'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient, createServiceClient } from '@/lib/supabase/server';

export async function saveSettings(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const company_name = formData.get('company_name') as string;
  const rawWebsite = (formData.get('website') as string)?.trim() || '';
  let website: string | null = null;
  if (rawWebsite) {
    website = /^https?:\/\//i.test(rawWebsite) ? rawWebsite : `https://${rawWebsite}`;
  }
  const location = formData.get('location') as string;
  const description = formData.get('description') as string;

  const service = createServiceClient();
  // Include company_slug for INSERT path (NOT NULL constraint)
  const slugBase = company_name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const company_slug = `${slugBase}-${user.id.slice(0, 6)}`;

  const { error } = await service
    .from('employers')
    .upsert({
      user_id: user.id,
      company_name,
      company_slug,
      website: website,
      location: location || null,
      description: description || null,
    }, { onConflict: 'user_id' });

  if (error) {
    console.error('saveSettings upsert error:', error);
    redirect('/dashboard/employer/settings?error=1');
  }

  revalidatePath('/dashboard/employer');
  redirect('/dashboard/employer?saved=1');
}
