import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'FixNest: maintenance requests, sorted', template: '%s | FixNest' },
  description: SITE.description,
  applicationName: 'FixNest',
  keywords: ['property maintenance app', 'maintenance request software', 'landlord repair tracking', 'property manager app', 'tenant maintenance requests'],
  openGraph: {
    title: 'FixNest: repairs sorted, not lost in chat.',
    description: SITE.description,
    type: 'website',
    siteName: 'FixNest',
  },
  twitter: { card: 'summary_large_image', title: 'FixNest: maintenance requests, sorted', description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#07110d',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
