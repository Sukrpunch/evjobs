import {
  Body, Button, Container, Head, Heading, Hr, Html,
  Preview, Section, Text, Img,
} from '@react-email/components';
import * as React from 'react';

interface Props {
  companyName: string;
  dashboardUrl: string;
  postJobUrl: string;
}

export function WelcomeEmployerEmail({ companyName, dashboardUrl, postJobUrl }: Props) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to BESSjobs — your company profile is live.</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Heading style={logo}>⚡ BESSjobs</Heading>
          </Section>

          {/* Main */}
          <Section style={main}>
            <Heading style={h1}>Welcome to BESSjobs, {companyName}!</Heading>
            <Text style={p}>
              Your employer account is set up and your company profile is live on the
              BESS industry's dedicated job board.
            </Text>
            <Text style={p}>
              During our free launch period (through July 4, 2026), all job postings
              are completely free. No credit card required.
            </Text>

            <Section style={stepsBox}>
              <Text style={stepsTitle}>Here's how to get started:</Text>
              <Text style={step}><strong>1.</strong> Complete your company profile — add your logo, website, and description so candidates know who you are.</Text>
              <Text style={step}><strong>2.</strong> Post your first job — it takes about 2 minutes and goes live instantly.</Text>
              <Text style={step}><strong>3.</strong> Browse our resume database — search BESS-qualified candidates and unlock their contact info.</Text>
            </Section>

            <Button style={btn} href={postJobUrl}>
              Post Your First Job — Free
            </Button>

            <Text style={{ ...p, marginTop: '24px' }}>
              Or head to your{' '}
              <a href={dashboardUrl} style={link}>employer dashboard</a>
              {' '}to explore everything.
            </Text>

            <Hr style={hr} />

            <Text style={footer}>
              BESSjobs is built specifically for the Battery Energy Storage industry —
              founded by BESS veterans who know how hard it is to find qualified talent.
              We're here to change that.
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
  margin: '0 0 8px',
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
