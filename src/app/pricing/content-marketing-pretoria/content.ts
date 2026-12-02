import type { PriceListPageProps } from '@/components/PriceListPage';
import { priceItem, rand } from '@/data/faqs/catalogue';
import { cards, lines, shownInline, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: when results show, any
  ranking, traffic or lead outcome, and the claim that content is "SEO-optimised
  for higher rankings". The old page said "improved rankings, traffic, and
  engagement within 3 to 6 months" and called the middle package the most
  popular. Neither is verified (owner decision D5, hard rule 5). Nobody can
  promise a ranking.
*/
const ESSENTIAL = rand('content-essential');
const PROFESSIONAL = rand('content-professional');
const ENTERPRISE = rand('content-enterprise');

export const META_DESCRIPTION = `Content creation and marketing in Pretoria: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL}, Enterprise ${ENTERPRISE}. Audit and copywriting are extra.`;

export const CONTENT: PriceListPageProps = {
  service: 'Content marketing',
  h1: 'Content Creation and Marketing Prices in Pretoria',
  intro: `Content creation and content marketing at set monthly prices: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL} and Enterprise ${ENTERPRISE}. A content audit and copywriting are priced separately.`,
  sections: [
    { heading: 'Monthly Packages', cards: cards(['content-essential', 'content-professional', 'content-enterprise']) },
    { heading: 'Additional Services', cards: cards(['content-audit', 'copywriting']) },
  ],
  notes: [`Copywriting is priced per page. ${priceItem('copywriting').notes}.`],
  faqs: [
    {
      question: 'How much does content marketing cost?',
      answer: `Essential is ${ESSENTIAL}, Professional is ${PROFESSIONAL} and Enterprise is ${ENTERPRISE}. A content audit is ${shownInline('content-audit')} and copywriting is ${shownInline('copywriting')}.`,
    },
    {
      question: 'What does each package include?',
      answer: `Essential: ${lines('content-essential')}. Professional: ${lines('content-professional')}. Enterprise: ${lines('content-enterprise')}.`,
    },
    {
      question: 'What is a content audit?',
      answer: `A content audit is ${shownInline('content-audit')}: ${lines('content-audit')}.`,
    },
    {
      question: 'How long does content marketing take to work?',
      answer: 'Content marketing builds over months, and nobody can promise a ranking.',
    },
    startFaq('Tell us what your business sells and who reads your content.'),
  ],
  relatedCurrent: 'Content Marketing',
  related: [
    {
      href: '/pricing/seo-pretoria',
      anchor: 'SEO Services',
      title: 'SEO Services',
      description: 'Monthly SEO packages, priced on the SEO page.',
    },
    {
      href: '/pricing/email-marketing-pretoria',
      anchor: 'Email Marketing',
      title: 'Email Marketing',
      description: 'Monthly email marketing packages, priced on the email marketing page.',
    },
    {
      href: '/pricing/copywriting-services-pretoria-johannesburg',
      anchor: 'Copywriting Services',
      title: 'Copywriting Services',
      description: 'Original copy written to your brief, priced per page.',
    },
  ],
  cta: { heading: 'Start a Content Project', text: 'Tell us what your business sells and who reads your content, and we will send you a quote.' },
};
