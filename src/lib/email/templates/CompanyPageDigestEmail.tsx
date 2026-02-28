import {
  Body, Button, Container, Head, Heading, Hr, Html,
  Preview, Section, Text, Tailwind, Row, Column,
} from '@react-email/components';

interface Props {
  companyName: string;
  companySlug: string;
  period: string;           // e.g. "February 2026"
  viewCount: number;
  followCount: number;
  openJobCount: number;
  claimUrl: string;
}

export function CompanyPageDigestEmail({
  companyName,
  companySlug,
  period,
  viewCount,
  followCount,
  openJobCount,
  claimUrl,
}: Props) {
  const preview = `${companyName}'s BESSjobs profile had ${viewCount} views in ${period}`;

  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Tailwind>
        <Body className="bg-slate-50 font-sans">
          <Container className="max-w-xl mx-auto py-10 px-4">

            {/* Logo */}
            <Text className="text-xl font-bold text-slate-900 mb-1">
              BESS<span style={{ color: '#059669' }}>jobs</span>.com
            </Text>
            <Text className="text-xs text-slate-400 mt-0 mb-8">
              The #1 Job Board for the BESS Industry
            </Text>

            <Section className="bg-white rounded-2xl border border-slate-200 p-8">
              <Heading className="text-2xl font-bold text-slate-900 m-0">
                Your BESSjobs profile is getting attention 👀
              </Heading>

              <Text className="text-slate-600 mt-4">
                Here&apos;s how <strong>{companyName}</strong>&apos;s profile performed
                on BESSjobs.com in <strong>{period}</strong>:
              </Text>

              {/* Stats */}
              <Section className="bg-slate-50 rounded-xl border border-slate-200 p-6 mt-4">
                <Row>
                  <Column className="text-center pr-4">
                    <Text className="text-4xl font-extrabold text-emerald-600 m-0">
                      {viewCount}
                    </Text>
                    <Text className="text-xs text-slate-500 mt-1 m-0">
                      Profile Views
                    </Text>
                  </Column>
                  <Column className="text-center px-4" style={{ borderLeft: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0' }}>
                    <Text className="text-4xl font-extrabold text-emerald-600 m-0">
                      {followCount}
                    </Text>
                    <Text className="text-xs text-slate-500 mt-1 m-0">
                      Candidates Following
                    </Text>
                  </Column>
                  <Column className="text-center pl-4">
                    <Text className="text-4xl font-extrabold text-slate-400 m-0">
                      {openJobCount}
                    </Text>
                    <Text className="text-xs text-slate-500 mt-1 m-0">
                      Open Listings
                    </Text>
                  </Column>
                </Row>
              </Section>

              <Text className="text-slate-600 mt-6">
                {followCount > 0
                  ? `${followCount} BESS professional${followCount === 1 ? ' has' : 's have'} followed your company and will be notified the moment you post a job. They're waiting.`
                  : `${viewCount} BESS professionals visited your profile last month. Give them something to apply to.`
                }
              </Text>

              {openJobCount === 0 && (
                <Section className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-2">
                  <Text className="text-amber-800 text-sm font-semibold m-0">
                    ⚠️ You have no active listings — candidates who visit your page
                    see competitor jobs instead.
                  </Text>
                </Section>
              )}

              <Text className="text-slate-600 mt-4">
                Claim your profile to post your open roles, reach this audience directly,
                and get <strong>3 free job postings</strong> to start — no credit card required.
              </Text>

              <Button
                href={claimUrl}
                className="bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl text-sm block text-center mt-6"
              >
                Claim {companyName}&apos;s Profile — Free →
              </Button>

              <Text className="text-slate-400 text-xs text-center mt-4">
                Takes less than 2 minutes. No credit card required.
              </Text>
            </Section>

            <Hr className="border-slate-200 my-6" />

            <Text className="text-xs text-slate-400 text-center">
              BESSjobs.com · The #1 job board for the BESS industry<br />
              You&apos;re receiving this because <strong>{companyName}</strong> has an unclaimed
              profile at{' '}
              <a href={`https://bessjobs.com/employers/${companySlug}`} style={{ color: '#059669' }}>
                bessjobs.com/employers/{companySlug}
              </a>
              <br />
              <a href={`https://bessjobs.com/unsubscribe?slug=${companySlug}`} style={{ color: '#94a3b8' }}>
                Unsubscribe from company profile updates
              </a>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
