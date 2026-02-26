'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function unlockCandidate(candidateId: string, employerId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  // Verify employer owns this employer record
  const { data: employer } = await supabase
    .from('employers')
    .select('id, plan')
    .eq('id', employerId)
    .eq('user_id', user.id)
    .single();

  if (!employer) {
    return { error: 'Unauthorized' };
  }

  // Must have resume_db or unlimited plan
  if (employer.plan !== 'resume_db' && employer.plan !== 'unlimited') {
    return { error: 'Resume Database access required' };
  }

  const { error } = await supabase
    .from('resume_unlocks')
    .upsert({ employer_id: employerId, candidate_id: candidateId });

  if (error) {
    console.error('Unlock error:', error);
    return { error: 'Failed to unlock. Please try again.' };
  }

  revalidatePath('/dashboard/employer/candidates');
  return { success: true };
}
