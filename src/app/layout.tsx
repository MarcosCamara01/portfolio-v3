import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { IBM_Plex_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import { ThemeProvider } from 'next-themes';
import { Analytics } from '@vercel/analytics/react';
import { SiteHeader } from '@/components/common/site-header';
import { SiteFooter } from '@/components/common/site-footer';
import { RevealObserver } from '@/components/common/reveal-observer';
import { KeyboardMode } from '@/components/common/keyboard-mode';
import { SITE_NAME, SITE_URL, X_HANDLE } from '@/lib/site';

import './globals.css';

// Self-hosted subset instances of Google Fonts (OFL), cut as src/app/fonts/README.md
// describes. Archivo keeps its `wdth` axis because SplitTitle animates it.
const display = localFont({
  src: './fonts/archivo-black-wdth.woff2',
  variable: '--font-display',
  weight: '900',
  declarations: [{ prop: 'font-stretch', value: '62% 100%' }],
});

const sans = localFont({
  src: './fonts/work-sans.woff2',
  variable: '--font-sans',
  weight: '400 700',
});

// Only article bodies use it, so it is not preloaded on every page.
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: 'Marcos Cámara · Full-Stack Engineer (Next.js & AI Agents)',
    template: '%s · Marcos Cámara',
  },
  description:
    'Marcos Cámara, full-stack engineer at Togga. I check AI launches against their own docs and benchmarks, and write technical guides on Next.js performance.',
  // Relative values resolve per route against metadataBase, so every page gets its
  // own canonical and og:url, and inherits its own title/description into og/twitter.
  alternates: { canonical: './' },
  openGraph: {
    url: './',
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    site: X_HANDLE,
    creator: X_HANDLE,
  },
  metadataBase: new URL(SITE_URL),
  verification: {
    google: 'JP9dF6AuflPED47o1vOkuqAl3QCSugCzAxL275iwcSQ',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f2f0' },
    { media: '(prefers-color-scheme: dark)', color: '#0e0e0d' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // Next only turns smooth scrolling off for route changes when this attribute says
      // it is on; in-page anchors still glide, and reduced motion never does.
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${mono.variable} motion-safe:scroll-smooth`}
    >
      <body>
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <div className="mx-auto flex min-h-dvh w-full max-w-[704px] flex-col px-4 pt-4 md:pt-8">
            <SiteHeader />

            <main className="flex-1">{children}</main>

            <SiteFooter />
          </div>
        </ThemeProvider>
        <RevealObserver />
        <KeyboardMode />
        {/* The insights script only exists on Vercel deployments. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
