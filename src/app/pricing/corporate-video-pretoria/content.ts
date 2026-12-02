import { findPriceItem, formatPrice, type PriceItem } from '@/data/pricing';

/*
  Every price and every list of inclusions on this page is read from pricing.ts,
  so the page, the layout metadata and the quote agent cannot drift apart. A
  missing id fails the build instead of printing "undefined" on a live page.

  layout.tsx and page.tsx both import from here, so the price format is decided
  in one place.
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`corporate-video-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). The price pages write them with a comma. */
const rand = (item: PriceItem) => formatPrice(item).replace(/[  ]/g, ',');

/** Mid-sentence form: a leading "From" becomes "from", so "from" is never dropped. */
const randInline = (item: PriceItem) => rand(item).replace(/^From /, 'from ');

/**
  The revision rounds an item's inclusions state, written the same way for every
  package ("1 revision round", "2 revision rounds"). The number is read from the
  catalogue line, so it cannot drift either.
*/
function revisionRounds(item: PriceItem): string {
  const line = item.includes.find((i) => /revision/i.test(i));
  const count = line?.match(/\d+/)?.[0];
  if (!line || !count) {
    throw new Error(`corporate-video-pretoria: "${item.id}" does not state its revision rounds in pricing.ts`);
  }
  return `${count} revision ${count === '1' ? 'round' : 'rounds'}`;
}

// Tier names are this page's own labels. The catalogue ids behind them are
// corporate-video-starter, video-brand and video-corporate.
const STARTER = priceItem('corporate-video-starter');
const BUSINESS_TIER = priceItem('video-brand');
const PREMIUM = priceItem('video-corporate');

const DRONE_ADDON = priceItem('video-drone-addon');
const SCRIPT = priceItem('video-script-storyboard');
const EDIT_ONLY = priceItem('video-edit-only');
const SUBTITLES = priceItem('video-subtitles');
const EXTRA_CUTDOWNS = priceItem('video-extra-cutdowns');
const LOGO_STING = priceItem('logo-sting');

export const META_DESCRIPTION = `Corporate video production in Pretoria from ${rand(STARTER)}. Three published packages: a 1-minute film, a 60–90 second brand film and a 2–3 minute corporate film.`;

export const PACKAGES = [
  { name: 'Starter', item: STARTER },
  { name: 'Business', item: BUSINESS_TIER },
  { name: 'Premium', item: PREMIUM },
].map(({ name, item }) => ({ name, price: rand(item), features: [...item.includes] }));

/*
  What is sold on top of a package. Labels are this page's own; the prices come
  from the catalogue. The catalogue calls the subtitles item "Subtitles and
  translation", but its inclusions promise subtitles only, so the label says so.
*/
export const ADD_ONS = [
  { label: 'Scriptwriting and storyboard', price: randInline(SCRIPT) },
  { label: 'Drone footage', price: randInline(DRONE_ADDON) },
  { label: 'Edit-only post production', price: randInline(EDIT_ONLY) },
  { label: 'Subtitles', price: randInline(SUBTITLES) },
  { label: 'Extra vertical social cutdowns', price: randInline(EXTRA_CUTDOWNS) },
  { label: 'Animated logo sting', price: randInline(LOGO_STING) },
];

export const RELATED_SERVICES = [
  {
    href: '/pricing/drone-video-pretoria',
    anchor: 'Drone Video',
    title: 'Drone Video Services',
    description: 'Aerial filming on its own, from a starter shoot of up to 1 hour to a full-day aerial shoot.',
  },
  {
    href: '/pricing/photography-pretoria',
    anchor: 'Photography',
    title: 'Photography Services',
    // Describes what that page shows: three session packages. It has no event shoot.
    description: 'Photography sessions at three set prices, from a one-hour shoot to a half-day.',
  },
  {
    href: '/pricing/product-photography-pretoria',
    anchor: 'Product Photography',
    title: 'Product Photography',
    description: 'Studio-lit product photography with retouched, web-ready files.',
  },
];

// Single source for the visible FAQ and the FAQPage structured data: page.tsx
// renders this array and builds the JSON-LD from it, so they cannot differ.
export const FAQS: { q: string; a: string }[] = [
  {
    q: 'How much does a corporate video cost in Pretoria?',
    a: `The Starter package is ${rand(STARTER)}, the Business package is ${rand(BUSINESS_TIER)} and the Premium package is ${rand(PREMIUM)}. The Starter is a 1-minute film at one Pretoria location. The Business package is a 60–90 second film from a half-day shoot. The Premium package is a 2–3 minute main film from a full-day, two-camera shoot. Add-ons such as drone footage are priced separately.`,
  },
  {
    q: 'How many rounds of revisions are included?',
    a: `It depends on the package. The Starter package includes ${revisionRounds(STARTER)}, the Business package includes ${revisionRounds(BUSINESS_TIER)} and the Premium package includes ${revisionRounds(PREMIUM)}.`,
  },
  {
    q: 'Can drone footage be added to a corporate video?',
    a: `Yes. Drone footage is an add-on to a video package, ${randInline(DRONE_ADDON)}. It adds 4K aerial coverage cut into your film. A drone shoot on its own is a separate service with its own packages.`,
  },
  {
    q: 'Where do you film?',
    a: 'We film on location in Pretoria and Centurion with no extra travel charge. Anywhere else, on-site filming is by arrangement, and we cost and agree the travel with you first.',
  },
  {
    q: 'Do you write the script?',
    a: `Scripting and interview direction are part of the Premium package. Scriptwriting with a shot-by-shot storyboard is also sold separately, ${randInline(SCRIPT)}.`,
  },
  {
    q: 'Can you edit footage we already have?',
    a: `Yes. Edit-only post production is ${randInline(EDIT_ONLY)}. You supply the footage and we cut and grade it.`,
  },
  {
    q: 'Can you add subtitles?',
    a: `Yes. We add burned-in or SRT subtitles in English and Afrikaans, ${randInline(SUBTITLES)}.`,
  },
  {
    q: 'Can you make versions for social media?',
    a: `The Premium package includes three social cutdowns. Extra vertical 9:16 versions for Reels and TikTok cost ${randInline(EXTRA_CUTDOWNS)}.`,
  },
  {
    q: 'Do you make animated logos or explainer videos?',
    a: `An animated logo sting, a 3–5 second intro or outro, is ${randInline(LOGO_STING)}. Explainer and animation videos are scoped on a call, because the length and animation style set the price.`,
  },
];
