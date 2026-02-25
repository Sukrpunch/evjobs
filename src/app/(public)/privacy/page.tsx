import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'BESSjobs.com Privacy Policy — how we collect, use, and protect your data.',
};

const LAST_UPDATED = 'TBD — update before launch';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <div className="text-slate-600 text-sm leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-slate-400 text-sm">Last updated: {LAST_UPDATED}</p>
        </div>

        <p className="text-slate-600 leading-relaxed">
          BESSjobs.com (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates the BESSjobs.com website and related services
          (the &quot;Service&quot;). This Privacy Policy explains how we collect, use, disclose, and protect your
          personal information when you use our Service.
        </p>

        <Section title="1. Information We Collect">
          <p><strong>Account information:</strong> When you create an account, we collect your name, email address, and password.</p>
          <p><strong>Employer information:</strong> Company name, website, location, and job posting details.</p>
          <p><strong>Candidate information:</strong> Name, email, phone (optional), location, resume, LinkedIn URL, skills, and work preferences. This information is used to build your candidate profile.</p>
          <p><strong>Usage data:</strong> We may collect information about how you interact with the Service, including pages visited, search queries, and actions taken.</p>
        </Section>

        <Section title="2. How We Use Your Information">
          <p>We use your information to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Provide and operate the Service</li>
            <li>Match candidates with relevant job listings</li>
            <li>Allow employers to search the candidate database</li>
            <li>Send transactional emails (job alerts, application confirmations, listing renewals)</li>
            <li>Process payments via Stripe</li>
            <li>Improve our Service and develop new features</li>
          </ul>
        </Section>

        <Section title="3. Candidate Privacy & Cloaking">
          <p>
            Candidate contact information (email, phone) is <strong>cloaked by default</strong>. Employers
            browsing the resume database can view your professional profile but cannot see your contact
            details unless they purchase a contact unlock.
          </p>
          <p>
            You may request removal of your profile at any time by emailing{' '}
            <a href="mailto:privacy@bessjobs.com" className="text-emerald-700 hover:underline">privacy@bessjobs.com</a>.
          </p>
        </Section>

        <Section title="4. Sharing Your Information">
          <p>We do not sell your personal information. We share information only in the following circumstances:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>With employers (unlocked only):</strong> When an employer purchases a contact unlock for your profile, your contact details are shared with that employer only.</li>
            <li><strong>Service providers:</strong> We use third-party services including Supabase (database/auth), Stripe (payments), Resend (email), and Vercel (hosting). Each operates under their own privacy policies.</li>
            <li><strong>Legal requirements:</strong> We may disclose information if required by law or to protect our legal rights.</li>
          </ul>
        </Section>

        <Section title="5. Data Retention">
          <p>
            We retain your information as long as your account is active. You may request deletion of your
            account and associated data at any time by contacting{' '}
            <a href="mailto:privacy@bessjobs.com" className="text-emerald-700 hover:underline">privacy@bessjobs.com</a>.
          </p>
        </Section>

        <Section title="6. Cookies">
          <p>
            We use essential cookies to manage authentication sessions. We do not use advertising or
            tracking cookies. You can control cookie settings through your browser.
          </p>
        </Section>

        <Section title="7. Security">
          <p>
            We implement industry-standard security measures including encrypted data transmission (HTTPS),
            secure password hashing, and role-based access controls. However, no method of transmission
            over the internet is 100% secure.
          </p>
        </Section>

        <Section title="8. Children's Privacy">
          <p>
            The Service is not directed to anyone under the age of 16. We do not knowingly collect
            personal information from children.
          </p>
        </Section>

        <Section title="9. Changes to This Policy">
          <p>
            We may update this Privacy Policy from time to time. We will notify you of significant
            changes by posting the new policy on this page with an updated date.
          </p>
        </Section>

        <Section title="10. Contact Us">
          <p>
            For privacy-related requests or questions, contact us at{' '}
            <a href="mailto:privacy@bessjobs.com" className="text-emerald-700 hover:underline">privacy@bessjobs.com</a>.
          </p>
        </Section>
      </div>
    </div>
  );
}
