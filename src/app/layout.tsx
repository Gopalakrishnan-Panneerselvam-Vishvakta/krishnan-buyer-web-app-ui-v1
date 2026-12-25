import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { ConditionalSiteLayout } from '@/components/layout/ConditionalSiteLayout';
import { getRootMetadata } from '@/lib/seo/metadata';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  return getRootMetadata();
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} min-h-screen antialiased`}>
        <ConditionalSiteLayout>{children}</ConditionalSiteLayout>
      </body>
    </html>
  );
}
