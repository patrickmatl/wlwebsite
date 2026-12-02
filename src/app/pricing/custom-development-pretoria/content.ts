import type { PriceListPageProps } from '@/components/PriceListPage';
import { randInline } from '@/data/faqs/catalogue';
import { cards, lines, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: the languages, frameworks and
  hosting the studio builds on, delivery times, support periods, and a promise to
  sign non-disclosure agreements. The old page listed React, Node.js, MongoDB and
  AWS and said the studio signs NDAs. None is in the catalogue (owner decision
  D14, hard rule 5). A build is scoped before a price is confirmed.
*/
export const META_DESCRIPTION = `Custom development in Pretoria: web application ${randInline('custom-web-app')}, enterprise system ${randInline('custom-enterprise-system')}, API work ${randInline('custom-api-integration')}. Every project is scoped first.`;

export const CONTENT: PriceListPageProps = {
  service: 'Custom development',
  h1: 'Custom Development Prices in Pretoria',
  intro: `Custom software at starting prices: a web application ${randInline('custom-web-app')}, an enterprise system ${randInline('custom-enterprise-system')} and API and integration work ${randInline('custom-api-integration')}.`,
  sections: [
    {
      heading: 'Custom Development',
      intro: 'These are starting prices. We scope the work before we confirm a price.',
      cards: cards(['custom-web-app', 'custom-enterprise-system', 'custom-api-integration']),
    },
  ],
  faqs: [
    {
      question: 'How much does custom development cost?',
      answer: `A custom web application is ${randInline('custom-web-app')}, an enterprise system is ${randInline('custom-enterprise-system')} and API and integration work is ${randInline('custom-api-integration')}. These are starting prices, and we scope the work before we confirm a price.`,
    },
    {
      question: 'What does a custom web application include?',
      answer: `A custom web application is ${randInline('custom-web-app')} and includes: ${lines('custom-web-app')}.`,
    },
    {
      question: 'What is an enterprise system?',
      answer: `An enterprise system is ${randInline('custom-enterprise-system')}: ${lines('custom-enterprise-system')}.`,
    },
    {
      question: 'Can you connect two systems?',
      answer: `Yes. API and integration work is ${randInline('custom-api-integration')}: ${lines('custom-api-integration')}.`,
    },
    startFaq('Tell us what you need built and who will use it.'),
  ],
  relatedCurrent: 'Custom Development Services',
  related: [
    {
      href: '/pricing/website-maintenance-pretoria',
      anchor: 'Website Maintenance',
      title: 'Website Maintenance Services',
      description: 'Monthly software and plugin updates, security monitoring and backups for your website.',
    },
    {
      href: '/pricing/mobile-solutions-pretoria',
      anchor: 'Mobile Solutions',
      title: 'Mobile Solutions',
      description: 'Mobile-first websites, progressive web apps and custom mobile builds.',
    },
    {
      href: '/pricing/ecommerce-pretoria',
      anchor: 'E-commerce Solutions',
      title: 'E-commerce Development',
      description: 'Online stores with payment gateway integration and a product catalogue.',
    },
  ],
  cta: { heading: 'Start a Custom Build', text: 'Tell us what you need built and who will use it, and we will send you a quote.' },
};
