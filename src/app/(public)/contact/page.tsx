import { Metadata } from 'next';
import { Mail, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the BESSjobs.com team.',
};

const CONTACT_REASONS = [
  { label: 'Post a Job', email: 'employers@bessjobs.com', desc: 'Get your BESS role in front of qualified candidates.' },
  { label: 'Submit a Resume', email: 'candidates@bessjobs.com', desc: "We'll build your profile from your resume — free." },
  { label: 'General Inquiries', email: 'hello@bessjobs.com', desc: 'Partnerships, press, or anything else.' },
  { label: 'Support', email: 'support@bessjobs.com', desc: 'Account issues, technical questions, or feedback.' },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-3xl mx-auto space-y-10">

        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-extrabold text-slate-900">Get in Touch</h1>
          <p className="text-slate-500 text-lg">
            We&apos;re a small, focused team. We respond fast.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CONTACT_REASONS.map((r) => (
            <a
              key={r.email}
              href={`mailto:${r.email}`}
              className="bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md rounded-2xl p-6 space-y-2 transition-all group"
            >
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-emerald-600 shrink-0" />
                <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{r.label}</h3>
              </div>
              <p className="text-sm text-slate-500">{r.desc}</p>
              <p className="text-sm text-emerald-700 font-medium">{r.email}</p>
            </a>
          ))}
        </div>

        {/* Contact form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-5">
          <div className="flex items-center gap-2">
            <MessageSquare size={20} className="text-emerald-600" />
            <h2 className="font-bold text-slate-900 text-lg">Send a Message</h2>
          </div>
          <p className="text-sm text-slate-500">
            Prefer a form? Fill this out and we&apos;ll get back to you within 1 business day.
          </p>

          {/* Static form — will wire to Resend/server action post-launch */}
          <form className="space-y-4" action={`mailto:hello@bessjobs.com`} method="get">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Name</label>
                <input type="text" name="name" required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Jane Smith" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Email</label>
                <input type="email" name="email" required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="you@example.com" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Subject</label>
              <input type="text" name="subject" required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="What can we help with?" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Message</label>
              <textarea rows={5} name="body" required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                placeholder="Tell us what you need..." />
            </div>
            <button type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors">
              Send Message →
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
