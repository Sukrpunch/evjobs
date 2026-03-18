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
    default: 'evjobs.ai — electric vehicle Jobs',
    template: '%s | evjobs.ai',
  },
  description:
    'The #1 job board for the electric vehicle Systems (BESS) industry. Find EV engineers, project managers, commissioning specialists, and more.',
  keywords: [
    'EV jobs',
    'electric vehicle jobs',
    'energy storage careers',
    'EV engineer',
    'battery storage project manager',
    'grid storage jobs',
    'renewable energy jobs',
  ],
  openGraph: {
    title: 'evjobs.ai — electric vehicle Jobs',
    description: 'The #1 job board for the EV industry.',
    url: 'https://evjobs.ai',
    siteName: 'evjobs.ai',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'evjobs.ai — electric vehicle Jobs',
    description: 'The #1 job board for the EV industry.',
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://evjobs.ai'),
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'EVjobs.ai',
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
        <meta name="theme-color" content="#2563eb" />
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
