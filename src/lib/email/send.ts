import { render } from '@react-email/components';
import { getResend, FROM, REPLY_TO } from './resend';
import { JobPostedEmail } from './templates/JobPostedEmail';
import { ListingExpiryEmail } from './templates/ListingExpiryEmail';
import { JobAlertEmail } from './templates/JobAlertEmail';
import { WelcomeEmployerEmail } from './templates/WelcomeEmployerEmail';
import { WelcomeCandidateEmail } from './templates/WelcomeCandidateEmail';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://bessjobs.com';

// ── Employer: Job posted confirmation ─────────────────────────────
export async function sendJobPostedEmail({
  to,
  jobTitle,
  companyName,
  jobSlug,
  expiresAt,
}: {
  to: string;
  jobTitle: string;
  companyName: string;
  jobSlug: string;
  expiresAt: string;
}) {
  const resend = getResend();
  const jobUrl = `${BASE_URL}/jobs/${jobSlug}`;
  const html = await render(JobPostedEmail({ jobTitle, companyName, jobUrl, expiresAt }));

  return resend.emails.send({
    from: FROM,
    replyTo: REPLY_TO,
    to,
    subject: `✅ Your job "${jobTitle}" is live on BESSjobs.com`,
    html,
  });
}

// ── Employer: Listing expiry warning ─────────────────────────────
export async function sendExpiryWarningEmail({
  to,
  jobTitle,
  companyName,
  jobId,
  daysLeft,
}: {
  to: string;
  jobTitle: string;
  companyName: string;
  jobId: string;
  daysLeft: number;
}) {
  const resend = getResend();
  const renewUrl = `${BASE_URL}/dashboard/employer/jobs/${jobId}`;
  const html = await render(ListingExpiryEmail({ jobTitle, companyName, daysLeft, renewUrl }));

  return resend.emails.send({
    from: FROM,
    replyTo: REPLY_TO,
    to,
    subject: `⏰ Your listing "${jobTitle}" expires in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}`,
    html,
  });
}

// ── Candidate: Job alert ───────────────────────────────────────────
export async function sendJobAlertEmail({
  to,
  recipientName,
  jobs,
  unsubscribeToken,
}: {
  to: string;
  recipientName?: string;
  jobs: Array<{ title: string; company: string; location?: string; work_mode: string; job_type: string; slug: string }>;
  unsubscribeToken: string;
}) {
  const resend = getResend();
  const unsubscribeUrl = `${BASE_URL}/alerts/unsubscribe?token=${unsubscribeToken}`;
  const jobsWithUrls = jobs.map((j) => ({ ...j, url: `${BASE_URL}/jobs/${j.slug}` }));
  const html = await render(JobAlertEmail({ recipientName, jobs: jobsWithUrls, unsubscribeUrl }));

  const subject = jobs.length === 1
    ? `New BESS job: ${jobs[0].title} at ${jobs[0].company}`
    : `⚡ ${jobs.length} new BESS jobs matching your preferences`;

  return resend.emails.send({
    from: FROM,
    replyTo: REPLY_TO,
    to,
    subject,
    html,
  });
}

// ── Welcome: Employer registration ───────────────────────────────
export async function sendWelcomeEmployerEmail({
  to,
  companyName,
}: {
  to: string;
  companyName: string;
}) {
  const resend = getResend();
  const dashboardUrl = `${BASE_URL}/dashboard/employer`;
  const postJobUrl = `${BASE_URL}/dashboard/employer/post`;
  const html = await render(WelcomeEmployerEmail({ companyName, dashboardUrl, postJobUrl }));

  return resend.emails.send({
    from: FROM,
    replyTo: REPLY_TO,
    to,
    subject: `Welcome to BESSjobs, ${companyName} ⚡`,
    html,
  });
}

// ── Welcome: Candidate registration ──────────────────────────────
export async function sendWelcomeCandidateEmail({
  to,
  name,
}: {
  to: string;
  name: string;
}) {
  const resend = getResend();
  const profileUrl = `${BASE_URL}/dashboard/candidate/profile`;
  const jobsUrl = `${BASE_URL}/jobs`;
  const html = await render(WelcomeCandidateEmail({ name, profileUrl, jobsUrl }));

  return resend.emails.send({
    from: FROM,
    replyTo: REPLY_TO,
    to,
    subject: `Welcome to BESSjobs ⚡ Your account is ready`,
    html,
  });
}

// ── Generic contact form forward ─────────────────────────────────
export async function sendContactEmail({
  fromName,
  fromEmail,
  subject,
  message,
}: {
  fromName: string;
  fromEmail: string;
  subject: string;
  message: string;
}) {
  const resend = getResend();

  return resend.emails.send({
    from: FROM,
    replyTo: fromEmail,
    to: 'hello@bessjobs.com',
    subject: `[Contact Form] ${subject}`,
    text: `From: ${fromName} <${fromEmail}>\n\n${message}`,
  });
}
