import type { PriceListPageProps } from '@/components/PriceListPage';
import { priceItem, rand } from '@/data/faqs/catalogue';
import { cards, lines, shownInline, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: turnaround times for any item,
  a rush service and its surcharge, "quick turnaround", embossing, and the print
  partners' names. The old page gave "2-6 Business Days" per item, a "+50% rush
  service" with a "24-48 hour turnaround", and an FAQ promising 2 to 7 days
  (owner decision D5, hard rule 5).

  Business cards and letterheads are on the graphic design price page, where the
  catalogue lists them. Printing itself is bought in from trade printers and is
  quoted separately, never from a fixed list.
*/
export const META_DESCRIPTION = `Print design in Pretoria: flyers ${shownInline('flyer')}, brochures ${rand('brochure')}, pull-up banners ${rand('pullup-banner')}. Printing is bought in from trade printers and quoted separately.`;

export const CONTENT: PriceListPageProps = {
  service: 'Print design',
  h1: 'Print Design Prices in Pretoria',
  intro: `Print design at published prices: flyers ${shownInline('flyer')}, brochures ${rand('brochure')} and pull-up banners ${rand('pullup-banner')}. Printing is quoted separately.`,
  sections: [
    {
      heading: 'Marketing Print',
      cards: cards(['flyer', 'poster', 'brochure', 'company-folder', 'menu-design', 'calendar-design']),
    },
    {
      heading: 'Banners, Signage and Vehicles',
      cards: cards(['pullup-banner', 'signage', 'vehicle-branding']),
    },
  ],
  notes: [
    'Printing is bought in from trade printers, so it is quoted separately once we have the quantity, size, stock and finish. Design and print always appear as separate lines.',
    `${priceItem('extra-revision').includes[0]} is ${rand('extra-revision')}.`,
  ],
  faqs: [
    {
      question: 'How much does print design cost?',
      answer: `A flyer is ${shownInline('flyer')}, a poster is ${shownInline('poster')}, a brochure is ${rand('brochure')} and a pull-up banner is ${rand('pullup-banner')}. Printing is quoted separately.`,
    },
    {
      question: 'Do you handle the printing?',
      answer: `Yes, as print supply and production management, quoted separately. It covers: ${lines('print-supply')}. Printing is bought in from trade printers.`,
    },
    {
      question: 'How many rounds of changes do I get?',
      answer: `Two rounds of changes are built into the quoted price on design projects, and individual items list their own counts. ${priceItem('extra-revision').includes[0]} is ${rand('extra-revision')}.`,
    },
    {
      question: 'What does a flyer include?',
      answer: `A flyer is ${shownInline('flyer')}: ${lines('flyer')}.`,
    },
    startFaq('Tell us what you need printed and how many.'),
  ],
  relatedCurrent: 'Print Design',
  related: [
    {
      href: '/pricing/marketing-materials-pretoria',
      anchor: 'Marketing Materials',
      title: 'Marketing Materials',
      description: 'Marketing materials in three packages, priced on the marketing materials page.',
    },
    {
      href: '/pricing/graphic-design-pretoria',
      anchor: 'Graphic Design',
      title: 'Graphic Design',
      description: 'Logos, corporate identity and stationery, priced on the graphic design page.',
    },
    {
      href: '/pricing/packaging-design-pretoria',
      anchor: 'Packaging Design',
      title: 'Packaging Design',
      description: 'Packaging and label design, priced on the packaging design page.',
    },
  ],
  cta: { heading: 'Start a Print Project', text: 'Tell us what you need printed and how many, and we will send you a quote.' },
};
