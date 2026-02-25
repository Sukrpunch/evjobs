import { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { CheckCircle, XCircle } from 'lucide-react';

export const metadata: Metadata = { title: 'Unsubscribe from Job Alerts' };

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  let success = false;
  let notFound = false;

  if (token) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('job_alerts')
      .update({ is_active: false })
      .eq('unsubscribe_token', token)
      .select('id')
      .single();

    if (error || !data) notFound = true;
    else success = true;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full text-center space-y-5">
        {!token && (
          <>
            <XCircle size={48} className="text-slate-300 mx-auto" />
            <h1 className="text-2xl font-bold text-slate-900">Invalid Link</h1>
            <p className="text-slate-500">This unsubscribe link is invalid or has already been used.</p>
          </>
        )}
        {success && (
          <>
            <CheckCircle size={48} className="text-emerald-500 mx-auto" />
            <h1 className="text-2xl font-bold text-slate-900">Unsubscribed</h1>
            <p className="text-slate-500">You&apos;ve been successfully removed from BESS job alerts. You won&apos;t receive any more emails from us.</p>
          </>
        )}
        {notFound && (
          <>
            <XCircle size={48} className="text-slate-300 mx-auto" />
            <h1 className="text-2xl font-bold text-slate-900">Not Found</h1>
            <p className="text-slate-500">We couldn&apos;t find a subscription with this token. It may have already been unsubscribed.</p>
          </>
        )}
        <Link href="/" className="inline-block text-emerald-700 font-medium hover:underline text-sm mt-4">
          ← Back to BESSjobs.com
        </Link>
      </div>
    </div>
  );
}
