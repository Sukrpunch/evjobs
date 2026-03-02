'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const navLinks = [
  { label: 'Find Jobs', href: '/jobs' },
  { label: 'For Employers', href: '/employers' },
  { label: 'Claim Your Profile', href: '/claim' },
  { label: 'Recruiting', href: '/recruiting' },
  { label: 'Pricing', href: '/pricing' },
  { label: '⚡ Charged', href: '/newsletter' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center group-hover:bg-emerald-700 transition-colors">
              <Zap size={18} className="text-white" fill="white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              BESS<span className="text-emerald-600">jobs</span>
              <span className="text-slate-400 font-normal">.com</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/candidates"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Upload Resume
            </Link>
            <Link
              href="/employers/post-job"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Post a Job — Free
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pb-4 pt-2 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-emerald-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <hr className="my-2 border-slate-200" />
          <Link
            href="/candidates"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700"
          >
            Upload Resume
          </Link>
          <Link
            href="/employers/post-job"
            onClick={() => setMobileOpen(false)}
            className="block mt-2 bg-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-lg text-center"
          >
            Post a Job — Free
          </Link>
        </div>
      )}
    </header>
  );
}
