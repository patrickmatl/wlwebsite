import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from '@/data/business';
import { findPriceItem, formatPrice, STANDARD_INCLUSIONS, type PriceItem } from '@/data/pricing';
import type { FAQ } from '@/data/serviceFAQs';

/*
  Every price and every list of what an item includes on this page is read from
  pricing.ts rather than typed, so the page, the quote agent and the metadata
  cannot drift apart. A missing id fails the build instead of printing
  "undefined" on a live page.

  Scope. This is the price page for graphic design. The homepage owns the
  company, agency and designer wording, and the logo page owns logo design as a
  topic, so this page keeps to prices, packages and what is in them. It also
  holds the single items the retired visual communication page used to list
  (corporate identity packs, logos, stationery, print and digital pieces, the
  extra round of changes), because the catalogue points those items here now.

  The FAQ below is the only FAQ on the page. page.tsx prints this same array in
  full and hands it to generateFAQSchema, so the FAQPage JSON-LD cannot contain
  a question the reader cannot see. Add a question only if the answer is in
  pricing.ts or is wording the owner has already approved.

  Say each point once. The opening gives the headline prices and what a quote
  includes, the rows carry the detail, and the FAQ answers questions the rows do
  not. The ownership sentence is in the "Included" list only, and printing is
  explained in the FAQ only. Revisions are the one repeat: the opening, the
  "Included" list and the FAQ all say what pricing.ts says, because D5 allows no
  other wording.

  Revisions: pricing.ts says two rounds of changes are built into every quoted
  price and that an extra round costs extra. The Professional package lists
  three rounds itself; the other two list none, so this page says nothing more
  about revisions than that.

  Ownership: the only sentence about ownership and working files is the
  STANDARD_INCLUSIONS wording, used word for word and never paraphrased. It
  appears once, in the "Included in every design project" list. No software
  brands and no file formats are named.

  Timelines: the catalogue states none, so this page states none. A standard
  turnaround is an owner decision (D5).

  Proof: no client names, logos, photos or results are shown. The one block that
  did show named logos is switched off, see PORTFOLIO_LOGOS.

  Items left off on purpose: cv-design, doc-template and invoice-template are
  not listed here. Their includes promise editable files or name a software
  product, which the ownership rule does not allow. They stay in the catalogue
  for the quote agent and are listed in the hand-over notes for the owner.
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`pricing/graphic-design-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). These pages use commas. */
const GROUPING_SPACES = new RegExp(`[${String.fromCharCode(0xa0, 0x202f)}]`, 'g');
const rand = (id: string) => formatPrice(priceItem(id)).replace(GROUPING_SPACES, ',');

/** Mid-sentence form: a leading "From" becomes "from". */
const randInline = (id: string) => rand(id).replace(/^From /, 'from ');

export const PAGE_PATH = '/pricing/graphic-design-pretoria';
export const PAGE_URL = `${BUSINESS.url}${PAGE_PATH}`;

/* ------------------------------------------------------------------ */
/* Opening                                                             */
/* ------------------------------------------------------------------ */

export const INTRO = `A flyer starts ${randInline('flyer')}. A logo with two concepts is ${rand('logo-2')}, and the Essential design package starts ${randInline('design-essential')}. Two rounds of changes are built into the quoted price; an extra round is ${rand('extra-revision')}. Printing is not included and is quoted separately.`;

export const INTRO_NOTE = `WL CreationX has been a Pretoria design studio since ${BUSINESS.foundedYear}. A "from" price is where a quote starts.`;

/* ------------------------------------------------------------------ */
/* Price rows                                                          */
/* ------------------------------------------------------------------ */

export type PriceRow = {
  id: string;
  /** Name shown on the page and sent with an enquiry. */
  name: string;
  price: string;
  includes: string[];
  note?: string;
  /** false hides the Enquire button, for a line that is only sold alongside a design job. */
  enquire?: boolean;
};

function row(
  id: string,
  name: string,
  extra: { price?: string; note?: string; enquire?: boolean } = {},
): PriceRow {
  return {
    id,
    name,
    price: extra.price ?? rand(id),
    includes: [...priceItem(id).includes],
    ...(extra.note ? { note: extra.note } : {}),
    ...(extra.enquire === false ? { enquire: false } : {}),
  };
}

