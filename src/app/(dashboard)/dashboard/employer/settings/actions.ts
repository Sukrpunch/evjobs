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
  // UPDATE only — record is guaranteed to exist (created lazily in dashboard layout)
  const { error } = await service
    .from('employers')
    .update({
      company_name,
      website: website,
      location: location || null,
      description: description || null,
    })
    .eq('user_id', user.id);

  if (error) {
    console.error('saveSettings upsert error:', error);
    redirect('/dashboard/employer/settings?error=1');
  }

  revalidatePath('/dashboard/employer');
  redirect('/dashboard/employer?saved=1');
}
