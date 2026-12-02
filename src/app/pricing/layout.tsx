import React from 'react';
import type { Metadata } from 'next';
import { sharedViewport } from '@/app/shared-metadata';
import { rand, randInline } from '@/data/faqs/catalogue';

export const viewport = sharedViewport;

// The hub's own title and description. The two amounts come from the catalogue
// (pricing.ts), never typed, so this snippet cannot drift from the price pages.
const HUB_TITLE = 'Pretoria Design, Web & Video Prices (2027)';
const HUB_DESCRIPTION = `Published prices for logos, branding, websites, packaging, video, photography and SEO from a Pretoria studio. Two-concept logo ${rand('logo-2')}, website ${randInline('website')}.`;

export const metadata: Metadata = {
  // NOTE: this must stay a {default, template} object. A plain-string title
  // here cuts off the root layout's title template for every /pricing/* child
  // (Next.js applies only the CLOSEST parent's template), which stripped the
  // "| WL CreationX" brand from 27 pricing titles in the SERPs.
  title: {
    default: HUB_TITLE,
    template: '%s | WL CreationX',
  },
  description: HUB_DESCRIPTION,
  alternates: {
    canonical: 'https://wlcreationx.co.za/pricing',
  },
  openGraph: {
    title: `${HUB_TITLE} | WL CreationX`,
    description: HUB_DESCRIPTION,
    url: 'https://wlcreationx.co.za/pricing',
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

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // pt-8: the navigation bar is fixed and ends 78px down, and headings that start at 80px touched it.
  return (
    <div className="min-h-screen bg-black pt-8">
      {children}
    </div>
  );
}
