import { Metadata } from 'next';
import { CheckCircle, Upload, Eye, Lock } from 'lucide-react';
import { ResumeSubmitForm } from './ResumeSubmitForm';

export const metadata: Metadata = {
  title: 'For Candidates — Upload Your Resume',
  description:
    'Submit your resume and we\'ll build your candidate profile for you. Free, private, and easy. The #1 job board for the EV industry.',
};

const HOW_IT_WORKS = [
  {
    icon: <Upload size={24} className="text-blue-600" />,
    title: 'Send Us Your Resume',
    desc: 'Email your resume to candidates@evjobs.ai or use the form below. That\'s literally it.',
  },
  {
    icon: <CheckCircle size={24} className="text-blue-600" />,
    title: 'We Build Your Profile',
    desc: 'We create a clean, searchable profile from your resume — no forms to fill out, no account required.',
  },
  {
    icon: <Eye size={24} className="text-blue-600" />,
    title: 'Employers Find You',
    desc: 'EV companies searching our talent pool can see your profile — but your contact info stays hidden.',
  },
  {
    icon: <Lock size={24} className="text-blue-600" />,
    title: 'You Stay in Control',
    desc: 'Employers must pay to unlock your contact info. You\'ll be notified when someone is interested.',
  },
];

const EV_SKILLS = [
  'Battery Pack Design',
  'BMS',
  'Power Electronics',
  'DC Fast Charging',
  'Motor Control',
  'CAN bus',
  'ADAS',
  'Vehicle Integration',
  'Manufacturing',
  'IATF 16949',
  'CARB Compliance',
  'EV Charging Infrastructure',
];

export default function CandidatesPage() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-blue-900/50 border border-blue-700 text-blue-300 text-sm font-medium px-4 py-1.5 rounded-full">
            ⚡ Free for candidates, always
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Your Next EV Role<br />
            <span className="text-blue-400">Starts Here.</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Submit your resume and we'll build your EV industry profile. Free, private, and easy.
          </p>
          <a
            href="#submit"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg"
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
                <div className="w-12 h-12 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-center mx-auto">
                  {step.icon}
                </div>
                <div className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                  Step {i + 1}
                </div>
                <h3 className="font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EV skills we cover */}
      <section className="py-14 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">We Speak EV</h2>
          <p className="text-slate-500">
            Our profiles are tagged with EV-specific skills so the right employers find you.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {EV_SKILLS.map((skill) => (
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
                href="mailto:candidates@evjobs.ai"
                className="text-blue-700 font-medium hover:underline"
              >
                candidates@evjobs.ai
              </a>
              . We&apos;ll have your profile ready within 1 business day.
            </p>
          </div>

          <ResumeSubmitForm />
        </div>
      </section>

    </div>
  );
}
