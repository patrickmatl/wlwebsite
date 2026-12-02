import type { PriceListPageProps } from '@/components/PriceListPage';
import { rand } from '@/data/faqs/catalogue';
import { cards, lines, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: delivery times, an expedited
  service, tracked changes and how many rounds of changes copy editing gets. The
  old page promised "2 to 4 business days" and expedited turnaround (owner
  decision D5, hard rule 5).
*/
const PRICE = rand('copy-editing');

export const META_DESCRIPTION = `Copy editing and proofreading in Pretoria and Johannesburg at ${PRICE}: ${lines('copy-editing')}.`;

export const CONTENT: PriceListPageProps = {
  service: 'Copy editing',
  h1: 'Copy Editing Services',
  intro: `Copy editing and proofreading at ${PRICE}: ${lines('copy-editing')}.`,
  sections: [{ heading: 'Copy Editing', cards: cards(['copy-editing']) }],
  faqs: [
    {
      question: 'How much does copy editing cost?',
      answer: `Copy editing and proofreading is ${PRICE}.`,
    },
    {
      question: 'What does copy editing include?',
      answer: `It covers ${lines('copy-editing')}.`,
    },
    startFaq('Send us the document, or tell us how long it is and what it is for.'),
  ],
  relatedCurrent: 'Copy Editing Services',
  related: [
    {
      href: '/manuscript-editing-and-proofreading-pretoria',
      anchor: 'Manuscript Editing',
      title: 'Manuscript Editing and Proofreading',
      description: 'Editing and proofreading for book-length manuscripts.',
    },
    {
      href: '/pricing/copywriting-services-pretoria-johannesburg',
      anchor: 'Copywriting Services',
      title: 'Copywriting Services',
      description: 'Original copy written to your brief, priced per page.',
    },
    {
      href: '/book-layout-design-pretoria',
      anchor: 'Book Layout',
      title: 'Book Layout and Typesetting',
      description: 'Book and e-book layout, priced on the book layout page.',
    },
  ],
  cta: { heading: 'Start an Editing Project', text: 'Send us the document, or tell us how long it is and what it is for, and we will send you a quote.' },
};
