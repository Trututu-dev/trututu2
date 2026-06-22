import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { PageTransition } from '@/components/ui/PageTransition';

export const metadata: Metadata = {
  title: 'TRUTUTU Studio — We Build Digital Products That Move Business Forward',
  description:
    'Premium product studio specializing in Websites, Mobile Apps, AI Systems, SaaS Platforms, VR Experiences and Custom Software. We build digital products that move business forward.',
  keywords: [
    'product studio', 'web development', 'AI systems', 'mobile apps',
    'SaaS development', 'VR experiences', 'custom software', 'TRUTUTU'
  ],
  authors: [{ name: 'TRUTUTU Studio' }],
  creator: 'TRUTUTU Studio',
  openGraph: {
    title: 'TRUTUTU Studio',
    description: 'We Build Digital Products That Move Business Forward.',
    type: 'website',
    locale: 'en_US',
    siteName: 'TRUTUTU Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TRUTUTU Studio',
    description: 'We Build Digital Products That Move Business Forward.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050505',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SmoothScroll>
          <CustomCursor />
          <PageTransition>
            <Navigation />
            <main>{children}</main>
            <Footer />
          </PageTransition>
        </SmoothScroll>
      </body>
    </html>
  );
}
