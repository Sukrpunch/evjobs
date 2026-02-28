import {
  Body, Button, Container, Head, Heading, Hr, Html,
  Preview, Section, Text, Tailwind,
} from '@react-email/components';

interface Props {
  companyName: string;
  companySlug: string;
  followerCount: number;   // total followers so far
  newFollowerName?: string;
  claimUrl: string;
}

export function CandidateFollowAlertEmail({
  companyName,
  companySlug,
  followerCount,
  newFollowerName,
  claimUrl,
}: Props) {
  const preview = `A BESS professional is following ${companyName} on BESSjobs.com`;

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

              {/* Alert icon */}
              <Text className="text-4xl text-center m-0">🔔</Text>

              <Heading className="text-2xl font-bold text-slate-900 text-center mt-2">
                A BESS professional wants to work at {companyName}
              </Heading>

              <Text className="text-slate-600 mt-4">
                {newFollowerName
                  ? <><strong>{newFollowerName}</strong> just followed <strong>{companyName}</strong> on BESSjobs.com and asked to be notified when you post new roles.</>
                  : <>A BESS professional just followed <strong>{companyName}</strong> on BESSjobs.com and asked to be notified when you post new roles.</>
                }
              </Text>

              {followerCount > 1 && (
                <Section className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mt-2">
                  <Text className="text-emerald-800 text-sm font-semibold m-0">
                    ⚡ {followerCount} BESS professionals are now following {companyName} — all waiting for your next job post.
                  </Text>
                </Section>
              )}

              <Text className="text-slate-600 mt-4">
                These are active candidates — people specifically in the BESS industry
                who chose to follow <em>your company</em> by name. They&apos;re not browsing
                LinkedIn. They want to work for you.
              </Text>

              <Text className="text-slate-600">
                Claim your free profile and post your open roles. Your followers get
                notified immediately — and you get <strong>3 free job postings</strong> to start.
              </Text>

              <Button
                href={claimUrl}
                className="bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl text-sm block text-center mt-6"
              >
                Claim Your Profile &amp; Reach These Candidates →
              </Button>

              <Text className="text-slate-400 text-xs text-center mt-4">
                No credit card required. Takes under 2 minutes.
              </Text>
            </Section>

            <Hr className="border-slate-200 my-6" />

            <Text className="text-xs text-slate-400 text-center">
              BESSjobs.com · The #1 job board for the BESS industry<br />
              View your profile at{' '}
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
