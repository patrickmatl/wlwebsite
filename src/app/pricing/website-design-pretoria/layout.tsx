import React from 'react';
import type { Metadata } from 'next';
import { sharedViewport } from '@/app/shared-metadata';
import { META_DESCRIPTION, PAGE_TITLE, PAGE_URL } from './content';

export const viewport = sharedViewport;

/*
  This page owns price, cost and package searches. The studio, agency and
  developer searches belong to /web-design-pretoria, so none of those phrases
  appears in the title.

  Rendered title: "Website Design Cost in South Africa 2027 | From R8,980".
  `absolute` keeps the root template from adding "| WL CreationX".
  The title, the description and every amount in them are built in content.ts
  from pricing.ts.
*/
export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: META_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: META_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'WL CreationX, Graphic Design Company in Pretoria, South Africa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: META_DESCRIPTION,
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

export default function WebsiteDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
