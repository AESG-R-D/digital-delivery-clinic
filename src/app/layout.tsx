import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Providers } from '@/components/providers';

// Use Inter font for the application
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'AESG Digital Delivery Clinic',
    template: '%s | AESG Digital Delivery Clinic',
  },
  description:
    'Central Digital Delivery support, enablement, automation, and knowledge-sharing hub for AESG employees.',
  keywords: [
    'AESG',
    'Digital Delivery',
    'BIM',
    'Support',
    'Automation',
    'Training',
    'Revit',
    'Navisworks',
    'ACC',
  ],
  authors: [{ name: 'AESG Digital Delivery Team' }],
  creator: 'AESG',
  robots: 'noindex, nofollow', // Internal application
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          inter.variable
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
