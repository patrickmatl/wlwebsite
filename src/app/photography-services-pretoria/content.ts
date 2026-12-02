import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import { BUSINESS } from '@/data/business';
import { priceItem, rand, randInline } from '@/data/faqs/catalogue';
import { CURRENCY } from '@/data/pricing';

/*
  Every price, and every list of what a package includes, on this page is read
  from pricing.ts rather than typed, so the page, the quote agent and the
  metadata cannot drift apart. A missing id, or a catalogue line that has been
  reworded, fails the build instead of printing "undefined" on a live page. That
  is deliberate: build this route after any edit to the photo-* items.

  The FAQ below is the only FAQ on the page. page.tsx hands this same array to
  the accordion and to generateFAQSchema, so the FAQPage JSON-LD cannot contain
  a question the reader cannot see.

  Deliberately absent until the owner supplies the facts: who owns the
  photographs and what they may be used for, image counts for any package,
  retouching on any shoot except product photography (the catalogue lists it
  there only), delivery times beyond the ones the catalogue states, food and
  hospitality shoots (no catalogue item, no price), and anything about the drone
  operator's licence. There are no photographs on the page for the same reason:
  none exist in the repo.
*/

/** The one catalogue line of an item that matches, so copy can quote it without retyping it. */
function line(id: string, pattern: RegExp): string {
  const found = priceItem(id).includes.find((entry) => pattern.test(entry));
  if (!found) throw new Error(`photography-services-pretoria: "${id}" has no line matching ${pattern} in pricing.ts`);
  return found;
}

