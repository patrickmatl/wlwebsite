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

  Not answered here because pricing.ts does not say: which usage rights the
  Starter and Premium packages carry (only Business lists "Commercial use
  rights"), how many products Premium covers, and turnaround times.
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`pricing/product-photography-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). These pages use commas. */
const rand = (id: string) => formatPrice(priceItem(id)).replace(/[  ]/g, ',');

/**
 * A price the catalogue publishes as a "from" price, written mid-sentence.
 * pricing.ts stores the extra-product add-on as a per-unit rate, so formatPrice
 * prints "R145 each" with no "From". The catalogue note says it is "Published
 * as a from price, per product", so the word is added here. If that note is
 * ever removed, the build stops instead of the page quietly showing a flat price.
 * A unit of "from" is handled too: "From " is lower-cased and kept once.
 */
function randFrom(id: string): string {
  if (!/from price/i.test(priceItem(id).notes ?? '')) {
    throw new Error(`pricing/product-photography-pretoria: "${id}" is no longer noted as a from price in pricing.ts`);
  }
  return `from ${rand(id).replace(/^From /, '')}`;
}

/** The one catalogue line of an item that matches, so copy can quote it without retyping it. */
function line(id: string, pattern: RegExp): string {
  const found = priceItem(id).includes.find((entry) => pattern.test(entry));
  if (!found) throw new Error(`pricing/product-photography-pretoria: "${id}" has no line matching ${pattern} in pricing.ts`);
  return found;
}

/** Lower-case the first letter so a catalogue line can sit inside a sentence. */
const lc = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/*
  The retouching price never appears without its terms. The catalogue keeps two
  plain facts in the item's notes, the minimum order and what is quoted
  separately (heavy restoration of old photographs), and both are read from there.
*/
const RETOUCH_NOTES = (priceItem('photo-retouch').notes ?? '')
  .split('. ')
  .map((sentence) => sentence.replace(/\.$/, '').trim())
  .filter(Boolean);
if (RETOUCH_NOTES.length < 2) {
  throw new Error(
    'pricing/product-photography-pretoria: the photo-retouch notes in pricing.ts no longer hold the minimum order and the restoration sentence',
  );
}
const [MIN_IMAGES, RESTORATION] = RETOUCH_NOTES;
const RETOUCH_TERMS = `${MIN_IMAGES}. ${RESTORATION}.`;

const STARTER = rand('photo-product');
const BUSINESS_TIER = rand('photo-product-business');
const PREMIUM = rand('photo-product-premium');
const EXTRA_PRODUCT = randFrom('photo-extra-product');
const RETOUCH = rand('photo-retouch');

/*
  No package carries a "Most Popular" badge: nothing in the repo records which
  package clients choose, so the badge would be an invented statistic.
*/
export const PACKAGES = [
  { name: 'Starter', id: 'photo-product' },
  { name: 'Business', id: 'photo-product-business' },
  { name: 'Premium', id: 'photo-product-premium' },
].map(({ name, id }) => ({
  name,
  price: rand(id),
  features: priceItem(id).includes.filter((entry) => !/rights/i.test(entry)),
}));

export const INTRO = `Product photography in three packages: Starter at ${STARTER} for up to 15 products, Business at ${BUSINESS_TIER} for up to 25 and Premium at ${PREMIUM} for a larger set with styled and lifestyle set-ups.`;

export const PACKAGE_NOTES = [
  `Products beyond the package count are ${EXTRA_PRODUCT}. Photographs you already have can be retouched at ${RETOUCH}. ${RETOUCH_TERMS}`,
];

export const RELATED_SERVICES = [
  {
    href: '/pricing/corporate-video-pretoria',
    anchor: 'Corporate Video',
    title: 'Corporate Video Services',
    description: 'Company films in three packages: a one-minute Starter film, a half-day brand story and a full-day corporate shoot.',
  },
  {
    href: '/pricing/drone-video-pretoria',
    anchor: 'Drone Video',
    title: 'Drone Video Services',
    description: 'Aerial video in Starter, Business and Premium packages. Aerial stills can be booked separately.',
  },
  {
    href: '/pricing/photography-pretoria',
    anchor: 'Photography',
    title: 'Photography Services',
    // Describes what that page shows: three session packages. It has no event shoot.
    description: 'Photography sessions at three set prices, from a one-hour shoot to a half-day.',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does product photography cost?',
    answer: `Starter is ${STARTER} for up to 15 products, Business is ${BUSINESS_TIER} for up to 25 products and Premium is ${PREMIUM} for a larger set.`,
  },
  {
    question: 'What if I have more products than the package covers?',
    answer: `Extra products are an add-on, ${EXTRA_PRODUCT}. Every one is shot to the package standard.`,
  },
  {
    question: 'Is retouching included?',
    answer:
      'Yes. Starter delivers retouched, web-ready files. Business adds advanced editing and retouching. Premium shoots and retouches a larger product set, with high-resolution and web-sized files.',
  },
  {
    question: 'What backgrounds and styling do I get?',
    answer:
      'Starter products are studio lit, with multiple angles per product. Business adds creative backgrounds and props. Premium adds styled and lifestyle set-ups.',
  },
  {
    question: 'Can you retouch photographs I already have?',
    answer: `Yes. ${line('photo-retouch', /^Advanced retouch/)} is ${RETOUCH}. It includes ${lc(line('photo-retouch', /^Background removal/))}, ${lc(line('photo-retouch', /^Colour correction/))} and ${lc(line('photo-retouch', /^High-resolution/))}. ${RETOUCH_TERMS}`,
  },
  {
    question: 'Can you shoot outside Pretoria?',
    answer:
      'Shoots outside Pretoria are by arrangement. Travel has a cost that we quote and agree with you before anything is booked. Retouching works on photographs you send us, so you can send them from anywhere.',
  },
  {
    question: 'How do I book a product shoot?',
    answer: `Use the contact page or call ${BUSINESS.phoneDisplay}. Tell us what the products are, how many there are and where the images will be used.`,
  },
];

export const META_DESCRIPTION = `Product photography packages in Pretoria: Starter ${STARTER} for up to 15 products, Business ${BUSINESS_TIER} for up to 25 and Premium ${PREMIUM} for a larger set.`;
