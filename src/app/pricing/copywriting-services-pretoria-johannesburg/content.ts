import type { PriceListPageProps } from '@/components/PriceListPage';
import { priceItem, rand } from '@/data/faqs/catalogue';
import { cards, lines, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: delivery times, a rush
  service, "SEO optimisation included", bulk or retainer discounts, priority
  delivery and a dedicated account manager. The old page carried all of them.
  None was verified (owner decision D5, hard rule 5).

  Left off until the owner rules (D2): professional translation, because its
  catalogue lines promise editable text.
*/
const PRICE = rand('copywriting');
const NOTE = priceItem('copywriting').notes;

export const META_DESCRIPTION = `Copywriting in Pretoria and Johannesburg at ${PRICE}: original copy written to your brief, with one round of changes. ${NOTE}.`;

export const CONTENT: PriceListPageProps = {
  service: 'Copywriting',
  h1: 'Copywriting Services',
  intro: `Original copy written to your brief at ${PRICE}, with one round of changes. ${NOTE}.`,
  sections: [{ heading: 'Copywriting', cards: cards(['copywriting']) }],
  faqs: [
    {
      question: 'How much does copywriting cost?',
      answer: `Copywriting is ${PRICE}. ${NOTE}.`,
    },
    {
      question: 'What does copywriting include?',
      answer: `Copywriting is priced per page and includes: ${lines('copywriting')}.`,
    },
    {
      question: 'How long is a page?',
      answer: `${NOTE}.`,
    },
    startFaq('Tell us what the copy is for and how many pages you need.'),
  ],
  relatedCurrent: 'Copywriting Services',
  related: [
    {
      href: '/pricing/content-marketing-pretoria',
      anchor: 'Content Marketing',
      title: 'Content Marketing',
      description: 'Monthly content marketing packages, priced on the content marketing page.',
    },
    {
      href: '/pricing/seo-pretoria',
      anchor: 'SEO Services',
      title: 'SEO Services',
      description: 'Monthly SEO packages, priced on the SEO page.',
    },
    {
      href: '/web-design-pretoria',
      anchor: 'Web Design',
      title: 'Web Design in Pretoria',
      description: 'Business websites, catalogue sites and online shops, and how a project runs.',
    },
  ],
  cta: { heading: 'Start a Copywriting Project', text: 'Tell us what the copy is for and how many pages you need, and we will send you a quote.' },
};
