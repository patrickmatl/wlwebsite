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

  Deliberately absent until the owner supplies the facts: what the usage rights
  on each package allow and who holds the copyright (each card shows the
  catalogue line, such as "Personal use rights", and nothing is written about
  it in sentences), and how soon Basic and Standard photographs are delivered
  (the catalogue gives a delivery time only for the same-day add-on and lists
  "priority delivery" on Premium).
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`pricing/photography-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). These pages use commas. */
const rand = (id: string) => formatPrice(priceItem(id)).replace(/[  ]/g, ',');

/** Mid-sentence form: a leading "From" becomes "from". */
const randInline = (id: string) => rand(id).replace(/^From /, 'from ');

/** The one catalogue line of an item that matches, so copy can quote it without retyping it. */
function line(id: string, pattern: RegExp): string {
  const found = priceItem(id).includes.find((entry) => pattern.test(entry));
  if (!found) throw new Error(`pricing/photography-pretoria: "${id}" has no line matching ${pattern} in pricing.ts`);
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
    'pricing/photography-pretoria: the photo-retouch notes in pricing.ts no longer hold the minimum order and the restoration sentence',
  );
}
const [MIN_IMAGES, RESTORATION] = RETOUCH_NOTES;
const RETOUCH_TERMS = `${MIN_IMAGES}. ${RESTORATION}.`;

const BASIC = rand('photo-session-basic');
const STANDARD = rand('photo-session-standard');
const PREMIUM = rand('photo-session-premium');

/** What each session is, in the catalogue's own words ("1-hour shoot at 1 Pretoria location"). */
const BASIC_SHOOT = lc(line('photo-session-basic', /shoot/));
const STANDARD_SHOOT = lc(line('photo-session-standard', /shoot/));
const PREMIUM_SHOOT = lc(line('photo-session-premium', /shoot/));

/*
  No package carries a "Most Popular" badge: nothing in the repo records which
  package clients choose, so the badge would be an invented statistic.
*/
export const PACKAGES = [
  { name: 'Basic', id: 'photo-session-basic' },
  { name: 'Standard', id: 'photo-session-standard' },
  { name: 'Premium', id: 'photo-session-premium' },
].map(({ name, id }) => ({
  name,
  price: rand(id),
  features: priceItem(id).includes.filter((entry) => !/rights/i.test(entry)),
}));

export const INTRO = `Three session packages: Basic at ${BASIC}, Standard at ${STANDARD} and Premium at ${PREMIUM}. Sessions run one hour at one Pretoria location, two hours at up to two locations, or a half-day at several, and your edited images come through an online gallery.`;

export const PACKAGE_NOTES = [
  `Photographs you already have can be retouched at ${rand('photo-retouch')}. ${RETOUCH_TERMS} Same-day turnaround is an add-on ${randInline('photo-same-day')}, with edited selects delivered within 24 hours.`,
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
    href: '/pricing/product-photography-pretoria',
    anchor: 'Product Photography',
    title: 'Product Photography',
    description: 'Product packages for up to 15 products, up to 25, or a larger set with styled and lifestyle set-ups.',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does a photography session cost?',
    answer: `Basic is ${BASIC} for a ${BASIC_SHOOT}. Standard is ${STANDARD} for a ${STANDARD_SHOOT}. Premium is ${PREMIUM} for a ${PREMIUM_SHOOT}.`,
  },
  {
    question: 'How many edited images do I get, and how are they delivered?',
    answer:
      'Basic includes 20 edited images, Standard 40 and Premium 80 or more. All three come through an online gallery. Standard adds a USB, and Premium adds a USB and prints.',
  },
  {
    question: 'Can you photograph outside Pretoria?',
    answer:
      'Yes, by arrangement. Shoots outside Pretoria involve travel, which has a cost that we quote and agree with you before anything is booked. If you are elsewhere, you can also send us photographs to retouch.',
  },
  {
    // Retitled from "How quickly can I get the photos?": the catalogue gives no standard delivery time.
    question: 'Can I get the photos faster?',
    answer: `Premium includes priority delivery. You can also add same-day turnaround ${randInline('photo-same-day')}, and your edited selects then arrive within 24 hours.`,
  },
  {
    question: 'Do you photograph products and teams as well?',
    answer: `Yes. Product photography has its own packages at ${rand('photo-product')}, ${rand('photo-product-business')} and ${rand('photo-product-premium')}. A corporate or team shoot is ${rand('photo-corporate')} for a half-day on site, with up to 20 staff headshots and office and culture candids.`,
  },
  {
    question: 'How do I book a session?',
    answer: `Use the contact page or call ${BUSINESS.phoneDisplay}. Tell us what you want photographed, where and on which date.`,
  },
];

export const META_DESCRIPTION = `Photography session packages in Pretoria: Basic ${BASIC}, Standard ${STANDARD} and Premium ${PREMIUM}. One hour to a half-day, with edited images in an online gallery.`;
