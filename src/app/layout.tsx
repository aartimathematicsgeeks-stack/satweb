import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import 'katex/dist/katex.min.css';
import './globals.css';
import { Providers } from '@/components/providers';
import { HOME_TITLE } from '@/features/public/metadata';
import { brand } from '@/lib/config';
import { siteOrigin } from '@/lib/site-url';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  // Canonical www origin in production (see canonicalOrigin) — used for canonical/OG URLs.
  metadataBase: new URL(siteOrigin),
  title: {
    default: HOME_TITLE,
    template: `%s · ${brand.productName}`,
  },
  description: `${brand.tagline} Every wrong answer diagnosed and retested until it is fixed, with skill lessons, timed practice and full-length Digital SAT mock tests.`,
  applicationName: brand.productName,
  openGraph: { siteName: brand.productName, type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  // Search Console / Bing Webmaster Tools ownership tokens (optional; DNS verification also works).
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
};

export const viewport: Viewport = { themeColor: '#0E7490', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
