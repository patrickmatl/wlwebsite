import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import { BUSINESS } from '@/data/business';
import { priceItem, rand, randInline } from '@/data/faqs/catalogue';
import { CURRENCY } from '@/data/pricing';

/*
  Every price, and every list of what a package includes, on this page is read
  from pricing.ts rather than typed, so the page, the quote agent and the
  metadata cannot drift apart. A missing id, or a catalogue line that has been
  reworded, fails the build instead of printing "undefined" on a live page. That
  is deliberate: build this route after any edit to the video-* items.

  The FAQ below is the only FAQ on the page. page.tsx hands this same array to
  the accordion and to generateFAQSchema, so the FAQPage JSON-LD cannot contain
  a question the reader cannot see.

  Deliberately absent until the owner supplies the facts: who owns the footage,
  turnaround times (the catalogue states only the next-day teaser clip), the
  file formats of a finished film, what pre-production, sound and graphics work
  every project gets (the catalogue lists a colour grade and licensed music for
  the brand story package, and basic motion graphics only on other items),
  product films (no catalogue item, no price), and anything about the drone
  operator's licence, airspace permissions or aviation rules. There is no
  showreel or video on the page because none exists in the repo.
*/

/** The one catalogue line of an item that matches, so copy can quote it without retyping it. */
function line(id: string, pattern: RegExp): string {
  const found = priceItem(id).includes.find((entry) => pattern.test(entry));
  if (!found) throw new Error(`videography-services-pretoria: "${id}" has no line matching ${pattern} in pricing.ts`);
  return found;
}

/** Lower-case the first letter so a catalogue line can sit inside a sentence. */
const lc = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** The numeric amount of an item, for JSON-LD. Never a formatted string. */
function amount(id: string): number {
  const value = priceItem(id).amount;
  if (value === null) throw new Error(`videography-services-pretoria: "${id}" has no amount in pricing.ts`);
  return value;
}

const PAGE_URL = `${BUSINESS.url}/videography-services-pretoria`;

/*
  No package carries a "Most Popular" badge: nothing in the repo records which
  package clients choose, so the badge would be an invented statistic.
*/
const PACKAGE_DEFS = [
  { name: 'Brand Story Video', id: 'video-brand' },
  { name: 'Corporate Video Package', id: 'video-corporate' },
  { name: 'Event Coverage', id: 'video-event' },
] as const;

export const PACKAGES = PACKAGE_DEFS.map(({ name, id }) => ({
  name,
  price: rand(id),
  features: [...priceItem(id).includes],
}));

export const ADD_ONS = [
  {
    name: 'Aerial Footage Add-On',
    price: rand('video-drone-addon'),
    // The catalogue also carries "Licensed drone operator" on this item. It is
    // left off this card until the owner confirms the operator's licence.
    description: line('video-drone-addon', /aerial coverage/i),
  },
  {
    name: 'Second Camera Operator',
    price: rand('video-second-camera'),
    description: priceItem('video-second-camera').includes[0],
  },
  {
    name: 'Scriptwriting and Storyboard',
    price: rand('video-script-storyboard'),
    description: priceItem('video-script-storyboard').includes[0],
  },
  {
    name: 'Edit-Only and Post Production',
    price: rand('video-edit-only'),
    description: priceItem('video-edit-only').includes[0],
  },
  {
    name: 'Subtitles and Translation',
    price: rand('video-subtitles'),
    description: priceItem('video-subtitles').includes[0],
  },
  {
    name: 'Extra Social Cutdowns',
    price: rand('video-extra-cutdowns'),
    description: priceItem('video-extra-cutdowns').includes[0],
  },
];

export const SERVICES: Array<{ title: string; body: string; href?: string; linkLabel?: string }> = [
  {
    title: 'Corporate and Company Videos',
    body: `Company films, culture videos and internal communication pieces. The corporate video package covers a ${lc(line('video-corporate', /two-camera/))}, with ${lc(line('video-corporate', /^Scripting/))}.`,
    href: '/pricing/corporate-video-pretoria',
    linkLabel: 'Corporate video prices',
  },
  {
    title: 'Event Videography',
    body: `Conferences, launches, awards evenings and expos in Pretoria and Centurion. Event coverage is ${lc(line('video-event', /^Up to/))}, with a ${lc(line('video-event', /^Highlights/))}.`,
  },
  {
    title: 'Brand Story Films',
    body: `The brand story video is a ${lc(line('video-brand', /^Half-day/))} cut into a ${lc(line('video-brand', /second finished film/))}, with ${lc(line('video-brand', /^Licensed music/))}.`,
  },
  {
    title: 'Drone and Aerial Footage',
    body: `Aerial footage for property, construction and large venues, useful when a site is too big to make sense from the ground. It can be added to a video shoot ${randInline('video-drone-addon')}, or booked as a standalone drone package.`,
    href: '/pricing/drone-video-pretoria',
    linkLabel: 'Drone video packages and prices',
  },
  {
    title: 'Social Media Video',
    body: `Vertical 9:16 cutdowns for Reels and TikTok. The corporate package includes ${lc(line('video-corporate', /^Three social/))}, and extra cutdowns are ${randInline('video-extra-cutdowns')}.`,
  },
  {
    title: 'Video Editing and Post-Production',
    body: `Already have footage? Edit-only work is ${randInline('video-edit-only')}: ${lc(priceItem('video-edit-only').includes[0])}. Subtitles are an add-on too, priced below.`,
  },
];

