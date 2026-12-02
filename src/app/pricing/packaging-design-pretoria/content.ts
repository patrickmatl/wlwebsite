import { CURRENCY, STANDARD_INCLUSIONS, findPriceItem, formatPrice, type PriceItem } from '@/data/pricing';

/*
  Every price and every list of inclusions on this page is read from pricing.ts,
  so the page, the layout metadata, the structured data and the quote agent
  cannot drift apart. A missing id fails the build instead of printing
  "undefined" on a live page.

  The FAQ below is the only FAQ on the page. page.tsx renders this same array
  and builds the FAQPage JSON-LD from it, so the schema cannot hold a question
  the reader cannot see.
*/
export const PAGE_URL = 'https://wlcreationx.co.za/pricing/packaging-design-pretoria';

function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`pricing/packaging-design-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). The price pages write them with a comma. */
const rand = (item: PriceItem) => formatPrice(item).replace(/[  ]/g, ',');

/** Mid-sentence form: a leading "From" becomes "from", so "from" is never dropped. */
const randInline = (item: PriceItem) => rand(item).replace(/^From /, 'from ');

/**
  A line of STANDARD_INCLUSIONS, found by its opening words so that reordering
  the list in pricing.ts cannot swap the lines. This is the only wording the
  page uses for revisions and for file ownership: it is never paraphrased.
*/
function standardInclusion(opening: string): string {
  const line = STANDARD_INCLUSIONS.find((s) => s.startsWith(opening));
  if (!line) throw new Error(`pricing/packaging-design-pretoria: STANDARD_INCLUSIONS has no line starting "${opening}"`);
  return line;
}

/** "Two rounds of changes built into the quoted price" */
export const TWO_ROUNDS = standardInclusion('Two rounds of changes');
/** The same line as a sentence, for running text. */
export const TWO_ROUNDS_SENTENCE = `${TWO_ROUNDS.replace(' built into', ' are built into')}.`;
/** The one file-ownership sentence the site may use, word for word. */
export const OWNERSHIP_SENTENCE = `${standardInclusion('You own the artwork')}.`;

const LABEL = priceItem('packaging');
const CARTON = priceItem('packaging-carton');
const RANGE = priceItem('packaging-range');
const FULL = priceItem('packaging-full');
const STICKERS = priceItem('sticker-sheet');
const HANGTAG = priceItem('hangtag-bag');
const MOCKUP = priceItem('packaging-3d-mockup');
const EXTRA_LABEL = priceItem('packaging-label-extra');
const INSERT = priceItem('packaging-insert');

export const META_TITLE = `Packaging Design Pretoria | ${rand(LABEL)}`;
export const META_DESCRIPTION = `Packaging design in Pretoria: labels ${randInline(LABEL)}, cartons ${rand(CARTON)}, 3–5 product ranges ${rand(RANGE)}. Built on your printer’s dieline, with print-ready artwork.`;

export type IconKey = 'box' | 'box-open' | 'gift' | 'sticky-note' | 'tag';

/** What the enquiry button reports as the listed price. A quoted-on-request item has none. */
const buttonPrice = (item: PriceItem) => (item.amount === null ? undefined : randInline(item));

export const PACKAGES: {
  name: string;
  price: string;
  buttonPrice?: string;
  priceNote: string;
  features: string[];
  icon: IconKey;
}[] = [
  {
    name: 'Single Product',
    price: rand(LABEL),
    buttonPrice: buttonPrice(LABEL),
    priceNote: 'one label or sleeve',
    features: [...LABEL.includes, TWO_ROUNDS],
    icon: 'box',
  },
  {
    name: 'Product Range (3–5)',
    price: rand(RANGE),
    buttonPrice: buttonPrice(RANGE),
    priceNote: '3 to 5 products',
    features: [...RANGE.includes, TWO_ROUNDS],
    icon: 'box-open',
  },
  {
    name: 'Full System (6+)',
    price: rand(FULL),
    buttonPrice: buttonPrice(FULL),
    priceNote: '6 or more products, scoped on a call',
    features: [...FULL.includes, TWO_ROUNDS],
    icon: 'gift',
  },
];

export const OTHER_ITEMS: {
  name: string;
  price: string;
  buttonPrice?: string;
  includes: string[];
  icon: IconKey;
}[] = [
  {
    name: 'Folding Carton / Box (single product)',
    price: rand(CARTON),
    buttonPrice: buttonPrice(CARTON),
    includes: [...CARTON.includes],
    icon: 'box-open',
  },
  {
    name: 'Sticker / Label Sheet',
    price: rand(STICKERS),
    buttonPrice: buttonPrice(STICKERS),
    includes: [...STICKERS.includes],
    icon: 'sticky-note',
  },
  {
    name: 'Hang Tag & Shopping Bag',
    price: rand(HANGTAG),
    buttonPrice: buttonPrice(HANGTAG),
    includes: [...HANGTAG.includes],
    icon: 'tag',
  },
];

export const ADDITIONAL_SERVICES: {
  name: string;
  price: string;
  buttonPrice?: string;
  description: string;
}[] = [
  {
    name: '3D Mockup Rendering',
    price: rand(MOCKUP),
    buttonPrice: buttonPrice(MOCKUP),
    description: MOCKUP.includes[0],
  },
  {
    name: 'Additional Label Design',
    price: rand(EXTRA_LABEL),
    buttonPrice: buttonPrice(EXTRA_LABEL),
    description: `An extra label for a product already in your packaging project, such as a new flavour, size or variant. ${EXTRA_LABEL.includes[0]}.`,
  },
  {
    name: 'Package Insert',
    price: rand(INSERT),
    buttonPrice: buttonPrice(INSERT),
    description: INSERT.includes[0],
  },
];

/*
  One Offer per catalogue item the page prices. packaging-full is quoted on
  request, so it carries no Offer. "From" items publish a minimum price.
*/
export const OFFERS = [LABEL, CARTON, RANGE, STICKERS, HANGTAG, MOCKUP, EXTRA_LABEL, INSERT].map((item) => {
  if (item.amount === null) {
    throw new Error(`pricing/packaging-design-pretoria: "${item.id}" has no amount, so it cannot be an Offer`);
  }
  return item.unit === 'from'
    ? {
        '@type': 'Offer',
        name: item.name,
        url: PAGE_URL,
        priceCurrency: CURRENCY,
        priceSpecification: { '@type': 'PriceSpecification', minPrice: item.amount, priceCurrency: CURRENCY },
      }
    : { '@type': 'Offer', name: item.name, url: PAGE_URL, price: item.amount, priceCurrency: CURRENCY };
});

export const GUIDE_URL = '/creative-industry-blog-pretoria/packaging-design-checklist-south-africa';

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'How much does packaging design cost in Pretoria?',
    a: `With us, a label or sleeve for one product is ${randInline(LABEL)} and a folding carton or box for one product is ${rand(CARTON)}. A range of three to five products built on one design system is ${rand(RANGE)}. Ranges of six or more products are quoted after a short call, because the number of products and pack formats sets the price. Add-ons are priced separately: photorealistic 3D mockup rendering is ${rand(MOCKUP)}, an extra label variant is ${rand(EXTRA_LABEL)} and a package insert is ${rand(INSERT)}.`,
  },
  {
    q: 'What do I need to have ready before we start?',
    a: 'The product facts (name, what it is, net quantity, variants), all the text that goes on the pack, your logo and brand colours if you have them, a barcode number if you sell through retailers, and the dieline or label size from your printer. If some of it is missing we can still start on concepts, but the final artwork cannot be finished until it arrives. Our packaging design checklist lists everything in detail.',
  },
  {
    q: 'Do you supply the dieline?',
    a: 'The dieline should come from your printer or packaging supplier, because it has to match their cutting tools and the exact container or carton you are buying. For a folding carton we build the structural dieline to the printer\'s specification. If you have not chosen a printer yet, tell us early and we will help you work out what to ask for.',
  },
  {
    q: 'Can you make sure my label is legally compliant?',
    a: 'No. We are designers, not regulatory advisers, so we cannot confirm that a label meets the rules for your product. You supply the wording and confirm it with the relevant authority or your own adviser. We lay out the space for the information you give us, set it in sizes that stay legible, and place exactly what you approve. The folding carton price includes barcode and regulatory panel setup.',
  },
  {
    q: 'What files do I get at the end?',
    a: `${OWNERSHIP_SENTENCE} The print-ready files follow your printer's specification, so send us their specification sheet at the start.`,
  },
  {
    q: 'How many revisions are included?',
    a: `${TWO_ROUNDS_SENTENCE} A round is one consolidated set of changes from you, which we then apply. Extra rounds can be added if you need them, and we will tell you before any extra cost applies.`,
  },
  {
    q: 'How long does a packaging design project take?',
    // No timeline and no turnaround figure: the quote terms carry none, so the answer says
    // only what the job depends on. A timeline sentence waits for an owner decision (D5).
    a: 'It depends on how many products are in the job and on how quickly the brief, the product facts and the dieline reach us. A range takes longer than a single product because each product needs its own artwork.',
  },
  {
    q: 'Do you offer 3D mockups?',
    a: `Yes. 3D mockup rendering is an add-on at ${rand(MOCKUP)}: photorealistic renderings of your pack from several angles, so you can see the design before you print. If you need real photographs of the printed product for an online shop, our product photography service covers that.`,
  },
  {
    q: 'Can you redesign my existing packaging?',
    a: 'Yes. Send us photos of the current pack, the printer\'s dieline and anything you know about what works and what does not. We can keep the elements your customers recognise, such as colour or logo position, and fix layout, legibility and range consistency around them.',
  },
  {
    q: 'Do you work with businesses outside Pretoria?',
    a: 'Our studio is at 194 Bancor Ave, Waterkloof Glen, Pretoria, and you can book a time to meet us there. Packaging artwork is delivered digitally, so a project anywhere in South Africa can run by video call and email. If you need us on site outside Pretoria, that is possible by arrangement, with travel costed and agreed with you first.',
  },
];
