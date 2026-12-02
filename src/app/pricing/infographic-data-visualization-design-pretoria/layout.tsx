import React from 'react';
import type { Metadata } from 'next';
import { INFOGRAPHIC_META_DESCRIPTION } from '@/data/faqs/pricing-infographic';

// The description is built from pricing.ts, so it cannot quote a price the catalogue does not hold.
export const metadata: Metadata = {
  title: 'Infographic Design Pretoria | Pricing',
  description: INFOGRAPHIC_META_DESCRIPTION,
  alternates: { canonical: 'https://wlcreationx.co.za/pricing/infographic-data-visualization-design-pretoria' },
  openGraph: {
    title: 'Infographic Design Pretoria | Pricing',
    description: INFOGRAPHIC_META_DESCRIPTION,
    url: 'https://wlcreationx.co.za/pricing/infographic-data-visualization-design-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'WL CreationX — Graphic Design Company in Pretoria' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
