import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'BESSjobs.com Terms of Service.',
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

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900">Terms of Service</h1>
          <p className="text-slate-400 text-sm">Last updated: {LAST_UPDATED}</p>
        </div>

        <p className="text-slate-600 leading-relaxed">
          By accessing or using BESSjobs.com (the &quot;Service&quot;), you agree to be bound by these Terms of Service.
          If you do not agree, do not use the Service.
        </p>

        <Section title="1. The Service">
          <p>
            BESSjobs.com is a job board and talent platform for the Battery Energy Storage Systems (BESS) industry.
            We connect employers with candidates and provide tools for posting jobs, managing applications,
            and accessing a candidate database.
          </p>
        </Section>

        <Section title="2. User Accounts">
          <p>You must create an account to post jobs or submit a candidate profile. You are responsible for:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>All activity that occurs under your account</li>
            <li>Providing accurate and truthful information</li>
          </ul>
          <p>We reserve the right to suspend or terminate accounts that violate these Terms.</p>
        </Section>

        <Section title="3. Employer Responsibilities">
          <p>Employers agree to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Post only genuine, current job openings</li>
            <li>Not post the same role as multiple separate listings to artificially inflate presence</li>
            <li>Comply with all applicable employment laws and anti-discrimination regulations</li>
            <li>Use candidate contact information only for legitimate hiring purposes</li>
            <li>Not share or resell candidate contact information to third parties</li>
          </ul>
        </Section>

        <Section title="4. Candidate Responsibilities">
          <p>Candidates agree to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Provide accurate information in their profiles and resumes</li>
            <li>Not misrepresent qualifications, experience, or credentials</li>
          </ul>
        </Section>

        <Section title="5. Free Launch Period">
          <p>
            During our launch period, job postings and certain features are available at no cost. We reserve the
            right to end the free launch period at any time with reasonable notice. Pricing, when activated,
            will be as displayed on our Pricing page.
          </p>
        </Section>

        <Section title="6. Payments">
          <p>
            Paid features are processed via Stripe. All charges are in USD. Subscriptions are month-to-month
            and may be cancelled at any time. We do not offer refunds for partial subscription periods.
          </p>
        </Section>

        <Section title="7. Prohibited Conduct">
          <p>You may not:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Scrape, crawl, or harvest data from the Service without permission</li>
            <li>Attempt to reverse-engineer or gain unauthorized access to the platform</li>
            <li>Post spam, misleading listings, or illegal content</li>
            <li>Use the Service for any purpose that violates applicable law</li>
          </ul>
        </Section>

        <Section title="8. Intellectual Property">
          <p>
            All content, trademarks, and technology on BESSjobs.com are owned by or licensed to us.
            User-submitted content (job listings, profiles) remains the property of the submitter,
            but you grant us a license to display it on the Service.
          </p>
        </Section>

        <Section title="9. Disclaimers">
          <p>
            The Service is provided &quot;as is.&quot; We do not guarantee the accuracy of job listings, candidate
            information, or that the Service will be uninterrupted. We are not responsible for hiring
            decisions made based on information found on the platform.
          </p>
        </Section>

        <Section title="10. Limitation of Liability">
          <p>
            To the fullest extent permitted by law, BESSjobs.com shall not be liable for any indirect,
            incidental, or consequential damages arising from your use of the Service.
          </p>
        </Section>

        <Section title="11. Changes to Terms">
          <p>
            We may update these Terms at any time. Continued use of the Service after changes constitutes
            acceptance of the new Terms.
          </p>
        </Section>

        <Section title="12. Contact">
          <p>
            Questions about these Terms? Email us at{' '}
            <a href="mailto:legal@bessjobs.com" className="text-emerald-700 hover:underline">legal@bessjobs.com</a>.
          </p>
        </Section>
      </div>
    </div>
  );
}