/*
  No package carries a "Most Popular" badge: nothing in the repo records which
  package clients choose, so the badge would be an invented statistic.
*/
export const PACKAGES = [
  { name: 'Essential Design Package', id: 'design-essential' },
  { name: 'Professional Design Package', id: 'design-professional' },
  { name: 'Enterprise Design Package', id: 'design-enterprise' },
].map(({ name, id }) => ({ id, name, price: rand(id), features: [...priceItem(id).includes] }));

export const PACKAGES_LEAD =
  'Each package starts with a logo. Essential gives you two concepts to choose from, Professional four and Enterprise six.';

export const LOGO_LEAD = 'Logos are priced by the number of concepts you choose from. You pick one and we finish it.';

export const LOGO_ROWS: PriceRow[] = [
  row('logo-2', 'Logo design, 2 concepts'),
  row('logo-4', 'Logo design, 4 concepts'),
  row('logo-6', 'Logo design, 6 concepts'),
  row('logo-redraw', 'Logo redraw'),
];

export const IDENTITY_LEAD =
  'A logo with a business card, letterhead and email signature, priced as one bundle. The three packs differ only in how many logo concepts you choose from.';

export const IDENTITY_ROWS: PriceRow[] = ['ci-1', 'ci-2', 'ci-3'].map((id) => row(id, priceItem(id).name));

export const STATIONERY_LEAD = 'Single items, for when a full pack is more than you need.';

export const STATIONERY_ROWS: PriceRow[] = [
  row('business-card', 'Business card design'),
  row('letterhead', 'Letterhead design'),
  row('email-sig-static', 'Email signature, static image'),
  row('email-sig-html', 'Email signature, interactive HTML', { note: priceItem('email-sig-html').notes }),
];

/** The print and digital pieces the old visual communication page listed. */
export const PRINT_LEAD = 'Single pieces for print and for screen. Each price is for the design only.';

export const PRINT_ROWS: PriceRow[] = [
  'flyer',
  'publication-advert',
  'digital-flyer',
  'poster',
  'signage',
  'brochure',
  'company-folder',
].map((id) => row(id, priceItem(id).name, { note: priceItem(id).notes }));

/** Social media is design only here: the catalogue sells design only. */
export const SYSTEM_ROWS: PriceRow[] = [
  row('brand-guidelines', 'Brand guidelines document'),
  row('social-graphics-monthly', 'Social media graphics, monthly', {
    price: `From ${rand('social-graphics-monthly')}`,
    note: 'Design only.',
  }),
];

/**
 * Printing is bought in, so it is never quoted from a list, and the FAQ explains
 * why. The extra round has no Enquire button: it is only sold alongside a design
 * job, and its price is already in the opening and in the FAQ.
 */
export const EXTRA_ROWS: PriceRow[] = [
  row('extra-revision', 'Extra round of changes', { enquire: false }),
  row('print-supply', priceItem('print-supply').name, { price: 'Quoted per job' }),
];

/** What every design project includes, exactly as pricing.ts words it. */
export const INCLUDED_IN_EVERY_PROJECT: string[] = [...STANDARD_INCLUSIONS];

/* ------------------------------------------------------------------ */
/* Metadata                                                            */
/* ------------------------------------------------------------------ */

/**
 * The title quotes the cheapest piece of design work on the page. It is worked
 * out from the priced rows above instead of being named, so a catalogue change
 * cannot leave a wrong "From" price in the search result. Only one-off prices
 * count. The extra round of changes is an add-on, and the catalogue treats it as
 * the price floor for a whole deliverable, so it never sets the headline. The
 * monthly social graphics line is a retainer, not a one-off piece.
 */
function lowestDesignPiece(): PriceItem {
  const rows = [...PACKAGES, ...LOGO_ROWS, ...IDENTITY_ROWS, ...STATIONERY_ROWS, ...PRINT_ROWS, ...SYSTEM_ROWS];
  let lowest: PriceItem | null = null;
  for (const { id } of rows) {
    const item = priceItem(id);
    if (item.amount === null || (item.unit !== 'fixed' && item.unit !== 'from')) continue;
    if (lowest === null || (lowest.amount !== null && item.amount < lowest.amount)) lowest = item;
  }
  if (lowest === null) throw new Error('pricing/graphic-design-pretoria: no one-off design price found for the title');
  return lowest;
}

