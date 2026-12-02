import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import { findPriceItem, formatPrice, STANDARD_INCLUSIONS, type PriceItem } from '@/data/pricing';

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

  Revisions: pricing.ts says two rounds of changes are built into every quoted
  price and that an extra round costs extra. The Essential package lists "2
  revision rounds" itself; the other two packages list none, so this page makes
  no per-package revision claim and no delivery-time claim.

  Ownership: the only sentence about ownership and working files is the
  STANDARD_INCLUSIONS wording, used word for word and never paraphrased. It is
  shown once, in "Included in Every Design Project". It is not repeated as an
  FAQ answer, so it is not in the FAQPage JSON-LD either.

  One page per query: a single flyer and print jobs belong to the print design
  price page, which the catalogue gives as the url of both. This page keeps the
  two cards and links there, and has no FAQ about flyers.
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`pricing/marketing-materials-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). These pages use commas. */
const rand = (id: string) => formatPrice(priceItem(id)).replace(/[  ]/g, ',');

/** Mid-sentence form: a leading "From" becomes "from". */
const randInline = (id: string) => rand(id).replace(/^From /, 'from ');

const ESSENTIAL = rand('materials-essential');
const PROFESSIONAL = rand('materials-professional');
const ENTERPRISE = rand('materials-enterprise');

/*
  No package carries a "Most Popular" badge: nothing in the repo records which
  package clients choose, so the badge would be an invented statistic.
*/
export const PACKAGES = [
  { name: 'Essential Materials', id: 'materials-essential' },
  { name: 'Professional Materials', id: 'materials-professional' },
  { name: 'Enterprise Materials', id: 'materials-enterprise' },
].map(({ name, id }) => ({
  name,
  price: rand(id),
  features: [...priceItem(id).includes],
}));

export const INTRO = `Marketing materials in three packages: Essential at ${ESSENTIAL}, Professional at ${PROFESSIONAL} and Enterprise at ${ENTERPRISE}. Single items such as a flyer start ${randInline('flyer')}.`;

/** Single items and printing. Print is bought in, so it is quoted per job and never from a list. */
export const ADDITIONAL_SERVICES = [
  {
    name: priceItem('flyer').name,
    enquiryName: 'Flyer design',
    price: rand('flyer'),
    includes: [...priceItem('flyer').includes],
  },
  {
    name: priceItem('print-supply').name,
    enquiryName: 'Print management',
    price: 'Quoted per job',
    includes: [...priceItem('print-supply').includes],
  },
];

/** Where the catalogue sends the flyer, and the print items with it. Read from pricing.ts, so the link follows the catalogue if the page moves. */
export const PRINT_DESIGN_URL = priceItem('flyer').url;

/** What every design project includes, exactly as pricing.ts words it. */
export const INCLUDED_IN_EVERY_PROJECT: string[] = [...STANDARD_INCLUSIONS];

export const RELATED_SERVICES = [
  {
    title: 'Content Marketing',
    description: 'Monthly blog posts, keyword research and a content calendar.',
    href: '/pricing/content-marketing-pretoria',
    anchor: 'View Content Marketing',
  },
  {
    title: 'Email Marketing',
    description: 'Email campaigns designed and sent, with list management and open and click reporting.',
    href: '/pricing/email-marketing-pretoria',
    anchor: 'View Email Marketing',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much do marketing materials cost?',
    answer: `Essential is ${ESSENTIAL}, Professional is ${PROFESSIONAL} and Enterprise is ${ENTERPRISE}. A single item such as a flyer starts ${randInline('flyer')}.`,
  },
  {
    question: 'What is in each package?',
    answer:
      'Essential covers a business card, letterhead, email signature, social media templates and basic brand guidelines, with 2 revision rounds. Professional covers a business card, letterhead and envelope, email signature, social media kit, presentation template, brochure design and brand guidelines. Enterprise covers a complete stationery set, a social media kit and presentation templates, brochure, flyer and banner designs, vehicle branding and signage design, and a brand style guide.',
  },
  {
    question: 'How many revisions are included?',
    answer: `Two rounds of changes are built into the quoted price. An additional round is ${rand('extra-revision')}.`,
  },
  {
    question: 'Can you manage the printing?',
    answer:
      'Yes. We obtain a trade quote against your specification, prepare and check the artwork before it goes to press, and manage the print run through to delivery. Printing is bought in from trade printers, so it is quoted separately once we have your quantity, size, stock and finish.',
  },
  {
    question: 'Do you work with clients outside Pretoria?',
    answer:
      'Yes, remotely by video call and email. In-person meetings are at our studio in Waterkloof Glen, Pretoria.',
  },
];

export const META_DESCRIPTION = `Marketing material packages in Pretoria: Essential ${ESSENTIAL}, Professional ${PROFESSIONAL} and Enterprise ${ENTERPRISE}. Single items such as a flyer start ${randInline('flyer')}.`;
