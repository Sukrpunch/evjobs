import {
  Body, Button, Container, Head, Heading, Hr, Html,
  Preview, Section, Text, Tailwind,
} from '@react-email/components';

interface Props {
  jobTitle: string;
  companyName: string;
  jobUrl: string;
  expiresAt: string;
}

export function JobPostedEmail({ jobTitle, companyName, jobUrl, expiresAt }: Props) {
  const expiry = new Date(expiresAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <Html>
      <Head />
      <Preview>Your job "{jobTitle}" is now live on BESSjobs.com</Preview>
      <Tailwind>
        <Body className="bg-slate-50 font-sans">
          <Container className="max-w-xl mx-auto py-10 px-4">

            {/* Logo */}
            <Text className="text-xl font-bold text-slate-900 mb-6">
              BESS<span style={{ color: '#059669' }}>jobs</span>.com
            </Text>

            <Section className="bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
              <Heading className="text-2xl font-bold text-slate-900 m-0">
                Your job is live! ⚡
              </Heading>

              <Text className="text-slate-600 mt-3">
                <strong>{jobTitle}</strong> at <strong>{companyName}</strong> is now
                live on BESSjobs.com and visible to BESS candidates.
              </Text>

              <Text className="text-slate-500 text-sm">
                Your listing will automatically expire on <strong>{expiry}</strong>.
                You can renew, edit, or close it anytime from your dashboard.
              </Text>

              <Button
                href={jobUrl}
                className="bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl text-sm block text-center mt-4"
              >
                View Live Listing →
              </Button>
            </Section>

            <Hr className="border-slate-200 my-6" />
            <Text className="text-xs text-slate-400 text-center">
              BESSjobs.com · The #1 job board for the BESS industry<br />
              <a href="https://bessjobs.com/dashboard/employer" style={{ color: '#059669' }}>
                Manage your listings
              </a>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