/** "R950": the amount of the cheapest design piece, whether the catalogue marks it fixed or "from". */
const LOWEST_DESIGN_PRICE = rand(lowestDesignPiece().id).replace(/^From /, '');

/**
 * The /pricing layout adds " | WL CreationX" to every child title, so the
 * brand is left out here.
 */
export const META_TITLE = `Graphic Design Prices Pretoria | From ${LOWEST_DESIGN_PRICE}`;
export const OG_TITLE = `${META_TITLE} | ${BUSINESS.name}`;

/** A fixed price carries no "from": the logo is quoted at its exact catalogue price. */
export const META_DESCRIPTION = `Graphic design prices in Pretoria: flyers ${randInline('flyer')}, a two-concept logo at ${rand('logo-2')} and design packages ${randInline('design-essential')}. Printing is not included.`;

/* ------------------------------------------------------------------ */
/* Examples                                                            */
/* ------------------------------------------------------------------ */

/*
  Proof block, switched off. Nothing in the repo records that the businesses
  named on the logo artwork are the studio's own work or that they agree to be
  shown (owner decisions D6 and D7), so this list is empty and page.tsx hides
  the whole section. The six files below are in public/images/logos, and the
  alt text was checked against each file. Put them back once the owner
  confirms.

    Logo1.webp   Zonke Still Water logo: a navy letter Z with a blue water droplet at its base
    Logo2.webp   Lemon Recruitment logo: a yellow lemon slice inside a navy circle with a single leaf
    Logo6.webp   Segwagwa Properties logo: a green frog peering over the roof of a blue house
    Logo8.webp   Indlovu Logistics logo: a navy elephant head surrounded by orange cardboard boxes
    Logo13.webp  Chiedza Consulting logo: a golden sun with leaf and wave shapes on a dark navy background
    Logo14.webp  Mokoena Farming logo: a farmhouse, hills and birds inside a navy circle above ploughed rows
*/
export const PORTFOLIO_LOGOS: { src: string; alt: string }[] = [];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const FAQS: FAQ[] = [
  {
    question: 'How much does graphic design cost?',
    answer: `A flyer starts ${randInline('flyer')}. A logo is ${rand('logo-2')} for two concepts, ${rand('logo-4')} for four and ${rand('logo-6')} for six. The corporate identity packs are ${rand('ci-1')}, ${rand('ci-2')} and ${rand('ci-3')}. The Essential design package starts ${randInline('design-essential')}, Professional ${randInline('design-professional')} and Enterprise ${randInline('design-enterprise')}.`,
  },
  {
    question: 'What is the difference between a corporate identity pack and a design package?',
    answer:
      'A corporate identity pack is a logo with a business card, letterhead and email signature. A design package also starts with a logo, then adds social media pieces and brand guidelines. Essential includes a business card. Professional covers complete stationery and a brochure or flyer design. Enterprise covers a complete brand identity, marketing collateral, packaging design and website graphics. If you only need a logo, order the logo on its own.',
  },
  {
    question: 'How many rounds of changes are included?',
    answer: `Two rounds of changes are built into the quoted price. The Professional design package lists three. An extra round is ${rand('extra-revision')}.`,
  },
  {
    question: 'Is printing included?',
    answer:
      'No. Printing is bought in from trade printers, so it is quoted per job once we have your quantity, size, stock and finish. Design and print appear as separate lines on your quote.',
  },
  {
    question: 'Can you work with my existing logo and brand?',
    answer: `Yes. We design new pieces to match the logo and brand guidelines you already have. If the logo itself needs rebuilding, a logo redraw is ${rand('logo-redraw')}: we redraw it and supply print-ready files.`,
  },
  {
    question: 'Can you work with a business outside Pretoria?',
    answer:
      'Yes. We meet clients in person at the studio in Waterkloof Glen, and we work with businesses elsewhere in South Africa by video call and email. On-site work outside Pretoria is by arrangement, with travel costed and agreed with you first.',
  },
];

