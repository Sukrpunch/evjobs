import { MetadataRoute } from 'next';
import { createClient } from '@/lib/supabase/server';
import { ALL_ROLE_SLUGS } from '@/data/rolePages';
import { ALL_MARKET_SLUGS } from '@/data/marketPages';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://bessjobs.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();

  // Fetch active job slugs
  const { data: jobs } = await supabase
    .from('jobs')
    .select('slug, updated_at')
    .eq('status', 'active');

  // Fetch employer slugs
  const { data: employers } = await supabase
    .from('employers')
    .select('company_slug, updated_at');

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/jobs`, lastModified: new Date(), changeFrequency: 'hourly', priority: 0.9 },
    { url: `${BASE_URL}/employers`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/candidates`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/pricing`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE_URL}/privacy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/terms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
  ];

  const jobPages: MetadataRoute.Sitemap = (jobs ?? []).map((job) => ({
    url: `${BASE_URL}/jobs/${job.slug}`,
    lastModified: new Date(job.updated_at),
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const employerPages: MetadataRoute.Sitemap = (employers ?? []).map((e) => ({
    url: `${BASE_URL}/employers/${e.company_slug}`,
    lastModified: new Date(e.updated_at),
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  const rolePages: MetadataRoute.Sitemap = ALL_ROLE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const marketPages: MetadataRoute.Sitemap = ALL_MARKET_SLUGS.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...rolePages, ...marketPages, ...jobPages, ...employerPages];
}
