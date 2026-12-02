import React from 'react';
import type { Metadata } from 'next';
import { INTERACTIVE_PDF_META_DESCRIPTION } from '@/data/faqs/pricing-interactive-pdf';

// The description is built from pricing.ts, so it cannot quote a price the catalogue does not hold.
export const metadata: Metadata = {
  title: 'Interactive PDF Design Pretoria',
  description: INTERACTIVE_PDF_META_DESCRIPTION,
  alternates: { canonical: 'https://wlcreationx.co.za/pricing/interactive-digital-publication-interactive-pdf-design-pretoria' },
  openGraph: {
    title: 'Interactive PDF Design Pretoria',
    description: INTERACTIVE_PDF_META_DESCRIPTION,
    url: 'https://wlcreationx.co.za/pricing/interactive-digital-publication-interactive-pdf-design-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'WL CreationX — Graphic Design Company in Pretoria' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