/* ------------------------------------------------------------------ */
/* Related pages                                                       */
/* ------------------------------------------------------------------ */

export const RELATED_SERVICES = [
  {
    title: 'Logo Design',
    description: `A logo with two concepts is ${rand('logo-2')}. The logo page covers what you receive and how a project runs.`,
    href: '/logo-design-pretoria',
    anchor: 'See Logo Design',
  },
  {
    title: 'Company Profile Design',
    description: `${rand('company-profile')}, with two unique options and print-ready files.`,
    href: '/company-profile-design-pretoria',
    anchor: 'See Company Profile Design',
  },
  {
    title: 'Brand Identity',
    description: `Six fixed-price brand identity packages, starting at ${rand('brand-standard-essentials')}.`,
    href: '/branding-solutions-pretoria',
    anchor: 'See Brand Identity',
  },
  {
    // The card describes what the linked print design page prices.
    title: 'Print Design',
    description: 'Flyers, posters, brochures, a company folder, menus, calendars, pull-up banners and signage, each with its own price.',
    href: '/pricing/print-design-pretoria',
    anchor: 'See Print Design',
  },
  {
    title: 'Packaging Design',
    description: `Label and sleeve design for one product starts ${randInline('packaging')}. A range of three to five products is ${rand('packaging-range')}.`,
    href: '/pricing/packaging-design-pretoria',
    anchor: 'See Packaging Design',
  },
  {
    title: 'Marketing Materials',
    description: `Stationery, social media templates and brochure design in three packages, starting at ${rand('materials-essential')}.`,
    href: '/pricing/marketing-materials-pretoria',
    anchor: 'See Marketing Materials',
  },
];

/* ------------------------------------------------------------------ */
/* Close                                                               */
/* ------------------------------------------------------------------ */

export const CLOSING_LEAD =
  'Tell us what you need and we will confirm what it costs in writing before any work begins. You are welcome to meet us at the studio; message us first and we will set a time.';

export const STUDIO_LINE = `${FULL_ADDRESS}. Open ${OPENING_HOURS_TEXT}. Closed on Sundays.`;

/* ------------------------------------------------------------------ */
/* Service JSON-LD                                                     */
/* ------------------------------------------------------------------ */

/**
 * One Offer per priced row on the page, built from the same catalogue ids, so
 * the markup cannot show a price the reader cannot see. Quoted-on-request items
 * carry no Offer. A "from" price is a minPrice, never a flat price.
 */
function offerFor(name: string, id: string) {
  const { amount, unit } = priceItem(id);
  if (amount === null) return null;
  const base = { '@type': 'Offer', name, url: PAGE_URL, priceCurrency: 'ZAR' } as const;
  if (unit === 'from') {
    return { ...base, priceSpecification: { '@type': 'PriceSpecification', minPrice: amount, priceCurrency: 'ZAR' } };
  }
  return { ...base, price: amount };
}

const OFFER_SOURCES: { name: string; id: string }[] = [
  ...PACKAGES.map(({ name, id }) => ({ name, id })),
  ...LOGO_ROWS.map(({ name, id }) => ({ name, id })),
  ...IDENTITY_ROWS.map(({ name, id }) => ({ name, id })),
  ...STATIONERY_ROWS.map(({ name, id }) => ({ name, id })),
  ...PRINT_ROWS.map(({ name, id }) => ({ name, id })),
  { name: 'Brand guidelines document', id: 'brand-guidelines' },
  { name: 'Extra round of changes', id: 'extra-revision' },
];

export const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Graphic design in Pretoria',
  serviceType: 'Graphic design',
  url: PAGE_URL,
  description:
    'Logo design, corporate identity packs, business stationery and design packages from the WL CreationX studio in Waterkloof Glen, Pretoria, with published prices in rand.',
  provider: { '@id': `${BUSINESS.url}/#business` },
  areaServed: BUSINESS.areaServed,
  offers: OFFER_SOURCES.map(({ name, id }) => offerFor(name, id)).filter(
    (offer): offer is NonNullable<typeof offer> => offer !== null,
  ),
};
