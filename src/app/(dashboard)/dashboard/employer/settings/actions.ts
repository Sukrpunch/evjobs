'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function saveSettings(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const company_name = formData.get('company_name') as string;
  const website = formData.get('website') as string;
  const location = formData.get('location') as string;
  const description = formData.get('description') as string;

  await supabase
    .from('employers')
    .upsert({
      user_id: user.id,
      company_name,
      website: website || null,
      location: location || null,
      description: description || null,
    }, { onConflict: 'user_id' });

  revalidatePath('/dashboard/employer');
  redirect('/dashboard/employer?saved=1');
}
