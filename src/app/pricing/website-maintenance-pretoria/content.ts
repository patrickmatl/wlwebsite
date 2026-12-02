import type { PriceListPageProps } from '@/components/PriceListPage';
import { rand } from '@/data/faqs/catalogue';
import { cards, lines, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Not stated here because pricing.ts does not say: response times, monitoring
  hours, how many content updates a plan covers, and "unlimited" anything. The
  old page promised "24/7 Security Monitoring", "Unlimited Content Updates" and
  "24/7 Priority Support" on the Enterprise plan, and its FAQ schema was typed
  apart from the visible answers. The catalogue's Enterprise plan is
  "Everything in Professional", "Priority support" and "Ongoing development
  time" (owner decisions D5 and D12, hard rules 5 and 10).
*/
const ESSENTIAL = rand('maintenance-essential');
const PROFESSIONAL = rand('maintenance-professional');
const ENTERPRISE = rand('maintenance-enterprise');

export const META_DESCRIPTION = `Website maintenance in Pretoria: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL}, Enterprise ${ENTERPRISE}. Updates, security monitoring and backups.`;

export const CONTENT: PriceListPageProps = {
  service: 'Website maintenance',
  h1: 'Website Maintenance Prices in Pretoria',
  intro: `Monthly website maintenance at set prices: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL} and Enterprise ${ENTERPRISE}.`,
  sections: [
    { heading: 'Maintenance Plans', cards: cards(['maintenance-essential', 'maintenance-professional', 'maintenance-enterprise']) },
  ],
  faqs: [
    {
      question: 'How much does website maintenance cost?',
      answer: `Essential is ${ESSENTIAL}, Professional is ${PROFESSIONAL} and Enterprise is ${ENTERPRISE}.`,
    },
    {
      question: 'What does each plan include?',
      answer: `Essential: ${lines('maintenance-essential')}. Professional: ${lines('maintenance-professional')}. Enterprise: ${lines('maintenance-enterprise')}.`,
    },
    {
      question: 'Can you update my website content?',
      answer: 'Content updates are part of the Professional plan, and the Enterprise plan includes everything in Professional.',
    },
    {
      question: 'What does the Enterprise plan add?',
      answer: `Enterprise is ${ENTERPRISE}. On top of everything in Professional it includes ${lines('maintenance-enterprise').split('; ').slice(1).join(' and ')}.`,
    },
    startFaq('Tell us the address of your website and what you need looked after.'),
  ],
  relatedCurrent: 'Website Maintenance',
  related: [
    {
      href: '/web-design-pretoria',
      anchor: 'Web Design',
      title: 'Web Design in Pretoria',
      description: 'Business websites, catalogue sites and online shops, and how a project runs.',
    },
    {
      href: '/pricing/seo-pretoria',
      anchor: 'SEO Services',
      title: 'SEO Services',
      description: 'Monthly SEO packages, priced on the SEO page.',
    },
    {
      href: '/pricing/custom-development-pretoria',
      anchor: 'Custom Development',
      title: 'Custom Development Services',
      description: 'Custom web applications built around your workflow, with an admin area and user accounts.',
    },
  ],
  cta: { heading: 'Get Your Website Looked After', text: 'Tell us the address of your website and what you need looked after, and we will send you a quote.' },
};
