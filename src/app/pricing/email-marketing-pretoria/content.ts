import type { PriceListPageProps } from '@/components/PriceListPage';
import { rand } from '@/data/faqs/catalogue';
import { cards, lines, shownInline, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: results or return on
  investment, compliance with any law, support levels, and a campaign count other
  than the catalogue's ("one a month", "multiple", "full calendar"). The old page
  said two, four and eight campaigns, promised "Priority Support" and "POPIA
  compliant", and claimed a high return. None was verified (owner decisions D5
  and D12, hard rules 5 and 7).

  Left off until the owner rules (D2): the newsletter template, because its
  catalogue lines name a software brand and promise editable content blocks.
*/
const ESSENTIAL = rand('email-essential');
const PROFESSIONAL = rand('email-professional');
const ENTERPRISE = rand('email-enterprise');

export const META_DESCRIPTION = `Email marketing in Pretoria: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL}, Enterprise ${ENTERPRISE}. Single campaigns and automation setup are extra.`;

export const CONTENT: PriceListPageProps = {
  service: 'Email marketing',
  h1: 'Email Marketing Prices in Pretoria',
  intro: `Email marketing at set monthly prices: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL} and Enterprise ${ENTERPRISE}. A one-time campaign and automation setup are priced separately.`,
  sections: [
    { heading: 'Monthly Packages', cards: cards(['email-essential', 'email-professional', 'email-enterprise']) },
    { heading: 'One-off Services', cards: cards(['email-campaign-once', 'email-automation-setup']) },
  ],
  faqs: [
    {
      question: 'How much does email marketing cost?',
      answer: `Essential is ${ESSENTIAL}, Professional is ${PROFESSIONAL} and Enterprise is ${ENTERPRISE}. A one-time campaign is ${shownInline('email-campaign-once')} and automation setup is ${shownInline('email-automation-setup')}.`,
    },
    {
      question: 'What does each package include?',
      answer: `Essential: ${lines('email-essential')}. Professional: ${lines('email-professional')}. Enterprise: ${lines('email-enterprise')}.`,
    },
    {
      question: 'Can you send a single campaign?',
      answer: `Yes. A one-time campaign is ${shownInline('email-campaign-once')}: ${lines('email-campaign-once')}.`,
    },
    {
      question: 'Do you set up email automation?',
      answer: `Yes. Email automation setup is ${shownInline('email-automation-setup')}. The Enterprise package includes ${lines('email-enterprise').split('; ')[1]}.`,
    },
    startFaq('Tell us about your list and what you want to send.'),
  ],
  relatedCurrent: 'Email Marketing',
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
      href: '/pricing/social-media-pretoria',
      anchor: 'Social Media Design',
      title: 'Social Media Design',
      description: 'Monthly social media artwork and one-off setup packages.',
    },
  ],
  cta: { heading: 'Start an Email Project', text: 'Tell us about your list and what you want to send, and we will send you a quote.' },
};
