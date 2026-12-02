import React from 'react';
import type { Metadata } from 'next';
import { sharedViewport } from '@/app/shared-metadata';
import { findPriceItem } from '@/data/pricing';

export const viewport = sharedViewport;

// The title and the description carry the lowest package price, read from the catalogue
// (brand-standard-essentials) so it cannot drift. Throws on a missing id, so a title can never
// print "undefined". The description names what the six packages hold, as the page does, and is
// 159 characters.
const entry = findPriceItem('brand-standard-essentials');
if (!entry || entry.amount === null) {
  throw new Error('branding-solutions-pretoria layout: price item "brand-standard-essentials" is missing from pricing.ts');
}
const FROM = `R${entry.amount.toLocaleString('en-US')}`;
const TITLE = `Branding Agency Pretoria | From ${FROM}`;
const DESCRIPTION = `Brand identity design in Pretoria: six fixed-price packages from ${FROM} with logo, colour palette, typography guide, patterns, letterhead and email signatures.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://wlcreationx.co.za/branding-solutions-pretoria',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://wlcreationx.co.za/branding-solutions-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: ['/images/og-image.jpg'],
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

export default function BrandIdentityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
