import type { PriceListPageProps } from '@/components/PriceListPage';
import { rand } from '@/data/faqs/catalogue';
import { cards, lines, shownInline, startFaq } from '@/data/price-list';

/*
  Everything this page says is read from pricing.ts, so the page, the quote
  agent and the metadata cannot drift apart. The FAQ is the only FAQ on the page:
  PriceListPage hands the same array to the accordion and to generateFAQSchema.

  Social media is sold here as design (owner decision D15): monthly artwork and
  template sets, and one-off setup packages. The old page sold management and
  listed engagement monitoring, crisis management, influencer outreach, a
  platform list, turnaround times and training. The catalogue states none of it.

  Left off until the owner rules (D2): the template pack, YouTube pack and podcast
  cover, because their catalogue lines promise editable files and name a software
  brand. They are still in pricing.ts for the quote agent.
*/
const ESSENTIAL = rand('social-essential');
const PROFESSIONAL = rand('social-professional');
const PREMIUM = rand('social-premium');

export const META_DESCRIPTION = `Social media design in Pretoria: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL}, Premium ${PREMIUM}. Profile setup and story templates are extra.`;

export const CONTENT: PriceListPageProps = {
  service: 'Social media',
  h1: 'Social Media Design Prices in Pretoria',
  intro: `Monthly design packages for your social media channels: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL} and Premium ${PREMIUM}. Profile setup and story templates are priced separately.`,
  sections: [
    { heading: 'Monthly Packages', cards: cards(['social-essential', 'social-professional', 'social-premium']) },
    { heading: 'One-off Packages', cards: cards(['social-profile-setup', 'social-story-templates']) },
  ],
  faqs: [
    {
      question: 'How much do the social media packages cost?',
      answer: `Essential is ${ESSENTIAL}, Professional is ${PROFESSIONAL} and Premium is ${PREMIUM}. Profile setup is ${shownInline('social-profile-setup')} and story templates are ${shownInline('social-story-templates')}.`,
    },
    {
      question: 'What does each monthly package include?',
      answer: `Essential: ${lines('social-essential')}. Professional: ${lines('social-professional')}. Premium: ${lines('social-premium')}.`,
    },
    {
      question: 'What does profile setup include?',
      answer: `Profile setup is ${shownInline('social-profile-setup')}: ${lines('social-profile-setup')}.`,
    },
    {
      question: 'What do the story templates include?',
      answer: `Story templates are ${shownInline('social-story-templates')}: ${lines('social-story-templates')}.`,
    },
    startFaq('Tell us which channels you use and what you need designed.'),
  ],
  relatedCurrent: 'Social Media Design',
  related: [
    {
      href: '/pricing/content-marketing-pretoria',
      anchor: 'Content Marketing',
      title: 'Content Marketing',
      description: 'Monthly content marketing packages, priced on the content marketing page.',
    },
    {
      href: '/pricing/email-marketing-pretoria',
      anchor: 'Email Marketing',
      title: 'Email Marketing',
      description: 'Monthly email marketing packages, priced on the email marketing page.',
    },
    {
      href: '/pricing/seo-pretoria',
      anchor: 'SEO Services',
      title: 'SEO Services',
      description: 'Monthly SEO packages, priced on the SEO page.',
    },
  ],
  cta: { heading: 'Start a Social Media Project', text: 'Tell us which channels you use and what you need designed, and we will send you a quote.' },
};
