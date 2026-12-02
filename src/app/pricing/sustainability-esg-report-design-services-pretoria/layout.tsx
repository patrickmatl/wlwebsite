import React from 'react';
import type { Metadata } from 'next';
import { ESG_REPORT_META_DESCRIPTION } from '@/data/faqs/pricing-esg-report';

// The description is built from pricing.ts, so it cannot quote a price the catalogue does not hold.
export const metadata: Metadata = {
  title: 'Sustainability & ESG Report Design Pretoria',
  description: ESG_REPORT_META_DESCRIPTION,
  alternates: { canonical: 'https://wlcreationx.co.za/pricing/sustainability-esg-report-design-services-pretoria' },
  openGraph: {
    title: 'Sustainability & ESG Report Design Pretoria',
    description: ESG_REPORT_META_DESCRIPTION,
    url: 'https://wlcreationx.co.za/pricing/sustainability-esg-report-design-services-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'WL CreationX — Graphic Design Company in Pretoria' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
