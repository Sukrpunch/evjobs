import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { UserSearch, Lock, Unlock, MapPin, Briefcase, Star, ChevronRight } from 'lucide-react';
import { UnlockButton } from './UnlockButton';

export default async function EmployerCandidatesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; location?: string; min_exp?: string }>;
}) {
  const { q, location, min_exp } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  // Get employer record
  const { data: employer } = await supabase
    .from('employers')
    .select('id, plan')
    .eq('user_id', user.id)
    .single();

  const hasResumeDB = employer?.plan === 'resume_db' || employer?.plan === 'unlimited';

  // Get unlocked candidates for this employer
  const { data: unlocks } = await supabase
    .from('resume_unlocks')
    .select('candidate_id')
    .eq('employer_id', employer?.id ?? '');

  const unlockedIds = new Set((unlocks ?? []).map((u) => u.candidate_id));

  // Build candidate query
  let query = supabase
    .from('candidates')
    .select('id, full_name, location, bio, skills, experience_years, linkedin_url, email, phone, created_at')
    .eq('profile_visible', true)
    .order('created_at', { ascending: false })
    .limit(24);

  if (location) query = query.ilike('location', `%${location}%`);
  if (min_exp) query = query.gte('experience_years', parseInt(min_exp, 10));
  if (q) query = query.contains('skills', [q]);

  const { data: candidates } = await query;
  const allCandidates = candidates ?? [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Candidate Database</h1>
          <p className="text-slate-500 mt-1">
            {allCandidates.length} BESS professionals — unlock a profile to reveal contact info.
          </p>
        </div>
        {!hasResumeDB && (
          <Link
            href="/pricing"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors"
          >
            <Unlock size={15} />
            Get Resume DB Access
          </Link>
        )}
      </div>

      {/* Upsell banner */}
      {!hasResumeDB && (
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-xl p-5 flex items-center justify-between gap-4 flex-wrap">
          <div className="space-y-1">
            <p className="font-semibold flex items-center gap-2">
              <Lock size={16} className="text-emerald-400" />
              Contact info is locked
            </p>
            <p className="text-sm text-slate-300">
              Upgrade to the Resume Database plan to unlock candidate emails, phone numbers, and direct outreach.
            </p>
          </div>
          <Link
            href="/pricing"
            className="shrink-0 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors flex items-center gap-2"
          >
            View Plans <ChevronRight size={14} />
          </Link>
        </div>
      )}

      {/* Search filters */}
      <form method="GET" className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap gap-3">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search skills (e.g. SCADA, BMS, commissioning)"
          className="flex-1 min-w-48 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <input
          name="location"
          defaultValue={location}
          placeholder="Location (e.g. Texas)"
          className="w-44 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <select
          name="min_exp"
          defaultValue={min_exp}
          className="w-44 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="">Any experience</option>
          <option value="2">2+ years</option>
          <option value="5">5+ years</option>
          <option value="8">8+ years</option>
          <option value="10">10+ years</option>
        </select>
        <button
          type="submit"
          className="bg-slate-900 hover:bg-slate-700 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
        >
          <UserSearch size={15} />
          Search
        </button>
      </form>

      {/* Candidate grid */}
      {allCandidates.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
            <UserSearch size={24} className="text-slate-400" />
          </div>
          <p className="font-semibold text-slate-700">No candidates found</p>
          <p className="text-sm text-slate-500">Try adjusting your search filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {allCandidates.map((candidate) => {
            const isUnlocked = unlockedIds.has(candidate.id);

            return (
              <div key={candidate.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 hover:shadow-md transition-shadow">
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold text-sm shrink-0">
                      {candidate.full_name?.[0]?.toUpperCase() ?? '?'}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{candidate.full_name}</p>
                      {candidate.location && (
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin size={11} /> {candidate.location}
                        </p>
                      )}
                    </div>
                  </div>
                  {isUnlocked && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full shrink-0">
                      <Unlock size={11} /> Unlocked
                    </span>
                  )}
                </div>

                {/* Experience */}
                {candidate.experience_years && (
                  <div className="flex items-center gap-1.5 text-sm text-slate-500">
                    <Briefcase size={14} className="text-slate-400" />
                    {`${candidate.experience_years} year${candidate.experience_years !== 1 ? 's' : ''} experience`}
                  </div>
                )}

                {/* Bio */}
                {candidate.bio && (
                  <p className="text-sm text-slate-600 line-clamp-2">{candidate.bio}</p>
                )}

                {/* Skills */}
                {candidate.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {candidate.skills.slice(0, 5).map((skill: string) => (
                      <span key={skill} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                        {skill}
                      </span>
                    ))}
                    {candidate.skills.length > 5 && (
                      <span className="text-xs text-slate-400 px-2 py-1">
                        +{candidate.skills.length - 5} more
                      </span>
                    )}
                  </div>
                )}

                {/* Contact info / unlock */}
                <div className="pt-2 border-t border-slate-100">
                  {isUnlocked ? (
                    <div className="space-y-1.5 text-sm">
                      <p className="text-slate-700">
                        <span className="font-medium">Email:</span>{' '}
                        <a href={`mailto:${candidate.email}`} className="text-emerald-600 hover:underline">
                          {candidate.email}
                        </a>
                      </p>
                      {candidate.phone && (
                        <p className="text-slate-700">
                          <span className="font-medium">Phone:</span> {candidate.phone}
                        </p>
                      )}
                      {candidate.linkedin_url && (
                        <a
                          href={candidate.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-600 hover:underline text-xs"
                        >
                          View LinkedIn →
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm text-slate-400 flex items-center gap-1.5">
                        <Lock size={13} />
                        <span className="blur-sm select-none">email@hidden.com · (555) 000-0000</span>
                      </div>
                      {hasResumeDB && employer?.id ? (
                        <UnlockButton candidateId={candidate.id} employerId={employer.id} />
                      ) : (
                        <Link
                          href="/pricing"
                          className="text-xs font-semibold text-emerald-600 hover:underline flex items-center gap-1"
                        >
                          <Star size={11} /> Unlock
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
