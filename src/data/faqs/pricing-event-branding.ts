import type { FAQItem } from './types';
import { packagesFor, rand, randInline, REVISIONS_SENTENCE } from './catalogue';

/*
  /pricing/event-branding-design-pretoria

  Packages, prices and "what is included" are read from pricing.ts
  (event-branding, event-branding-full, event-branding-premium). The FAQ below
  is the only FAQ on the page: page.tsx hands this same array to FaqSection,
  which renders it and builds the FAQPage JSON-LD from it. Answer only from the
  catalogue, from this page's own copy and from src/data/terms.ts.

  Say each point once: the package cards carry what each pack includes, so no
  question here lists it again.
*/
const PACKAGE_IDS = ['event-branding', 'event-branding-full', 'event-branding-premium'] as const;

export const EVENT_BRANDING_PACKAGES = packagesFor(PACKAGE_IDS);

export const EVENT_BRANDING_FAQS: FAQItem[] = [
  {
    question: 'How much does event branding design cost?',
    answer: `The event branding pack is ${randInline('event-branding')}, the full event branding pack is ${rand('event-branding-full')} and the premium event experience is ${rand('event-branding-premium')}. Once you accept a quote, the price is fixed for the work described.`,
  },
  {
    question: 'Can the event identity follow our existing brand?',
    answer:
      'Yes. We build the event identity on your brand, or as a standalone look for the event. If the event must follow your brand guidelines, send them with the brief.',
  },
  {
    question: 'How early should we brief you before the event?',
    answer:
      "As early as you can, and send the event date and venue with your first message. We plan backwards from the day itself. Printed signage needs the printer's lead time, so it comes first, and digital assets and screen graphics can follow.",
  },
  {
    question: 'Do you arrange the printing of signage?',
    answer:
      'We design the signage and supply print-ready artwork, and we can arrange the printing as well. Printing is bought in from trade printers and quoted separately, once we have the quantities, sizes and finishes. Design and print appear as separate lines on your quote.',
  },
  {
    question: 'How many rounds of changes does an event branding job include?',
    answer: `${REVISIONS_SENTENCE} An additional revision round is ${rand('extra-revision')}.`,
  },
];

export const EVENT_BRANDING_META_DESCRIPTION = `Event branding design in Pretoria: pack ${randInline('event-branding')}, full pack ${rand('event-branding-full')}, premium experience ${rand('event-branding-premium')}. Backdrops, banners, signage and print-ready artwork.`;
