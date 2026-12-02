import { Metadata } from 'next';
import HomeContent from '@/components/HomeContent';
import { homeFaqs } from '@/data/homeFaqs';
import { generateFAQSchema } from '@/lib/schema';
import { BUSINESS } from '@/data/business';

// The title and description below are written for "graphic design company
// pretoria". Every other head term has its own page (web design, logo design,
// branding, videography, photography), so the keywords list only the
// homepage's own terms. No offer or turnaround claim in the description:
// nothing in the repo supports one.
const TITLE = 'Graphic Design Company in Pretoria | WL CreationX';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description:
    'Graphic design company in Pretoria, in business since 2013. Logo design, branding, websites, video and photography from one studio, with published prices.',
  keywords: [
    'graphic design company pretoria',
    'graphic design agency pretoria',
    'creative agency pretoria',
  ],
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://wlcreationx.co.za',
  },
  openGraph: {
    title: TITLE,
    description:
      'Graphic design company in Pretoria offering branding, logo design, websites, video and photography from one studio. In business since 2013.',
    url: 'https://wlcreationx.co.za',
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
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description:
      'Graphic design company in Pretoria offering branding, logo design, websites, video and photography.',
    images: ['/images/og-image.jpg'],
  },
  category: 'Graphic Design & Creative Services',
  publisher: BUSINESS.name,
};

export default function Home() {
  return (
    <>
      {/* FAQPage JSON-LD aligned with visible compact FAQ */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: generateFAQSchema(homeFaqs) }} />
      {/* LocalBusiness JSON-LD is emitted once, sitewide, from the root layout (single @id) */}
      {/* HomeContent has its own page wrapper (background, text colour, overflow). */}
      <HomeContent />
    </>
  );
}
