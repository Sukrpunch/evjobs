import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { CandidateProfileForm } from './CandidateProfileForm';
import { DragDropGuard } from '@/components/candidate/DragDropGuard';

export default async function CandidateProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: candidate } = await supabase
    .from('candidates')
    .select('*')
    .eq('user_id', user.id)
    .single();

  return (
    <div className="space-y-6">
      <DragDropGuard />
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="text-slate-500 mt-1">
          Keep your profile current so employers can find and contact you.
        </p>
      </div>
      <CandidateProfileForm candidate={candidate} saved={!!saved} />
    </div>
  );
}
