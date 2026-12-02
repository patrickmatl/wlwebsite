import React from 'react';
import { Metadata } from 'next';
import { HUB_DESCRIPTION, HUB_TITLE, HUB_URL } from '@/data/guide-hub';

// The hub's metadata. The guides below it (the [slug] route) and the history article set their own
// title, description, canonical and social card, so none of this leaks into them. No `robots` key on
// purpose: the root layout's index and follow rules, with their snippet and image limits, apply to the
// hub and to every guide, and a `robots` object here would replace them for all of them.
export const metadata: Metadata = {
  title: { absolute: HUB_TITLE },
  description: HUB_DESCRIPTION,
  alternates: {
    canonical: HUB_URL,
  },
  openGraph: {
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    url: HUB_URL,
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black">
      {children}
    </div>
  );
}
