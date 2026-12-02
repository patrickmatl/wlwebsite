import type { Metadata } from 'next';
import WebDesignPillar from '@/components/WebDesignPillar';
import { BUSINESS } from '@/data/business';
import { PILLAR, PILLAR_URL } from '@/data/web-design-pillar';

/**
 * /web-design-pretoria: the studio's web design page. All copy is in
 * src/data/web-design-pillar.ts and the layout is in
 * src/components/WebDesignPillar.tsx.
 *
 * Next replaces a page's openGraph object instead of merging it with the root
 * layout's, so siteName, locale, type and images are restated here the way
 * areaMetadata() does it. Robots is inherited (index, follow). The canonical
 * points at this page's own address, never at the homepage. The share image and
 * its alt text come from PILLAR.ogImage, so they change together.
 */
export const metadata: Metadata = {
  title: { absolute: PILLAR.metaTitle },
  description: PILLAR.metaDescription,
  alternates: { canonical: PILLAR_URL },
  openGraph: {
    title: PILLAR.metaTitle,
    description: PILLAR.metaDescription,
    url: PILLAR_URL,
    siteName: BUSINESS.name,
    locale: 'en_ZA',
    type: 'website',
    images: [PILLAR.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: PILLAR.metaTitle,
    description: PILLAR.metaDescription,
    images: [PILLAR.ogImage.url],
  },
};

export default function Page() {
  return <WebDesignPillar />;
}