/** Lower-case the first letter so a catalogue line can sit inside a sentence. */
const lc = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** "a, b and c" from a list of catalogue lines. */
function inSentence(lines: readonly string[]): string {
  const items = lines.map(lc);
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** The numeric amount of an item, for JSON-LD. Never a formatted string. */
function amount(id: string): number {
  const value = priceItem(id).amount;
  if (value === null) throw new Error(`photography-services-pretoria: "${id}" has no amount in pricing.ts`);
  return value;
}

const PAGE_URL = `${BUSINESS.url}/photography-services-pretoria`;

/*
  No package carries a "Most Popular" badge: nothing in the repo records which
  package clients choose, so the badge would be an invented statistic.
*/
const PACKAGE_DEFS = [
  { name: 'Product Photography', id: 'photo-product' },
  { name: 'Corporate and Team Shoot', id: 'photo-corporate' },
  { name: 'Event Photography', id: 'photo-event' },
] as const;

export const PACKAGES = PACKAGE_DEFS.map(({ name, id }) => ({
  name,
  price: rand(id),
  features: [...priceItem(id).includes],
}));

/** The two plain facts the catalogue keeps in the retouching notes: the minimum order and what is quoted separately. */
const RETOUCH_NOTES = (priceItem('photo-retouch').notes ?? '')
  .split('. ')
  .map((sentence) => sentence.replace(/\.$/, '').trim())
  .filter(Boolean);
if (RETOUCH_NOTES.length < 2) {
  throw new Error(
    'photography-services-pretoria: the photo-retouch notes in pricing.ts no longer hold the minimum order and the restoration sentence',
  );
}
const [MIN_IMAGES, RESTORATION] = RETOUCH_NOTES;

export const ADD_ONS = [
  {
    name: 'Extra Products',
    price: `From ${rand('photo-extra-product')}`,
    description: priceItem('photo-extra-product').includes[0],
  },
  {
    name: 'Model and Talent',
    price: rand('photo-model-talent'),
    description: priceItem('photo-model-talent').includes[0],
  },
  {
    name: 'Advanced Retouching',
    price: rand('photo-retouch'),
    description: `${line('photo-retouch', /^Advanced retouch/)}. ${line('photo-retouch', /^Background removal/)}. ${MIN_IMAGES}.`,
  },
  {
    name: 'Property and Interior Set',
    price: rand('photo-property-set'),
    description: priceItem('photo-property-set').includes.join(', '),
  },
  {
    name: 'Aerial Stills',
    price: rand('photo-drone-stills'),
    description: line('photo-drone-stills', /aerial images/i),
  },
  {
    name: 'Same-Day Turnaround',
    price: rand('photo-same-day'),
    description: priceItem('photo-same-day').includes[0],
  },
];

/*
  Five kinds of shoot, each one backed by a catalogue item. Food and hospitality
  photography is not here: it has no catalogue item or price, so it waits for
  the owner to confirm it (see the note at the top of this file).
*/
export const SERVICES: Array<{ title: string; body: string; href?: string; linkLabel?: string }> = [
  {
    title: 'Product and E-Commerce Photography',
    body: 'Photographs of your products for online stores, catalogues and marketplace listings, shot studio lit.',
    href: '/pricing/product-photography-pretoria',
    linkLabel: 'Larger product sets and prices',
  },
  {
    title: 'Corporate Headshots and Team Photos',
    body: 'Headshots for your staff, plus candids of your office and the people in it, shot on site.',
  },
  {
    title: 'Conference and Event Photography',
    body: 'Conferences, launches, awards evenings and corporate functions in Pretoria and Centurion. You get a gallery in the same week, with the full-resolution originals.',
  },
  {
    title: 'Property and Interior Photography',
    body: `Wide-angle interiors with HDR blending, for estate agents, guesthouses, developers and architects. A property or interior set is ${randInline('photo-property-set')}.`,
  },
  {
    title: 'Brand and Lifestyle Photography',
    body: `Photographs for your website and social channels. A model can be booked and directed for lifestyle shoots, ${randInline('photo-model-talent')}.`,
  },
];

/*
  Four steps, and each one says only what the catalogue or the quote terms
  state. Retouching is claimed for product photography alone, and revision
  rounds for the corporate team shoot alone, because those are the packages
  whose catalogue lines say so.
*/
export const PROCESS = [
  {
    step: '01',
    title: 'Brief and Quote',
    body: 'You tell us what is being photographed, where, and what the images are for. We send a written quote, and your deposit books the date.',
  },
  {
    step: '02',
    title: 'The Shoot',
    body: 'Product shoots are studio lit. Team photos and events are shot on site, at your offices or venue in Pretoria or Centurion.',
  },
  {
    step: '03',
    title: 'Delivery',
    body: `Event photography includes ${lc(line('photo-event', /gallery/i))} and ${lc(line('photo-event', /^Full resolution/))}. Product photography comes as ${lc(line('photo-product', /^Retouched/))}.`,
  },
  {
    step: '04',
    title: 'Changes and Retouching',
    body: `The corporate team shoot includes ${lc(line('photo-corporate', /revision/i))}. Advanced retouching of images you supply is ${rand('photo-retouch')}.`,
  },
];

export const RELATED_SERVICES = [
  {
    title: 'Videography',
    description: 'Corporate video, event coverage and brand films from the same studio.',
    href: '/videography-services-pretoria',
    anchor: 'View videography services',
  },
  {
    title: 'Product Photography Pricing',
    description: 'Detailed package breakdown for e-commerce and catalogue product shoots.',
    href: '/pricing/product-photography-pretoria',
    anchor: 'See product photography pricing',
  },
  {
    title: 'General Photography Pricing',
    description: 'Photography session packages at three set prices.',
    href: '/pricing/photography-pretoria',
    anchor: 'See photography pricing',
  },
  {
    title: 'Packaging Design',
    description: 'Packaging and label design to go with your product photographs.',
    href: '/pricing/packaging-design-pretoria',
    anchor: 'See packaging design',
  },
  {
    title: 'Social Media Design',
    description: 'Templates and monthly packages for your social channels.',
    href: '/pricing/social-media-pretoria',
    anchor: 'See social media design',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does a photographer cost in Pretoria?',
    answer: `Product photography is ${rand('photo-product')}, event photography is ${rand('photo-event')} and a corporate team shoot is ${rand('photo-corporate')}. Extra products, a model, a property set, aerial stills, retouching and same-day turnaround are priced separately on the photography services page.`,
  },
  {
    question: 'What does each photography package cover?',
    answer: `The product package includes ${inSentence(priceItem('photo-product').includes)}. The corporate team shoot includes ${inSentence(priceItem('photo-corporate').includes)}. Event photography includes ${inSentence(priceItem('photo-event').includes)}.`,
  },
  {
    question: 'How long until we get the photos?',
    answer: `Event photography includes ${lc(line('photo-event', /gallery delivery/))}. Same-day turnaround is an add-on ${randInline('photo-same-day')}, with ${lc(priceItem('photo-same-day').includes[0])}. For other shoots we confirm the delivery date when your deposit books the job.`,
  },
  {
    question: 'Is retouching included?',
    answer: `Product photography includes ${lc(line('photo-product', /^Retouched/))}. Advanced retouching is ${rand('photo-retouch')} and works on images you supply. It covers ${lc(line('photo-retouch', /^Background removal/))} and ${lc(line('photo-retouch', /^Colour correction/))}. ${MIN_IMAGES}. ${RESTORATION}.`,
  },
  {
    question: 'Can you do photography and video on the same day?',
    answer:
      'Yes. We can plan stills and video for the same day and location. Video has its own published prices on our videography page.',
  },
  {
    question: 'Where do you shoot?',
    answer:
      'Product shoots are studio lit. Team photos and events are shot on site, at your offices or venue, in Pretoria and Centurion with no extra travel charge. The studio is in Waterkloof Glen, Pretoria. Elsewhere in South Africa an on-site shoot is by arrangement, and we cost and agree the travel with you before anything is booked. If you are not in Pretoria, we can retouch photographs you already have remotely.',
  },
  {
    question: 'How do I book a shoot?',
    answer: `Use the contact page or call ${BUSINESS.phoneDisplay}. Tell us what you want photographed, where and on which date, and we will send a written quote.`,
  },
];

export const META_DESCRIPTION = `Commercial photography in Pretoria: product shoots ${rand('photo-product')}, team shoots ${rand('photo-corporate')} and event coverage ${rand('photo-event')}. Product files come retouched and web-ready.`;

/**
 * The Service node. The studio is described once, as the LocalBusiness with
 * this @id (see LOCAL_BUSINESS in src/data/business.ts), so the provider is a
 * reference and never a second copy of the address, phone number and map pin.
 * The service is delivered in person only in Pretoria and Centurion.
 */
export const SERVICE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Commercial Photography in Pretoria',
  serviceType: 'Photography',
  description:
    'Product, corporate team, event, property and brand photography from the WL CreationX studio in Waterkloof Glen, Pretoria.',
  url: PAGE_URL,
  provider: { '@id': `${BUSINESS.url}/#business` },
  areaServed: [
    { '@type': 'City', name: 'Pretoria' },
    { '@type': 'City', name: 'Centurion' },
  ],
  offers: PACKAGE_DEFS.map(({ name, id }) => ({
    '@type': 'Offer',
    name,
    price: String(amount(id)),
    priceCurrency: CURRENCY,
    url: PAGE_URL,
  })),
};
