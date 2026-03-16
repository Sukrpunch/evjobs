import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LaunchBanner } from '@/components/layout/LaunchBanner';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'BESSjobs.com — Battery Energy Storage Jobs',
    template: '%s | BESSjobs.com',
  },
  description:
    'The #1 job board for the Battery Energy Storage Systems (BESS) industry. Find BESS engineers, project managers, commissioning specialists, and more.',
  keywords: [
    'BESS jobs',
    'battery energy storage jobs',
    'energy storage careers',
    'BESS engineer',
    'battery storage project manager',
    'grid storage jobs',
    'renewable energy jobs',
  ],
  openGraph: {
    title: 'BESSjobs.com — Battery Energy Storage Jobs',
    description: 'The #1 job board for the BESS industry.',
    url: 'https://bessjobs.com',
    siteName: 'BESSjobs.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BESSjobs.com — Battery Energy Storage Jobs',
    description: 'The #1 job board for the BESS industry.',
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://bessjobs.com'),
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'BESSjobs',
  },
  icons: {
    icon: [
      { url: '/icons/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <head>
        <meta name="theme-color" content="#059669" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <LaunchBanner />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
