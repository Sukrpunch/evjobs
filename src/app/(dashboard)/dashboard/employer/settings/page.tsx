'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

async function saveSettings(formData: FormData) {
  'use server';
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const company_name = formData.get('company_name') as string;
  const website = formData.get('website') as string;
  const location = formData.get('location') as string;
  const description = formData.get('description') as string;

  await supabase
    .from('employers')
    .update({ company_name, website: website || null, location: location || null, description: description || null })
    .eq('user_id', user.id);

  revalidatePath('/dashboard/employer');
  redirect('/dashboard/employer/settings?saved=1');
}

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; setup?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: employer } = await supabase
    .from('employers')
    .select('*')
    .eq('user_id', user.id)
    .single();

  const sp = await searchParams;

  const INPUT = 'w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white';

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Company Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Your company profile shown on job listings.</p>
      </div>

      {sp.setup && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-800">
          Welcome! Please complete your company profile before posting jobs.
        </div>
      )}

      {sp.saved && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-800">
          ✓ Settings saved successfully.
        </div>
      )}

      <form action={saveSettings} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Company Name *</label>
          <input type="text" name="company_name" required defaultValue={employer?.company_name ?? ''} className={INPUT} />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Website</label>
          <input type="url" name="website" defaultValue={employer?.website ?? ''} className={INPUT} placeholder="https://yourcompany.com" />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Headquarters Location</label>
          <input type="text" name="location" defaultValue={employer?.location ?? ''} className={INPUT} placeholder="Austin, TX" />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Company Description</label>
          <textarea
            name="description"
            rows={5}
            defaultValue={employer?.description ?? ''}
            className={`${INPUT} resize-y`}
            placeholder="Tell candidates who you are and what you do in the BESS space..."
          />
        </div>
        <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors">
          Save Settings
        </button>
      </form>

      {/* Account section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <h2 className="font-semibold text-slate-800">Account</h2>
        <p className="text-sm text-slate-500">Signed in as <strong>{user.email}</strong></p>
        <p className="text-xs text-slate-400">
          To change your email or password, contact{' '}
          <a href="mailto:support@bessjobs.com" className="text-emerald-700 hover:underline">support@bessjobs.com</a>
        </p>
      </div>
    </div>
  );
}
