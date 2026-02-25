import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Globe, MapPin } from 'lucide-react';

export default async function AdminEmployersPage() {
  const supabase = await createClient();

  const { data: employers } = await supabase
    .from('employers')
    .select('*, jobs:jobs(count)')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Employers</h1>
        <p className="text-slate-500 text-sm mt-1">{employers?.length ?? 0} registered companies</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {!employers || employers.length === 0 ? (
          <p className="text-slate-400 text-sm col-span-3 text-center py-10">No employers registered yet.</p>
        ) : employers.map((emp: any) => (
          <div key={emp.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-500 shrink-0">
                {emp.company_name[0]}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-slate-800 truncate">{emp.company_name}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {emp.jobs?.[0]?.count ?? 0} listing{(emp.jobs?.[0]?.count ?? 0) !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="space-y-1 text-xs text-slate-500">
              {emp.location && <p className="flex items-center gap-1"><MapPin size={11} />{emp.location}</p>}
              {emp.website && (
                <a href={emp.website} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-emerald-700 hover:underline">
                  <Globe size={11} />{emp.website.replace(/^https?:\/\//, '')}
                </a>
              )}
            </div>
            <Link href={`/employers/${emp.company_slug}`} target="_blank"
              className="block text-xs text-slate-500 hover:text-emerald-700 transition-colors">
              View public profile →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
