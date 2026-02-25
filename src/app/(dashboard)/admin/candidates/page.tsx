import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { PlusCircle, Eye, Edit, Search } from 'lucide-react';

interface SearchParams { q?: string; }

export default async function AdminCandidatesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const supabase = await createClient();
  const { q } = await searchParams;

  let query = supabase
    .from('candidates')
    .select('*')
    .order('created_at', { ascending: false });

  if (q) query = query.ilike('full_name', `%${q}%`);

  const { data: candidates } = await query;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Candidates</h1>
          <p className="text-slate-500 text-sm mt-0.5">{candidates?.length ?? 0} profiles in database</p>
        </div>
        <Link href="/admin/candidates/new"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors">
          <PlusCircle size={16} /> Add Profile
        </Link>
      </div>

      {/* Search */}
      <form method="get" className="flex gap-3 max-w-md">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" name="q" defaultValue={q}
            className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            placeholder="Search by name..." />
        </div>
        <button type="submit" className="bg-slate-900 text-white font-medium px-4 py-2.5 rounded-lg text-sm">Search</button>
      </form>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {!candidates || candidates.length === 0 ? (
          <div className="px-5 py-16 text-center space-y-4">
            <p className="text-slate-500 font-medium">No candidates yet</p>
            <p className="text-sm text-slate-400">Add profiles manually from submitted resumes.</p>
            <Link href="/admin/candidates/new"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors text-sm">
              <PlusCircle size={15} /> Add First Candidate
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">Name</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Location</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Experience</th>
                <th className="text-left px-4 py-3 font-semibold">Visible</th>
                <th className="text-right px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {candidates.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-800">{c.full_name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{c.email}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell text-slate-600 text-xs">{c.location ?? '—'}</td>
                  <td className="px-4 py-3.5 hidden lg:table-cell text-slate-500 text-xs">
                    {c.experience_years ? `${c.experience_years} yrs` : '—'}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      c.profile_visible ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {c.profile_visible ? 'Yes' : 'Hidden'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-3">
                      {c.resume_url && (
                        <a href={c.resume_url} target="_blank" rel="noopener noreferrer"
                          className="text-slate-400 hover:text-blue-600 transition-colors text-xs">
                          Resume
                        </a>
                      )}
                      <Link href={`/admin/candidates/${c.id}/edit`}
                        className="text-slate-400 hover:text-emerald-700 transition-colors" title="Edit">
                        <Edit size={15} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
