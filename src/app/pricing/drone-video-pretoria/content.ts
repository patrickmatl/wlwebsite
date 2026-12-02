import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import { BUSINESS } from '@/data/business';
import { findPriceItem, formatPrice, type PriceItem } from '@/data/pricing';

/*
  Every price and every list of what a package includes on this page is read
  from pricing.ts rather than typed, so the page, the quote agent and the
  metadata cannot drift apart. A missing id fails the build instead of printing
  "undefined" on a live page.

  The FAQ below is the only FAQ on the page. page.tsx hands this same array to
  FaqSection, which prints every answer open and builds the FAQPage JSON-LD, so
  the JSON-LD cannot hold a question the reader cannot see. Add a question here
  only if the answer is in pricing.ts or is wording the owner has already
  approved.

  Deliberately absent until the owner supplies the facts (owner decision D8,
  default: drop the claims): anything about aviation-authority rules, permits,
  airspace clearances, insurance or the pilot's licence. That includes the
  catalogue line "Licensed drone operator on site" on the Starter package, which
  is filtered out of the card below. Compliance statements need a source before
  they go on a page.
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`pricing/drone-video-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). These pages use commas. */
const rand = (id: string) => formatPrice(priceItem(id)).replace(/[  ]/g, ',');

/** Mid-sentence form: a leading "From" becomes "from". */
const randInline = (id: string) => rand(id).replace(/^From /, 'from ');

/**
 * A licence claim: "Licensed drone operator on site" (drone-starter). Whether
 * the operator's licence can be stated is open (D8), so no card prints it. When
 * pricing.ts drops the line, this filter simply has nothing left to remove.
 */
const LICENCE_CLAIM = /licen[cs]ed/i;

const STARTER = rand('drone-starter');
const BUSINESS_TIER = rand('drone-business');
const PREMIUM = rand('drone-premium');

/*
  No package carries a "Most Popular" badge: nothing in the repo records which
  package clients choose, so the badge would be an invented statistic.
*/
export const PACKAGES = [
  { name: 'Starter', id: 'drone-starter' },
  { name: 'Business', id: 'drone-business' },
  { name: 'Premium', id: 'drone-premium' },
].map(({ name, id }) => ({
  name,
  price: rand(id),
  features: priceItem(id).includes.filter((feature) => !LICENCE_CLAIM.test(feature)),
}));

export const INTRO = `Drone video in three packages: Starter at ${STARTER}, Business at ${BUSINESS_TIER} and Premium at ${PREMIUM}. Each price covers the aerial shoot and the edit.`;

export const PACKAGE_NOTES = [
  `Aerial stills can be booked on their own, ${randInline('photo-drone-stills')}. If you already have footage, edit-only work is ${randInline('video-edit-only')}: you supply the footage and we cut and grade it.`,
];

export const RELATED_SERVICES = [
  {
    href: '/pricing/corporate-video-pretoria',
    anchor: 'Corporate Video',
    title: 'Corporate Video Services',
    description: 'Company films in three packages: a one-minute Starter film, a half-day brand story and a full-day corporate shoot.',
  },
  {
    href: '/pricing/photography-pretoria',
    anchor: 'Photography',
    title: 'Photography Services',
    // Describes what that page shows: three session packages. It has no product or event price list.
    description: 'Photography sessions at three set prices, from a one-hour shoot to a half-day.',
  },
  {
    href: '/pricing/product-photography-pretoria',
    anchor: 'Product Photography',
    title: 'Product Photography',
    description: 'Product packages for up to 15 products, up to 25, or a larger set with styled and lifestyle set-ups.',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does drone video cost?',
    answer: `Starter is ${STARTER}, Business is ${BUSINESS_TIER} and Premium is ${PREMIUM}. Each price covers the aerial shoot and the edit.`,
  },
  {
    question: 'What is the difference between the packages?',
    answer:
      'Starter is up to one hour of aerial filming, edited into a highlight clip and delivered in Full HD. Business is a half-day shoot with music, colour grading, 4K delivery and a selection of stills. Premium is a full day that combines ground and aerial footage, with motion graphics and 4K delivery plus social cutdowns.',
  },
  {
    question: 'Can you take aerial photographs as well?',
    answer: `Yes. A selection of stills comes with the Business package, and stills alone are ${randInline('photo-drone-stills')}.`,
  },
  {
    question: 'Do you fly outside Pretoria?',
    answer:
      'Yes, by arrangement. Flights outside Pretoria involve travel, which has a cost that we quote and agree with you before anything is booked.',
  },
  {
    question: 'I already have drone footage. Can you edit it?',
    answer: `Yes. Edit-only work is ${randInline('video-edit-only')}, and we can do it remotely, so you can send the footage from anywhere.`,
  },
  {
    question: 'How do I book a drone shoot?',
    answer: `Use the contact page or call ${BUSINESS.phoneDisplay}. Tell us the address, what you want filmed and the date you have in mind.`,
  },
];

export const META_DESCRIPTION = `Drone video packages in Pretoria: Starter ${STARTER}, Business ${BUSINESS_TIER} and Premium ${PREMIUM}. Shoots run from one hour to a full day, and each price includes the edit.`;
