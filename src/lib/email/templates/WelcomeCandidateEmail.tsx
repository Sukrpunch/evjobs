import {
  Body, Button, Container, Head, Heading, Hr, Html,
  Preview, Section, Text,
} from '@react-email/components';
import * as React from 'react';

interface Props {
  name: string;
  profileUrl: string;
  jobsUrl: string;
}

export function WelcomeCandidateEmail({ name, profileUrl, jobsUrl }: Props) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to BESSjobs — your account is ready.</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Heading style={logo}>⚡ BESSjobs</Heading>
          </Section>

          {/* Main */}
          <Section style={main}>
            <Heading style={h1}>Welcome to BESSjobs, {name}!</Heading>
            <Text style={p}>
              Your candidate account is live. BESSjobs is the BESS industry's dedicated
              job board — built for professionals like you who want to find roles in
              battery energy storage without wading through irrelevant listings.
            </Text>

            <Section style={stepsBox}>
              <Text style={stepsTitle}>Get the most out of your profile:</Text>
              <Text style={step}><strong>1. Complete your profile</strong> — add your experience, skills, and upload your resume. The more complete your profile, the more likely employers will find you.</Text>
              <Text style={step}><strong>2. Your contact info stays private</strong> — employers can see your profile but your email and phone are only shared when they pay to unlock your profile. You're in control.</Text>
              <Text style={step}><strong>3. Set job alerts</strong> — get notified by email when new BESS roles matching your preferences are posted.</Text>
              <Text style={step}><strong>4. Browse open roles</strong> — apply directly to BESS jobs posted by leading companies in the industry.</Text>
            </Section>

            <Button style={btn} href={profileUrl}>
              Complete My Profile
            </Button>

            <Text style={{ ...p, marginTop: '20px' }}>
              Or{' '}
              <a href={jobsUrl} style={link}>browse open BESS jobs</a>
              {' '}right now.
            </Text>

            <Hr style={hr} />

            <Text style={footer}>
              BESSjobs is free for candidates — always. We only charge employers
              to post jobs and unlock candidate profiles.
            </Text>
            <Text style={footer}>
              Questions? Reply to this email or reach us at{' '}
              <a href="mailto:hello@bessjobs.com" style={link}>hello@bessjobs.com</a>
            </Text>
            <Text style={footer}>
              <a href="https://bessjobs.com" style={link}>bessjobs.com</a>
              {' '}· The BESS Industry Job Board
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const body: React.CSSProperties = {
  backgroundColor: '#f8fafc',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
};
const container: React.CSSProperties = {
  maxWidth: '560px',
  margin: '0 auto',
  padding: '40px 20px',
};
const header: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '32px',
};
const logo: React.CSSProperties = {
  color: '#059669',
  fontSize: '24px',
  fontWeight: '800',
  margin: '0',
};
const main: React.CSSProperties = {
  backgroundColor: '#ffffff',
  borderRadius: '12px',
  padding: '40px',
  border: '1px solid #e2e8f0',
};
const h1: React.CSSProperties = {
  color: '#0f172a',
  fontSize: '22px',
  fontWeight: '700',
  margin: '0 0 20px',
  lineHeight: '1.3',
};
const p: React.CSSProperties = {
  color: '#475569',
  fontSize: '15px',
  lineHeight: '1.6',
  margin: '0 0 16px',
};
const stepsBox: React.CSSProperties = {
  backgroundColor: '#f0fdf4',
  borderRadius: '8px',
  padding: '20px 24px',
  margin: '24px 0',
  border: '1px solid #bbf7d0',
};
const stepsTitle: React.CSSProperties = {
  color: '#065f46',
  fontSize: '13px',
  fontWeight: '700',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  margin: '0 0 12px',
};
const step: React.CSSProperties = {
  color: '#1e293b',
  fontSize: '14px',
  lineHeight: '1.6',
  margin: '0 0 10px',
};
const btn: React.CSSProperties = {
  backgroundColor: '#059669',
  color: '#ffffff',
  borderRadius: '8px',
  padding: '14px 28px',
  fontSize: '15px',
  fontWeight: '600',
  textDecoration: 'none',
  display: 'inline-block',
  marginTop: '8px',
};
const hr: React.CSSProperties = {
  borderColor: '#e2e8f0',
  margin: '28px 0',
};
const footer: React.CSSProperties = {
  color: '#94a3b8',
  fontSize: '13px',
  lineHeight: '1.5',
  margin: '0 0 8px',
};
const link: React.CSSProperties = {
  color: '#059669',
  textDecoration: 'underline',
};
