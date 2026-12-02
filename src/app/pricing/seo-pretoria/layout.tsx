import React from 'react';
import type { Metadata } from 'next';
import { PAGE_DESCRIPTION, PAGE_TITLE } from './content';

// The title and description carry catalogue prices, so they are built in
// content.ts from pricing.ts rather than typed here.
export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: 'https://wlcreationx.co.za/pricing/seo-pretoria' },
  openGraph: {
    title: `${PAGE_TITLE} | WL CreationX`,
    description: PAGE_DESCRIPTION,
    url: 'https://wlcreationx.co.za/pricing/seo-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'WL CreationX — Graphic Design Company in Pretoria' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
