import React from 'react';
import type { Metadata } from 'next';
import { INTERNAL_COMMS_META_DESCRIPTION } from '@/data/faqs/pricing-internal-comms';

// The description is built from pricing.ts, so it cannot quote a price the catalogue does not hold.
export const metadata: Metadata = {
  title: 'Internal Communications Design Pretoria',
  description: INTERNAL_COMMS_META_DESCRIPTION,
  alternates: { canonical: 'https://wlcreationx.co.za/pricing/internal-communications-design-pretoria' },
  openGraph: {
    title: 'Internal Communications Design Pretoria',
    description: INTERNAL_COMMS_META_DESCRIPTION,
    url: 'https://wlcreationx.co.za/pricing/internal-communications-design-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'WL CreationX — Graphic Design Company in Pretoria' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
