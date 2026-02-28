'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  PlusCircle,
  Users,
  UserSearch,
  TrendingUp,
  Settings,
  LogOut,
  Zap,
} from 'lucide-react';
import { signOut } from '@/lib/auth/actions';
import type { Employer } from '@/types';
import type { User } from '@supabase/supabase-js';

interface Props {
  employer: Employer | null;
  user: User;
}

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard/employer', icon: LayoutDashboard },
  { label: 'Analytics', href: '/dashboard/employer/analytics', icon: TrendingUp },
  { label: 'My Jobs', href: '/dashboard/employer/jobs', icon: Briefcase },
  { label: 'Post a Job', href: '/dashboard/employer/post', icon: PlusCircle },
  { label: 'Applicants', href: '/dashboard/employer/applicants', icon: Users },
  { label: 'Candidates', href: '/dashboard/employer/candidates', icon: UserSearch },
  { label: 'Settings', href: '/dashboard/employer/settings', icon: Settings },
];

export function DashboardSidebar({ employer, user }: Props) {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-slate-900 text-white flex flex-col min-h-screen sticky top-0 h-screen">

      {/* Logo */}
      <div className="p-5 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <span className="text-lg font-bold">
            BESS<span className="text-emerald-400">jobs</span>
          </span>
        </Link>
      </div>

      {/* Company info */}
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-700 rounded-lg flex items-center justify-center text-sm font-bold shrink-0">
            {employer?.company_name?.[0]?.toUpperCase() ?? user.email?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">
              {employer?.company_name ?? 'Your Company'}
            </p>
            <p className="text-xs text-slate-400 truncate">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active =
            href === '/dashboard/employer'
              ? pathname === href
              : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={17} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Sign out */}
      <div className="p-4 border-t border-slate-800">
        <form action={signOut}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
