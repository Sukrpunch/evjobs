import {
  Body, Button, Container, Head, Heading, Hr, Html,
  Preview, Section, Text, Tailwind,
} from '@react-email/components';

interface Props {
  jobTitle: string;
  companyName: string;
  daysLeft: number;
  renewUrl: string;
}

export function ListingExpiryEmail({ jobTitle, companyName, daysLeft, renewUrl }: Props) {
  return (
    <Html>
      <Head />
      <Preview>{`Your listing "${jobTitle}" expires in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}`}</Preview>
      <Tailwind>
        <Body className="bg-slate-50 font-sans">
          <Container className="max-w-xl mx-auto py-10 px-4">
            <Text className="text-xl font-bold text-slate-900 mb-6">
              BESS<span style={{ color: '#059669' }}>jobs</span>.com
            </Text>

            <Section className="bg-white rounded-2xl border border-orange-200 p-8">
              <Heading className="text-2xl font-bold text-slate-900 m-0">
                ⏰ Listing expiring soon
              </Heading>

              <Text className="text-slate-600 mt-3">
                {`Your job listing "${jobTitle}" at ${companyName} will expire in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}.`}
              </Text>

              <Text className="text-slate-500 text-sm">
                Once expired, candidates will no longer be able to find or apply to this role.
                Renew it in one click to keep it active for another 30 days.
              </Text>

              <Button
                href={renewUrl}
                className="bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl text-sm block text-center mt-4"
              >
                Renew Listing →
              </Button>

              <Text className="text-xs text-slate-400 mt-4">
                Free during our launch period — no payment required.
              </Text>
            </Section>

            <Hr className="border-slate-200 my-6" />
            <Text className="text-xs text-slate-400 text-center">
              BESSjobs.com · <a href="https://bessjobs.com/dashboard/employer" style={{ color: '#059669' }}>Dashboard</a>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
