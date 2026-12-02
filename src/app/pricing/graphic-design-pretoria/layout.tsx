import React from 'react';
import type { Metadata } from 'next';
import { sharedViewport } from '@/app/shared-metadata';
import { META_DESCRIPTION, META_TITLE, OG_TITLE, PAGE_URL } from './content';

export const viewport = sharedViewport;

export const metadata: Metadata = {
  // The title and description are built in content.ts from pricing.ts, so the
  // price in the title is always a catalogue amount. The /pricing layout adds
  // " | WL CreationX" to this title.
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: OG_TITLE,
    description: META_DESCRIPTION,
    url: PAGE_URL,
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

export default function GraphicDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
