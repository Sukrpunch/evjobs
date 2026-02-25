import type { Job } from '@/types';

interface Props {
  job: Job;
}

/**
 * Google JobPosting schema (JSON-LD)
 * Enables rich results in Google Search — job title, company, salary, location.
 * https://developers.google.com/search/docs/appearance/structured-data/job-posting
 */
export function JobStructuredData({ job }: Props) {
  const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://bessjobs.com';

  const employmentTypeMap: Record<string, string> = {
    'full-time': 'FULL_TIME',
    'part-time': 'PART_TIME',
    contract: 'CONTRACTOR',
    consulting: 'CONTRACTOR',
  };

  const schema = {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    identifier: {
      '@type': 'PropertyValue',
      name: job.employer?.company_name,
      value: job.id,
    },
    datePosted: job.created_at,
    validThrough: job.expires_at,
    employmentType: employmentTypeMap[job.job_type] ?? 'OTHER',
    hiringOrganization: {
      '@type': 'Organization',
      name: job.employer?.company_name,
      sameAs: job.employer?.website ?? undefined,
      logo: job.employer?.logo_url ?? undefined,
    },
    jobLocation:
      job.work_mode === 'remote'
        ? { '@type': 'Place', address: { '@type': 'PostalAddress', addressCountry: 'US' } }
        : {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: job.location ?? '',
              addressCountry: 'US',
            },
          },
    applicantLocationRequirements:
      job.work_mode === 'remote'
        ? { '@type': 'Country', name: 'United States' }
        : undefined,
    jobLocationType: job.work_mode === 'remote' ? 'TELECOMMUTE' : undefined,
    baseSalary:
      job.salary_min || job.salary_max
        ? {
            '@type': 'MonetaryAmount',
            currency: job.salary_currency ?? 'USD',
            value: {
              '@type': 'QuantitativeValue',
              minValue: job.salary_min ?? undefined,
              maxValue: job.salary_max ?? undefined,
              unitText: 'YEAR',
            },
          }
        : undefined,
    url: `${BASE_URL}/jobs/${job.slug}`,
    directApply: !!(job.apply_url || job.apply_email),
  };

  // Strip undefined values for clean JSON
  const cleanSchema = JSON.parse(JSON.stringify(schema));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(cleanSchema) }}
    />
  );
}
