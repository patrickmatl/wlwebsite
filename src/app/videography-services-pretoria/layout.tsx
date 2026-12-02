import React from 'react';
import type { Metadata } from 'next';
import { META_DESCRIPTION } from './content';

export const metadata: Metadata = {
  title: 'Videography & Video Production Pretoria',
  description: META_DESCRIPTION,
  keywords: [
    'videography pretoria',
    'video production pretoria',
    'videographer pretoria',
    'corporate video pretoria',
    'event videographer pretoria',
    'drone videography pretoria',
    'video production company pretoria',
    'brand film pretoria',
  ],
  alternates: {
    canonical: 'https://wlcreationx.co.za/videography-services-pretoria',
  },
  openGraph: {
    title: 'Videography & Video Production Pretoria | WL CreationX',
    description: META_DESCRIPTION,
    url: 'https://wlcreationx.co.za/videography-services-pretoria',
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

export default function VideographyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
