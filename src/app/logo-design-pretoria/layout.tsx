import React from 'react';
import type { Metadata } from 'next';
import { sharedViewport } from '@/app/shared-metadata';
import { findPriceItem } from '@/data/pricing';

export const viewport = sharedViewport;

/** A catalogue amount written the way this page writes it: R2,080. Throws on an unknown id, so a title can never print "undefined". */
function rand(id: string): string {
  const item = findPriceItem(id);
  if (!item || item.amount === null) {
    throw new Error(`logo-design-pretoria layout: price item "${id}" is missing from pricing.ts`);
  }
  return `R${item.amount.toLocaleString('en-US')}`;
}

// Amounts are the catalogue's logo-2, logo-4 and logo-6. 148 characters for the description.
const TITLE = `Logo Design Pretoria | From ${rand('logo-2')}`;
const DESCRIPTION = `Logo design in Pretoria from ${rand('logo-2')} for two concepts, ${rand('logo-4')} for four, ${rand('logo-6')} for six. Two rounds of changes and print-ready files are in the price.`;
const URL = 'https://wlcreationx.co.za/logo-design-pretoria';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
};

export default function LogoDesignLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
