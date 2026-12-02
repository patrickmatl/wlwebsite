import type { PriceListPageProps } from '@/components/PriceListPage';
import { rand } from '@/data/faqs/catalogue';
import { cards, lines, shownInline, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: support hours or response
  times, the number of ad variations or strategy calls, a dedicated account
  manager, recommended ad budgets, and any result a campaign will deliver. The
  old page carried all of these, plus a "24/7 Priority Support" line, and none
  was verified (owner decisions D5 and D12, hard rule 5).
*/
const STARTER = rand('google-ads-starter');
const GROWTH = rand('google-ads-growth');
const ENTERPRISE = rand('google-ads-enterprise');

export const META_DESCRIPTION = `Google Ads management in Pretoria: Starter ${STARTER}, Growth ${GROWTH}, Enterprise ${ENTERPRISE}. Management fees only; ad spend is paid to Google.`;

export const CONTENT: PriceListPageProps = {
  service: 'Google Ads',
  h1: 'Google Ads Management Prices in Pretoria',
  intro: `Google Ads management at set monthly fees: Starter ${STARTER}, Growth ${GROWTH} and Enterprise ${ENTERPRISE}. These are management fees only. Your advertising spend is separate and is paid to Google.`,
  sections: [
    { heading: 'Management Packages', cards: cards(['google-ads-starter', 'google-ads-growth', 'google-ads-enterprise']) },
    {
      heading: 'Additional Services',
      cards: cards(['ads-landing-page', 'google-ads-display', 'google-ads-shopping']),
    },
  ],
  notes: ['Every management price is a fee for managing the account. The advertising spend is separate and the client pays it directly to Google.'],
  faqs: [
    {
      question: 'How much does Google Ads management cost?',
      answer: `Starter is ${STARTER}, Growth is ${GROWTH} and Enterprise is ${ENTERPRISE}. These are management fees only. The advertising spend is separate, and you pay it directly to Google.`,
    },
    {
      question: 'What does each package include?',
      answer: `Starter: ${lines('google-ads-starter')}. Growth: ${lines('google-ads-growth')}. Enterprise: ${lines('google-ads-enterprise')}.`,
    },
    {
      question: 'Do you manage display and shopping campaigns?',
      answer: `Yes. Display advertising management is ${shownInline('google-ads-display')} and shopping campaigns management is ${shownInline('google-ads-shopping')}, both as management fees only. The Enterprise package includes ${lines('google-ads-enterprise').split('; ')[0]}.`,
    },
    {
      question: 'Do you build landing pages for ads?',
      answer: `Yes. A campaign landing page is ${shownInline('ads-landing-page')}: ${lines('ads-landing-page')}.`,
    },
    startFaq('Tell us what you sell and who you want to reach.'),
  ],
  relatedCurrent: 'Google Ads Management',
  related: [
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
    {
      href: '/web-design-pretoria',
      anchor: 'Web Design',
      title: 'Web Design in Pretoria',
      description: 'Business websites, catalogue sites and online shops, and how a project runs.',
    },
  ],
  cta: { heading: 'Start a Google Ads Campaign', text: 'Tell us what you sell and who you want to reach, and we will send you a quote.' },
};
