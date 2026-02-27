import { Metadata } from 'next';
import Link from 'next/link';
import { Zap, Target, Users, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About BESSjobs.com',
  description: 'The story behind BESSjobs.com — the first job board built exclusively for the Battery Energy Storage Systems industry.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-700 text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full">
            <Zap size={14} fill="currentColor" /> Our Story
          </div>
          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-700 text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full">
            <Zap size={14} fill="currentColor" /> Founded by BESS Industry Veterans
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Built for BESS.<br />
            <span className="text-emerald-400">By people who get it.</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            BESSjobs.com was built by BESS industry veterans who know firsthand what great talent looks like — and how hard it is to find.
          </p>
        </div>
      </section>

      {/* Founder story */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold text-slate-900">Why We Built This</h2>
          <div className="prose text-slate-600 space-y-4 text-lg leading-relaxed">
            <p>
              BESSjobs.com was founded by veterans of the battery energy storage industry —
              people who have led cross-functional teams, managed complex BESS programs, and
              lived the talent challenge from the inside. We know what it takes to build a
              high-performing BESS team, because we&apos;ve built them.
            </p>
            <p>
              The BESS industry is growing at an extraordinary pace. Gigawatts of battery storage
              are being deployed every quarter — and behind every project is a team of specialized
              engineers, developers, operators, and technicians who make it happen.
            </p>
            <p>
              But finding that talent — or being found — has always been a pain. Generic job boards
              bury BESS roles in a sea of unrelated postings. Recruiters spend weeks filtering
              through applicants who have no energy storage background. Qualified BESS professionals
              miss opportunities because they&apos;re not looking in the right places.
            </p>
            <p className="font-semibold text-slate-800">
              BESSjobs.com changes that. One platform. One industry. Zero noise.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: <Target size={28} className="text-emerald-600" />,
                title: 'Laser Focus',
                desc: 'We only do BESS. No solar, no wind, no generic energy roles cluttering the feed. Every listing, every candidate — battery storage, period.',
              },
              {
                icon: <Users size={28} className="text-emerald-600" />,
                title: 'Candidate First',
                desc: "We protect candidate privacy by default. Your contact info stays cloaked until you're ready. You control who can reach you.",
              },
              {
                icon: <TrendingUp size={28} className="text-emerald-600" />,
                title: 'Industry Growth',
                desc: "The faster BESS companies find the right people, the faster the grid gets cleaner. We're here to accelerate that.",
              },
            ].map((v) => (
              <div key={v.title} className="text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-center mx-auto">{v.icon}</div>
                <h3 className="font-bold text-slate-900 text-lg">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-600 py-14 px-4 text-white text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold">Join us in building the future of BESS hiring.</h2>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link href="/employers/post-job" className="bg-white text-emerald-700 font-bold px-6 py-3 rounded-xl hover:bg-emerald-50 transition-colors">
              Post a Job — Free
            </Link>
            <Link href="/candidates" className="border-2 border-white text-white font-bold px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors">
              Upload Your Resume
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
