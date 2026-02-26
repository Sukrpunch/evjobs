'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Bookmark, Bell, User, LogOut, Briefcase } from 'lucide-react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { signOut } from '@/lib/auth/actions';

const NAV = [
  { href: '/dashboard/candidate', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/candidate/applications', label: 'My Applications', icon: FileText },
  { href: '/dashboard/candidate/saved', label: 'Saved Jobs', icon: Bookmark },
  { href: '/dashboard/candidate/alerts', label: 'Job Alerts', icon: Bell },
  { href: '/dashboard/candidate/profile', label: 'My Profile', icon: User },
];

interface Props {
  user: SupabaseUser;
  candidateName?: string | null;
}

export function CandidateSidebar({ user, candidateName }: Props) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col min-h-screen shrink-0">
      {/* Logo */}
      <div className="p-5 border-b border-slate-700">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Briefcase size={16} className="text-white" />
          </div>
          <span className="font-bold text-lg text-white group-hover:text-emerald-400 transition-colors">
            BESSjobs
          </span>
        </Link>
      </div>

      {/* Profile snippet */}
      <div className="px-5 py-4 border-b border-slate-700">
        <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Candidate</p>
        <p className="text-sm font-semibold text-white mt-1 truncate">
          {candidateName ?? user.email?.split('@')[0] ?? 'Your Profile'}
        </p>
        <p className="text-xs text-slate-400 truncate">{user.email}</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={17} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom links */}
      <div className="px-3 py-4 border-t border-slate-700 space-y-1">
        <Link
          href="/jobs"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        >
          <Briefcase size={17} />
          Browse Jobs
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
