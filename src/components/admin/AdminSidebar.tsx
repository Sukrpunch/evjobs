'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, Users, Building2, Bell, Settings, Zap, LogOut } from 'lucide-react';
import { signOut } from '@/lib/auth/actions';

const NAV_ITEMS = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Job Listings', href: '/admin/jobs', icon: Briefcase },
  { label: 'Candidates', href: '/admin/candidates', icon: Users },
  { label: 'Employers', href: '/admin/employers', icon: Building2 },
  { label: 'Job Alerts', href: '/admin/alerts', icon: Bell },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-slate-900 text-white flex flex-col min-h-screen sticky top-0 h-screen">
      <div className="p-5 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <span className="text-lg font-bold">Admin Panel</span>
        </Link>
        <p className="text-xs text-slate-400 mt-2 truncate">{userEmail}</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = href === '/admin' ? pathname === href : pathname.startsWith(href);
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}>
              <Icon size={17} /> {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <Link href="/dashboard/employer"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
          ← Employer Dashboard
        </Link>
        <form action={signOut}>
          <button type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
            <LogOut size={17} /> Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
