import React from 'react';
import type { Metadata } from 'next';
import { META_DESCRIPTION } from './content';

export const metadata: Metadata = {
  title: 'Commercial Photographer in Pretoria',
  description: META_DESCRIPTION,
  keywords: [
    'photography pretoria',
    'photographer pretoria',
    'commercial photographer pretoria',
    'product photography pretoria',
    'corporate headshots pretoria',
    'event photographer pretoria',
    'property photography pretoria',
  ],
  alternates: {
    canonical: 'https://wlcreationx.co.za/photography-services-pretoria',
  },
  openGraph: {
    title: 'Commercial Photographer in Pretoria | WL CreationX',
    description: META_DESCRIPTION,
    url: 'https://wlcreationx.co.za/photography-services-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'WL CreationX — Graphic Design Company in Pretoria' }],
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

export default function PhotographyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
