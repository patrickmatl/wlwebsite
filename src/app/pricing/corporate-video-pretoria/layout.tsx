import React from 'react';
import type { Metadata } from 'next';
import { META_DESCRIPTION } from './content';

// The price in the description is read from pricing.ts in ./content, so it cannot drift from the page.
export const metadata: Metadata = {
  title: 'Corporate Video Pretoria | Pricing',
  description: META_DESCRIPTION,
  alternates: { canonical: 'https://wlcreationx.co.za/pricing/corporate-video-pretoria' },
  openGraph: {
    title: 'Corporate Video Pretoria | Pricing',
    description: META_DESCRIPTION,
    url: 'https://wlcreationx.co.za/pricing/corporate-video-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'WL CreationX — Graphic Design Company in Pretoria' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
