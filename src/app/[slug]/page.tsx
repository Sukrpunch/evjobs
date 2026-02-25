import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ROLE_PAGES, ALL_ROLE_SLUGS } from '@/data/rolePages';
import { MARKET_PAGES, ALL_MARKET_SLUGS } from '@/data/marketPages';
import { RolePageContent } from '@/components/seo/RolePageContent';
import { MarketPageContent } from '@/components/seo/MarketPageContent';

// Pre-render all known slugs at build time
export function generateStaticParams() {
  return [...ALL_ROLE_SLUGS, ...ALL_MARKET_SLUGS].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = ROLE_PAGES[slug] ?? MARKET_PAGES[slug];
  if (!page) return { title: 'Not Found' };

  return {
    title: page.title,
    description: page.metaDescription,
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: `https://bessjobs.com/${slug}`,
    },
  };
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const rolePage = ROLE_PAGES[slug];
  if (rolePage) return <RolePageContent page={rolePage} />;

  const marketPage = MARKET_PAGES[slug];
  if (marketPage) return <MarketPageContent page={marketPage} />;

  return notFound();
}
