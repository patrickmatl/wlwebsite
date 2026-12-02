import React from 'react';
import type { Metadata } from 'next';
import { sharedViewport } from '@/app/shared-metadata';
import { META_DESCRIPTION } from './content';

export const viewport = sharedViewport;

// The page H1 is "Brand Packages and Bundles in Pretoria". The title keeps to 53
// characters with the " | WL CreationX" suffix the root layout adds.
export const metadata: Metadata = {
  title: 'Brand Packages & Bundles Pretoria 2027',
  description: META_DESCRIPTION,
  alternates: {
    canonical: 'https://wlcreationx.co.za/service-bundles-pretoria',
  },
  openGraph: {
    title: 'Brand Packages & Bundles Pretoria 2027 | WL CreationX',
    description: META_DESCRIPTION,
    url: 'https://wlcreationx.co.za/service-bundles-pretoria',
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

export default function ServiceBundlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
