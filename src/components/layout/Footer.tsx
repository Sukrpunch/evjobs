import Link from 'next/link';
import { Zap } from 'lucide-react';

const footerLinks = {
  'Job Seekers': [
    { label: 'Browse Jobs', href: '/jobs' },
    { label: 'Upload Your Resume', href: '/candidates' },
    { label: 'Job Alerts', href: '/candidates#alerts' },
  ],
  Employers: [
    { label: 'Post a Job', href: '/employers/post-job' },
    { label: 'Recruiting Services', href: '/recruiting' },
    { label: 'Employer Dashboard', href: '/dashboard/employer' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Why BESSjobs?', href: '/employers' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Zap size={18} className="text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                BESS<span className="text-emerald-400">jobs</span>
                <span className="text-slate-500 font-normal">.com</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              The #1 job board dedicated exclusively to the Battery Energy
              Storage Systems (BESS) industry.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {heading}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} BESSjobs.com. All rights reserved.</p>
          <p>Built for the BESS industry. Powered by clean energy ambition. ⚡</p>
        </div>
      </div>
    </footer>
  );
}
