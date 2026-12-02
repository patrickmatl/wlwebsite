import React from 'react';
import type { Metadata } from 'next';
import { sharedViewport } from '../shared-metadata';

export const viewport = sharedViewport;

// An intent title that names the place. The head term "graphic design Pretoria" belongs to the home page
// (CRITIC section 2), so this conversion page does not compete for it. With the root layout's
// " | WL CreationX" suffix the title is 58 characters.
const pageTitle = 'Contact Us | Design Studio, Waterkloof Glen';
const pageDescription =
  'Contact WL CreationX in Waterkloof Glen, Pretoria for a quote on graphic design, branding and web design. Call, WhatsApp or email.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: 'https://wlcreationx.co.za/get-in-touch-pretoria',
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: 'https://wlcreationx.co.za/get-in-touch-pretoria',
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

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
