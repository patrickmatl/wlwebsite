import { Space_Grotesk, Syne } from 'next/font/google';
import './globals.css';
import { Metadata } from 'next';
import { sharedViewport } from './shared-metadata';
import ClientRootWrapper from '@/components/ClientRootWrapper';
import { IN_PERSON_AREAS, WEB_DESIGN_AREAS } from '@/data/area-pages';
import Breadcrumb from '@/components/Navigation/Breadcrumb';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import PageMetaJsonLd from '@/components/PageMetaJsonLd';
import DeferredUI from '@/components/DeferredUI';
import RelatedGuides from '@/components/RelatedGuides';
import { BUSINESS, LOCAL_BUSINESS } from '@/data/business';

// Configure fonts
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

/**
 * IMPORTANT: do NOT add `alternates.canonical` here.
 *
 * A canonical URL set in the root layout is inherited by every page that does
 * not define its own `alternates`. This layout used to set
 * `canonical: 'https://wlcreationx.co.za'`, which told Google that almost
 * every page on the site was a duplicate of the homepage — a plausible
 * contributor to the site-wide ranking collapse. Canonicals belong on each
 * page/layout, pointing at that page's own URL.
 */
export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: {
    default: 'Graphic Design Company in Pretoria | WL CreationX',
    template: '%s | WL CreationX',
  },
  description:
    'WL CreationX is a Pretoria graphic design company offering branding, logo design, web design, videography, photography and digital marketing for clients across South Africa.',
  applicationName: 'WL CreationX',
  // One manifest link on every page. The layout used to add its own <link> as well, so the
  // homepage (which sets this key itself) carried two.
  manifest: '/site.webmanifest',
  openGraph: {
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'WL CreationX — Graphic Design Company in Pretoria',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = sharedViewport;

// Site-wide entity data: one consistent LocalBusiness/Organization node,
// server-rendered so every crawler (including AI crawlers that don't run JS)
// sees it on every page.
const organizationJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  ...LOCAL_BUSINESS,
  description:
    'WL CreationX is a graphic design company in Pretoria, South Africa, providing branding, logo design, web design, packaging design, videography, photography and digital marketing services since 2013.',
});

// The WebSite entity. Google uses it for the site name shown in results, and
// AI answer engines use it to tie pages back to one publisher. Page-level
// schema points at this @id through isPartOf.
const websiteJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BUSINESS.url}/#website`,
  url: BUSINESS.url,
  name: BUSINESS.name,
  alternateName: 'WL CreationX Graphic Design',
  inLanguage: 'en-ZA',
  publisher: { '@id': `${BUSINESS.url}/#business` },
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA" className={`${spaceGrotesk.variable} ${syne.variable}`} suppressHydrationWarning>
      {/* Next adds the charset and the manifest link itself. A second <meta charSet> here was
          printed on every page, and the fonts are self-hosted by next/font, so they need no
          preconnect to Google. */}
      <head>
        <meta name="google-site-verification" content="jc8_wF_WjX96VJLj227cbJCEpeseZ-k9U7XSupr4QMw" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="bg-black text-white font-space-grotesk" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: websiteJsonLd }}
        />
        <ClientRootWrapper areaLinks={[...IN_PERSON_AREAS, ...WEB_DESIGN_AREAS.filter((a) => a.coverage === 'in-person')].map((a) => ({ href: `/${a.slug}`, label: a.linkLabel }))}>
          <BreadcrumbJsonLd />
          <PageMetaJsonLd />
          <main className="flex min-h-[100svh] flex-col bg-[#0A0A0A] text-white">
            {/* No Suspense here: a boundary around every page lets the shell
                stream before the page runs, so notFound() can no longer set a
                404 status and Google sees missing URLs as 200 "soft 404s". */}
            {children}
            <RelatedGuides />
          </main>
          {/** Render breadcrumb after main to keep hero first in DOM */}
          <Breadcrumb />
          <DeferredUI />
        </ClientRootWrapper>
      </body>
    </html>
  );
}
