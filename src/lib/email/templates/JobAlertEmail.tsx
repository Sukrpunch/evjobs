import {
  Body, Button, Container, Head, Heading, Hr, Html,
  Preview, Section, Text, Row, Column, Tailwind,
} from '@react-email/components';

interface JobSummary {
  title: string;
  company: string;
  location?: string;
  work_mode: string;
  job_type: string;
  url: string;
}

interface Props {
  recipientName?: string;
  jobs: JobSummary[];
  unsubscribeUrl: string;
}

export function JobAlertEmail({ recipientName, jobs, unsubscribeUrl }: Props) {
  const preview = jobs.length === 1
    ? `New BESS job: ${jobs[0].title} at ${jobs[0].company}`
    : `${jobs.length} new BESS jobs matching your preferences`;

  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Tailwind>
        <Body className="bg-slate-50 font-sans">
          <Container className="max-w-xl mx-auto py-10 px-4">
            <Text className="text-xl font-bold text-slate-900 mb-6">
              BESS<span style={{ color: '#059669' }}>jobs</span>.com
            </Text>

            <Section className="bg-white rounded-2xl border border-slate-200 p-8">
              <Heading className="text-2xl font-bold text-slate-900 m-0">
                {`${jobs.length} New Job${jobs.length !== 1 ? 's' : ''} for You ⚡`}
              </Heading>

              <Text className="text-slate-500 mt-2 text-sm">
                {`${recipientName ? `Hi ${recipientName}, new` : 'New'} BESS opportunities matching your preferences just went live.`}
              </Text>

              {jobs.map((job, i) => (
                <Section key={i} className="mt-5 border border-slate-100 rounded-xl p-4">
                  <Row>
                    <Column>
                      <Text className="font-bold text-slate-900 m-0 text-base">{job.title}</Text>
                      <Text className="text-slate-500 text-sm m-0 mt-1">{job.company}</Text>
                      <Text className="text-slate-400 text-xs m-0 mt-1 capitalize">
                        {job.work_mode} · {job.job_type}{job.location ? ` · ${job.location}` : ''}
                      </Text>
                    </Column>
                  </Row>
                  <Button
                    href={job.url}
                    className="bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-lg mt-3 inline-block"
                  >
                    View Job →
                  </Button>
                </Section>
              ))}

              <Button
                href="https://bessjobs.com/jobs"
                className="border border-slate-300 text-slate-700 font-medium px-5 py-2.5 rounded-xl text-sm block text-center mt-6"
              >
                Browse All BESS Jobs
              </Button>
            </Section>

            <Hr className="border-slate-200 my-6" />
            <Text className="text-xs text-slate-400 text-center">
              You&apos;re receiving this because you signed up for BESS job alerts.<br />
              <a href={unsubscribeUrl} style={{ color: '#94a3b8' }}>Unsubscribe</a>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
