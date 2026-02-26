import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { CandidateSidebar } from '@/components/dashboard/CandidateSidebar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const role = (user.user_metadata?.role as string) ?? 'employer';

  if (role === 'candidate') {
    // Fetch candidate profile
    const { data: candidate } = await supabase
      .from('candidates')
      .select('full_name')
      .eq('user_id', user.id)
      .single();

    return (
      <div className="min-h-screen bg-slate-50 flex">
        <CandidateSidebar user={user} candidateName={candidate?.full_name} />
        <div className="flex-1 flex flex-col min-w-0">
          <main className="flex-1 p-6 lg:p-8 max-w-5xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    );
  }

  // Default: employer
  const { data: employer } = await supabase
    .from('employers')
    .select('*')
    .eq('user_id', user.id)
    .single();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <DashboardSidebar employer={employer} user={user} />
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
