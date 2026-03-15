import { Metadata } from 'next';
import { CheckCircle, Upload, Eye, Bell, Lock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'For Candidates — Upload Your Resume',
  description:
    'Submit your resume and we\'ll build your BESS candidate profile for you. Free, private, and easy.',
};

const HOW_IT_WORKS = [
  {
    icon: <Upload size={24} className="text-emerald-600" />,
    title: 'Send Us Your Resume',
    desc: 'Email your resume to candidates@bessjobs.com or use the form below. That\'s literally it.',
  },
  {
    icon: <CheckCircle size={24} className="text-emerald-600" />,
    title: 'We Build Your Profile',
    desc: 'We create a clean, searchable profile from your resume — no forms to fill out, no account required.',
  },
  {
    icon: <Eye size={24} className="text-emerald-600" />,
    title: 'Employers Find You',
    desc: 'BESS companies searching our talent pool can see your profile — but your contact info stays hidden.',
  },
  {
    icon: <Lock size={24} className="text-emerald-600" />,
    title: 'You Stay in Control',
    desc: 'Employers must pay to unlock your contact info. You\'ll be notified when someone is interested.',
  },
];

const BESS_SKILLS = [
  'Battery Management Systems (BMS)',
  'DC/AC Integration',
  'Grid Interconnection',
  'SCADA / EMS',
  'Commissioning & Testing',
  'O&M / Field Service',
  'Project Development',
  'Energy Storage Finance',
  'ERCOT / CAISO / PJM',
  'NFPA 855 Compliance',
  'Li-ion / LFP Chemistry',
  'IFC / IEEE Standards',
];

export default function CandidatesPage() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-700 text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full">
            ⚡ Free for candidates, always
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Your Next BESS Role<br />
            <span className="text-emerald-400">Starts Here.</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Just send us your resume. We&apos;ll build your profile, get you in
            front of every BESS employer on the platform, and keep your contact
            info private until you&apos;re ready.
          </p>
          <a
            href="#submit"
            className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg"
          >
            Submit My Resume →
          </a>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.title} className="space-y-3 text-center">
                <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-center mx-auto">
                  {step.icon}
                </div>
                <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                  Step {i + 1}
                </div>
                <h3 className="font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BESS skills we cover */}
      <section className="py-14 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">We Speak BESS</h2>
          <p className="text-slate-500">
            Our profiles are tagged with BESS-specific skills so the right employers find you.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {BESS_SKILLS.map((skill) => (
              <span
                key={skill}
                className="bg-white border border-slate-200 text-slate-700 text-sm font-medium px-3.5 py-1.5 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Submit form */}
      <section id="submit" className="py-16 px-4 bg-white">
        <div className="max-w-xl mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Submit Your Resume</h2>
            <p className="text-slate-500">
              Fill out the form below or email your resume directly to{' '}
              <a
                href="mailto:candidates@bessjobs.com"
                className="text-emerald-700 font-medium hover:underline"
              >
                candidates@bessjobs.com
              </a>
              . We&apos;ll have your profile ready within 1 business day.
            </p>
          </div>

          {/* Form (client-side submission — to be wired to email/Supabase) */}
          <form className="space-y-5 bg-slate-50 border border-slate-200 rounded-2xl p-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">First Name *</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  placeholder="Jane"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Last Name *</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  placeholder="Smith"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Email Address *</label>
              <input
                type="email"
                required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                placeholder="jane@example.com"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Current Location</label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                placeholder="Austin, TX"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">LinkedIn Profile URL</label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                placeholder="https://linkedin.com/in/yourname"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Resume *{' '}
                <span className="text-slate-400 font-normal">(PDF, DOC, or DOCX)</span>
              </label>
              <label htmlFor="public-resume-input" className="block border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-emerald-400 transition-colors cursor-pointer">
                <Upload size={22} className="text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-500">
                  Drag & drop or{' '}
                  <span className="text-emerald-700 font-medium">browse files</span>
                </p>
                <p className="text-xs text-slate-400 mt-1">Max 10MB</p>
                <input type="file" accept=".pdf,.doc,.docx" className="sr-only" id="public-resume-input" />
              </label>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Anything else we should know?</label>
              <textarea
                rows={3}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white resize-none"
                placeholder="Ideal role, relocation preferences, availability, etc."
              />
            </div>

            <div className="flex items-start gap-2.5">
              <input
                type="checkbox"
                id="consent"
                required
                className="mt-0.5 h-4 w-4 text-emerald-600 border-slate-300 rounded"
              />
              <label htmlFor="consent" className="text-xs text-slate-500">
                I agree to have my profile listed on BESSjobs.com. My contact information
                will remain private and will only be shared with employers who pay to unlock it.
                I can request removal at any time.
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition-colors"
            >
              Submit My Resume — Free
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}
