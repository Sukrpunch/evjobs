import { redirect } from 'next/navigation';
import { createClient, createServiceClient } from '@/lib/supabase/server';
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
  let { data: employer } = await supabase
    .from('employers')
    .select('*')
    .eq('user_id', user.id)
    .single();

  // Resilient fallback: create employer record if missing, then redirect to bust Next.js fetch cache
  if (!employer) {
    const service = createServiceClient();
    const companyName =
      (user.user_metadata?.company_name as string) ||
      (user.user_metadata?.name as string) ||
      'My Company';
    const slug =
      companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const uniqueSlug = `${slug}-${user.id.slice(0, 6)}`;
    const { data: created } = await service
      .from('employers')
      .upsert(
        { user_id: user.id, company_name: companyName, company_slug: uniqueSlug },
        { onConflict: 'user_id' }
      )
      .select()
      .single();
    if (created) {
      // Redirect forces a fresh HTTP request, busting Next.js fetch dedup cache
      // so child page components see the newly created employer record
      redirect('/dashboard/employer/settings?setup=1');
    }
    employer = created;
  }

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
