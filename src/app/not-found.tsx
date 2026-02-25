import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-20 text-center">
      <div className="space-y-5">
        <div className="text-8xl font-extrabold text-emerald-600">404</div>
        <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
        <p className="text-slate-500 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist — or maybe the job was already filled. ⚡
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/jobs"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors"
          >
            Browse Jobs
          </Link>
          <Link
            href="/"
            className="border border-slate-300 text-slate-700 font-semibold px-6 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