/*
  Four steps, and each one says only what the catalogue or the quote terms
  state. Revision rounds are named for the two packages that list them, and the
  event package, which lists none, is not described as having any.
*/
export const PROCESS = [
  {
    step: '01',
    title: 'Brief and Quote',
    body: 'You tell us what the video needs to do, who it is for and where it will run. We send a written quote before anything is booked.',
  },
  {
    step: '02',
    title: 'The Shoot',
    body: `Filming is in Pretoria or Centurion. Event coverage is ${lc(line('video-event', /^Up to/))}, the brand story video is a ${lc(line('video-brand', /^Half-day/))} and the corporate package is a ${lc(line('video-corporate', /two-camera/))}.`,
  },
  {
    step: '03',
    title: 'Edit and Grade',
    body: `The brand story video includes ${lc(line('video-brand', /^Licensed music/))}. If you already have footage, edit-only work covers cutting and grading it.`,
  },
  {
    step: '04',
    title: 'Revisions and Delivery',
    body: `The brand story package includes ${lc(line('video-brand', /revision/i))} and the corporate package includes ${lc(line('video-corporate', /revision/i))}. Event coverage includes a ${lc(line('video-event', /^Next-day/))} and ${lc(line('video-event', /^Raw/))}.`,
  },
];

export const RELATED_SERVICES = [
  {
    title: 'Photography',
    description: 'Product, corporate and event photography from the same studio.',
    href: '/photography-services-pretoria',
    anchor: 'View photography services',
  },
  {
    title: 'Corporate Video Pricing',
    description: 'Detailed package breakdown for corporate and company profile films.',
    href: '/pricing/corporate-video-pretoria',
    anchor: 'See corporate video pricing',
  },
  {
    title: 'Drone Video',
    description: 'Aerial video packages for property, construction and large sites.',
    href: '/pricing/drone-video-pretoria',
    anchor: 'See drone video pricing',
  },
  {
    title: 'Social Media Design',
    description: 'Templates and monthly packages for your social channels.',
    href: '/pricing/social-media-pretoria',
    anchor: 'See social media design',
  },
  {
    title: 'Graphic Design',
    description: 'Logos and brand artwork from the same studio.',
    href: '/pricing/graphic-design-pretoria',
    anchor: 'See graphic design pricing',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does videography cost in Pretoria?',
    answer: `Event coverage is ${rand('video-event')}, a brand story video is ${rand('video-brand')} and a corporate video package is ${rand('video-corporate')}. Aerial footage, a second camera operator, scriptwriting, edit-only work, subtitles and extra social cutdowns are add-ons with their own prices on the videography services page.`,
  },
  {
    question: 'Do you travel outside Pretoria for shoots?',
    answer: `Yes, by arrangement. We film in Pretoria and Centurion with no extra travel charge. Elsewhere in South Africa travel has a cost, which we list separately in the quote and agree with you before anything is booked. If you already have footage, we can edit and colour grade it remotely. Edit-only work is ${randInline('video-edit-only')}.`,
  },
  {
    question: 'How long does a video project take?',
    answer: `It depends on the scope: the number of shoot days, the length of the film and how many rounds of changes you need. Event coverage includes a ${lc(line('video-event', /^Next-day/))}. For other projects we confirm the schedule when your deposit books the job.`,
  },
  {
    question: 'Do you write the script, or do we?',
    answer: `The corporate video package includes ${lc(line('video-corporate', /^Scripting/))}. For other videos, scriptwriting and a shot-by-shot storyboard is an add-on ${randInline('video-script-storyboard')}. If you already have an approved script, we shoot to it.`,
  },
  {
    question: 'Can you add drone footage to a video?',
    answer: `Yes. Aerial footage is an add-on ${randInline('video-drone-addon')} and is cut into your film. Drone video on its own is sold as separate packages on our drone video page, and the Starter package is ${rand('drone-starter')}.`,
  },
  {
    question: 'What do we get at the end of a video project?',
    answer: `The brand story package includes a ${lc(line('video-brand', /second finished film/))}. The corporate package includes a ${lc(line('video-corporate', /main film/))} and ${lc(line('video-corporate', /^Three social/))}. Event coverage includes a ${lc(line('video-event', /^Highlights/))}, a ${lc(line('video-event', /^Next-day/))} and ${lc(line('video-event', /^Raw/))}. Extra vertical 9:16 versions for Reels and TikTok are ${randInline('video-extra-cutdowns')}.`,
  },
  {
    question: 'Do you also do photography on the same day?',
    answer:
      'Yes. We can plan video and stills for the same day and location. Photography has its own published prices on our photography page.',
  },
  {
    question: 'How do I book a video?',
    answer: `Use the contact page or call ${BUSINESS.phoneDisplay}. Tell us what the video needs to do, where it will be filmed and when, and we will send a written quote.`,
  },
];

export const META_DESCRIPTION = `Video production in Pretoria: event coverage ${rand('video-event')}, brand story films ${rand('video-brand')} and corporate video ${rand('video-corporate')}. Filmed in Pretoria and Centurion. Get a quote.`;

/**
 * The Service node. The studio is described once, as the LocalBusiness with
 * this @id (see LOCAL_BUSINESS in src/data/business.ts), so the provider is a
 * reference and never a second copy of the address, phone number and map pin.
 * Filming is in person only in Pretoria and Centurion.
 */
export const SERVICE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Videography and Video Production in Pretoria',
  serviceType: 'Videography',
  description:
    'Corporate video, event videography, brand films, aerial footage and post production from the WL CreationX studio in Waterkloof Glen, Pretoria.',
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
