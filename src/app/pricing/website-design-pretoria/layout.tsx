import React from 'react';
import type { Metadata } from 'next';
import { sharedViewport } from '@/app/shared-metadata';

export const viewport = sharedViewport;

export const metadata: Metadata = {
  title: 'Web Designers Pretoria | Websites From R8,980',
  description: 'Web designers in Pretoria. Websites from R8,980 for three pages, fixed prices per page count, mobile-responsive, SEO set up before launch. You own the files.',
  alternates: {
    canonical: 'https://wlcreationx.co.za/pricing/website-design-pretoria',
  },
  openGraph: {
    title: 'Web Designers Pretoria | Websites From R8,980',
    description: 'Web designers in Pretoria. Websites from R8,980 for three pages, fixed prices per page count, mobile-responsive, SEO set up before launch. You own the files.',
    url: 'https://wlcreationx.co.za/pricing/website-design-pretoria',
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

export default function WebsiteDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
