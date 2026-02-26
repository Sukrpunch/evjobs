import Link from 'next/link';
import { Bookmark, Briefcase } from 'lucide-react';

// Saved jobs will be implemented with a `saved_jobs` table in Phase 2
// For now, we display the empty state with a clean CTA
export default function SavedJobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Saved Jobs</h1>
        <p className="text-slate-500 mt-1">Jobs you&apos;ve bookmarked for later</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
        <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
          <Bookmark size={24} className="text-slate-400" />
        </div>
        <div>
          <p className="font-semibold text-slate-700">No saved jobs yet</p>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            When you find a role you like, hit the bookmark icon to save it here.
            Never lose track of a great opportunity.
          </p>
        </div>
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
        >
          <Briefcase size={15} />
          Browse Jobs
        </Link>
      </div>
    </div>
  );
}
