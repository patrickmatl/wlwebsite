import { BUSINESS } from '@/data/business';
import { priceItem, rand, randInline, REVISIONS_SENTENCE } from '@/data/faqs/catalogue';
import { clause, figureIn } from '@/data/faqs/terms-clauses';
import { STANDARD_INCLUSIONS } from '@/data/pricing';

/*
  Website prices page. This page owns price, cost and package intent. The web
  design page at /web-design-pretoria owns the studio, the process, ownership
  and local context, so this file only links to it.

  Every rand amount and every list of what a package includes is read from
  pricing.ts through the shared helpers in src/data/faqs/catalogue.ts, and the
  payment figures are read from the quote terms through
  src/data/faqs/terms-clauses.ts. The page, the metadata, the structured data
  and the quote agent therefore cannot drift apart. A missing id fails the
  build instead of printing "undefined" on a live page.

  rand(id) is the price as the catalogue formats it ("From R8,980", "R14,780"),
  for a card, a table cell or the start of a sentence. randInline(id) is the
  same text for the middle of a sentence ("from R8,980"). The few sentences
  whose wording depends on a unit are pinned by the checks below.

  The FAQ below is the only FAQ on the page. page.tsx hands this same array to
  the visible list and to generateFAQSchema, so the FAQPage JSON-LD cannot hold
  a question the reader cannot see.

  What this page does not say, on purpose:
  - Revisions: only the pricing.ts standard, two rounds built into the quoted
    price. The old per-package counts, training sessions and support periods
    are not in the catalogue, so they are gone until the owner confirms them.
  - Turnaround: no week counts and no rush service. pricing.ts carries neither.
  - Ownership: no ownership or file sentence. The web design page covers who
    holds the domain, the hosting and the logins.
  - Landing pages: only the campaign landing page price from pricing.ts.
  - Free consultation and VAT: not mentioned.
*/

function standardLine(startsWith: string): string {
  const line = STANDARD_INCLUSIONS.find((l) => l.startsWith(startsWith));
  if (!line) throw new Error(`pricing/website-design-pretoria: "${startsWith}" is missing from STANDARD_INCLUSIONS`);
  return line;
}

const CHANGES = standardLine('Two rounds of changes');
const ONE_DESIGNER = standardLine('One designer stays');

/*
  Checks that keep a sentence true. Each one fails the build, and its message
  says what to update, rather than leave a wrong sentence on a live page.
*/

// The three business packages all list responsive design and content management, but not the same
// SEO line: the three-page package lists "Basic SEO setup" and the six- and nine-page packages list
// "SEO setup and analytics". BUSINESS_PACKAGES_INCLUDE says exactly that, in the catalogue's words,
// the same way the web design page does. Each check fails the build if pricing.ts changes.
for (const id of ['website', 'website-6', 'website-9']) {
  const listed = priceItem(id).includes.join(' | ');
  for (const needle of [/responsive/i, /content management/i]) {
    if (!needle.test(listed)) {
      throw new Error(
        `pricing/website-design-pretoria: "${id}" no longer lists ${needle}. Update BUSINESS_PACKAGES_INCLUDE.`,
      );
    }
  }
}

/** The catalogue's own SEO line for a package, lower-cased for the middle of a sentence ("basic SEO setup"). */
function seoLine(id: string): string {
  const line = priceItem(id).includes.find((l) => /\bSEO\b/.test(l));
  if (!line) {
    throw new Error(`pricing/website-design-pretoria: "${id}" no longer lists SEO setup. Update BUSINESS_PACKAGES_INCLUDE.`);
  }
  return /^[A-Z][a-z]/.test(line) ? line.charAt(0).toLowerCase() + line.slice(1) : line;
}
const SIX_AND_NINE_SEO = seoLine('website-6');
if (SIX_AND_NINE_SEO !== seoLine('website-9')) {
  throw new Error(
    'pricing/website-design-pretoria: the six- and nine-page packages list different SEO lines. Update BUSINESS_PACKAGES_INCLUDE.',
  );
}
const BUSINESS_PACKAGES_INCLUDE = `All three business packages include responsive design and content management. The three-page package includes ${seoLine('website')}. The six- and nine-page packages include ${SIX_AND_NINE_SEO}.`;

// "Online shops start at R19,780" and "online shops from R19,780" are written for
// a fixed Basic price, because Advanced and Premium cost more. If pricing.ts made
// the Basic shop a "from" price, the sentence would read "from From R19,780".
if (priceItem('ecommerce').unit !== 'fixed') {
  throw new Error(
    'pricing/website-design-pretoria: "ecommerce" is no longer a fixed price. Reword the "online shops start at" and "online shops from" sentences.',
  );
}

// "A page is roughly 400 to 500 words" explains the copywriting price per page.
if (!/400\D{1,3}500 words/.test(priceItem('copywriting').notes ?? '')) {
  throw new Error('pricing/website-design-pretoria: the copywriting note no longer says a page is 400 to 500 words.');
}

/*
  Payment and quote terms. The deposit and the number of days are read from the
  quote terms (terms.ts). The other wording below is a plain-language summary of
  clauses 1, 2, 4 and 5, so each clause it relies on is checked. If terms.ts
  changes, the build fails until this summary is updated and the owner has read it.
*/
const DEPOSIT_PERCENT = figureIn(4, /(\d+)% deposit/);
const QUOTE_VALID_DAYS = figureIn(1, /valid for (\d+) days/);
const TERMS_RELIED_ON: Array<[number, RegExp]> = [
  [1, /the price is fixed for the work described/],
  [1, /changes only if the scope changes/],
  [2, /revised quote before extra work begins/],
  [4, /balance is due on handover/],
  [5, /further rounds are quoted before we start them/],
];
for (const [n, needle] of TERMS_RELIED_ON) {
  if (!needle.test(clause(n))) {
    throw new Error(
      `pricing/website-design-pretoria: terms.ts clause ${n} no longer matches ${needle}. Update PAYMENT_PARAGRAPH and the payment question.`,
    );
  }
}

export const PRICE_YEAR = '2027';
export const PAGE_PATH = '/pricing/website-design-pretoria';
export const PAGE_URL = `${BUSINESS.url}${PAGE_PATH}`;

/* Links to the web design page. Anchor ids follow the pillar spec (A2 section 3.3). */
export const PILLAR_PATH = '/web-design-pretoria';
export const PILLAR_PROCESS = `${PILLAR_PATH}#process`;
export const PILLAR_OWNERSHIP = `${PILLAR_PATH}#ownership`;
export const PILLAR_DESIGN_OR_DEVELOPMENT = `${PILLAR_PATH}#design-or-development`;
/* Other pages, read from the catalogue where it holds the address. */
export const ECOMMERCE_PATH = priceItem('ecommerce').url;
export const PRICING_HUB_PATH = '/pricing';
const COST_GUIDE_PATH = '/creative-industry-blog-pretoria/website-design-cost-pretoria-2026';

export type TextLink = { href: string; text: string };

/*
  Rendered title: "Website Design Cost in South Africa 2027 | From R8,980" (54 characters).
  `absolute` stops the root template adding "| WL CreationX", which would pass 60.
*/
export const PAGE_TITLE = `Website Design Cost in South Africa ${PRICE_YEAR} | ${rand('website')}`;

// "online shops from" names the entry tier: Advanced and Premium cost more.
export const META_DESCRIPTION = `What a website costs in ${PRICE_YEAR}: three pages ${randInline('website')}, six pages ${randInline('website-6')}, nine pages ${randInline('website-9')}, online shops from ${rand('ecommerce')}.`;

export const H1 = 'Website Design Prices and Packages';

export const SUBLINE = `Published rand prices for ${PRICE_YEAR} from our Pretoria studio.`;

/* The direct answer. What the price leaves out is said once, under "Paid separately". */
export const INTRO = `A business website at WL CreationX costs ${randInline('website')} for three pages. Six pages cost ${randInline('website-6')} and nine pages cost ${randInline('website-9')}. A catalogue website is ${randInline('website-catalog')}, and online shops start at ${rand('ecommerce')}. ${BUSINESS_PACKAGES_INCLUDE}`;

export const ON_THIS_PAGE: Array<{ id: string; label: string }> = [
  { id: 'packages-heading', label: 'Packages and prices' },
  { id: 'included-heading', label: 'What is in every quoted price' },
  { id: 'price-factors-heading', label: 'What changes the price' },
  { id: 'fit-heading', label: 'Which package suits you' },
  { id: 'payment-heading', label: 'Payment' },
  { id: 'faq-heading', label: 'Questions' },
];

/* Card titles are labels for the catalogue items named beside them. */
const NAME = {
  three: '3 Page Custom Website',
  six: '6 Page Custom Website',
  nine: '9 Page Custom Website',
  catalogue: 'Catalogue Website',
  shop: 'E-commerce Website, Basic',
} as const;

export type PackageCard = {
  name: string;
  price: string;
  note?: string;
  features: string[];
  link?: TextLink;
};

const PACKAGE_SPECS: Array<{ id: string; name: string; note?: string; link?: TextLink }> = [
  {
    id: 'website',
    name: NAME.three,
    note: 'Starting price. The final price depends on page count and functionality.',
  },
  { id: 'website-6', name: NAME.six },
  { id: 'website-9', name: NAME.nine },
  {
    id: 'website-catalog',
    name: NAME.catalogue,
    note: 'Visitors send an enquiry instead of paying online.',
  },
  {
    id: 'ecommerce',
    name: NAME.shop,
    note: `Advanced is ${randInline('ecommerce-advanced')} and Premium is ${randInline('ecommerce-premium')}.`,
    link: { href: ECOMMERCE_PATH, text: 'Online shop prices' },
  },
];

/* Each card lists the catalogue's own includes for its price item, nothing more. */
export const PACKAGES: PackageCard[] = PACKAGE_SPECS.map(({ id, name, note, link }) => ({
  name,
  price: rand(id),
  note,
  link,
  features: [...priceItem(id).includes],
}));

const ADD_ON_SPECS: Array<{ id: string; name: string; note?: string; link?: TextLink }> = [
  {
    id: 'popia',
    name: 'POPIA compliance setup',
    note: 'Practical website setup, not legal advice.',
  },
  {
    id: 'custom-web-app',
    name: 'Custom web application',
    link: { href: '/pricing/custom-development-pretoria', text: 'Custom development' },
  },
  {
    id: 'maintenance-essential',
    name: 'Website maintenance, Essential',
    note: `Professional is ${randInline('maintenance-professional')} and Enterprise is ${randInline('maintenance-enterprise')}.`,
    link: { href: '/pricing/website-maintenance-pretoria', text: 'Website maintenance plans' },
  },
];

export const ADD_ONS = ADD_ON_SPECS.map(({ id, name, note, link }) => ({
  name,
  price: rand(id),
  note,
  link,
  features: [...priceItem(id).includes],
}));

/*
  Lines that apply to every website we quote: the two pricing.ts standards, word
  for word. The sentences about responsive design, content management and SEO
  setup are about the three business packages only, so they stay in the intro
  and the FAQ and do not sit under a heading that says "every".
*/
export const INCLUDED_IN_PRICE: string[] = [CHANGES, ONE_DESIGNER];

export type PaidSeparatelyItem = { text: string; link?: TextLink };

/* What the quoted price leaves out. Custom web applications have their own card above. */
export const PAID_SEPARATELY: PaidSeparatelyItem[] = [
  { text: 'Hosting and domain registration, paid to the provider' },
  {
    text: `Copywriting, ${rand('copywriting')}. A page is roughly 400 to 500 words.`,
    link: { href: priceItem('copywriting').url, text: 'Copywriting prices' },
  },
  { text: `POPIA compliance setup, ${rand('popia')}` },
  { text: 'Further rounds of changes, quoted before we start them' },
];

/* The starting-price note sits on the three-page card, so it is not repeated here. */
export const PRICE_FACTORS: string[] = [
  'Three, six and nine pages are separate packages. A site that needs a different number of pages is quoted on the brief.',
  'A catalogue website lists your products and takes enquiries. An online shop takes payment, and its Basic, Advanced and Premium packages are priced separately.',
  `Work outside a package is priced on its own. Custom features for an online shop are ${randInline('ecommerce-custom-features')}, and connecting two systems is ${randInline('custom-api-integration')}.`,
];

export type FitRow = { business: string; look: string; price: string };

/* Which package suits which business, with the catalogue price beside each. */
export const FIT: FitRow[] = [
  {
    business: 'A sole practitioner or a new business that needs to be easy to find and to look credible',
    look: NAME.three,
    price: rand('website'),
  },
  { business: 'A business with a page for each main service', look: NAME.six, price: rand('website-6') },
  { business: 'A firm with several service lines or a team section', look: NAME.nine, price: rand('website-9') },
  {
    business: 'A supplier or trade business whose customers browse a range and then ask for a quote',
    look: NAME.catalogue,
    price: rand('website-catalog'),
  },
  {
    business: 'A business that wants customers to pay online',
    look: 'An online shop: Basic, Advanced or Premium',
    price: `Basic ${randInline('ecommerce')}, Advanced ${randInline('ecommerce-advanced')}, Premium ${randInline('ecommerce-premium')}`,
  },
  {
    business: 'A business that needs logins for clients or staff, or booking and quoting tools',
    look: 'A custom web application',
    price: rand('custom-web-app'),
  },
];

/* A single page for one campaign has a catalogue price. It is listed with the Google Ads pricing. */
export const LANDING_PAGE_NOTE = `A campaign landing page, a single page built for one campaign, is ${randInline('ads-landing-page')}.`;
export const LANDING_PAGE_LINK: TextLink = { href: priceItem('ads-landing-page').url, text: 'Google Ads pricing' };

export type FaqItem = { question: string; answer: string; link?: TextLink };

export const FAQS: FaqItem[] = [
  {
    question: 'What does each website package cost?',
    answer: `A business website costs ${randInline('website')} for three pages, ${randInline('website-6')} for six pages and ${randInline('website-9')} for nine pages. A catalogue website is ${randInline('website-catalog')}, and online shops start at ${rand('ecommerce')}. We meet clients in person at our studio in Waterkloof Glen, Pretoria, and work with clients elsewhere remotely.`,
  },
  {
    question: 'What do the business website packages include?',
    answer: `${BUSINESS_PACKAGES_INCLUDE} ${REVISIONS_SENTENCE} ${ONE_DESIGNER}. Further rounds are quoted before we start them.`,
  },
  {
    question: 'What is paid separately from the package price?',
    answer:
      'Hosting and domain registration are paid separately to your hosting company and domain registrar, so neither is in any package price on this page.',
    link: { href: PILLAR_OWNERSHIP, text: 'Who holds the domain, hosting and logins' },
  },
  {
    question: 'What does a catalogue website cost compared with an online shop?',
    answer: `A catalogue website is ${randInline('website-catalog')}. It lists your products with search and filtering, and visitors send you an enquiry instead of paying online. An online shop takes payment. Basic is ${randInline('ecommerce')}, Advanced is ${randInline('ecommerce-advanced')} and Premium is ${randInline('ecommerce-premium')}.`,
    link: { href: ECOMMERCE_PATH, text: 'Online shop prices' },
  },
  {
    question: 'What decides the final price of my quote?',
    answer: `Page count and what the site has to do. The three-page price is a starting price, and the final figure depends on page count and functionality. Custom features and integrations are priced on their own, and copywriting is ${randInline('copywriting')} if you need the pages written.`,
    link: { href: COST_GUIDE_PATH, text: `Read the ${PRICE_YEAR} website cost guide` },
  },
  {
    question: 'How much is POPIA setup?',
    answer: `POPIA compliance setup is ${randInline('popia')}. It adds a privacy policy, cookie consent and data handling notices to your website. This is practical website setup, not legal advice. For what the law requires of your business, ask an attorney or the Information Regulator.`,
  },
  {
    question: 'How does payment work?',
    answer: `A ${DEPOSIT_PERCENT}% deposit books your project into our schedule, and the balance is due on handover. A quote is valid for ${QUOTE_VALID_DAYS} days from issue, and once you accept it the price is fixed for the work described. All prices are in rand.`,
  },
];

/*
  The payment terms in pricing order, summarised from the terms printed on every
  quote (terms.ts). The figures come from the terms and the clauses are checked
  above. The owner should read this summary before it stays on the public page.
*/
export const PAYMENT_PARAGRAPH = `You pay in two parts. A ${DEPOSIT_PERCENT}% deposit books the project into our schedule, and the balance is due on handover. Your quote is valid for ${QUOTE_VALID_DAYS} days from issue. Once you accept it, the price is fixed for the work described, and it changes only if the scope changes. If it does, we send a revised quote before any extra work begins.`;

export const RELATED_SERVICES = [
  {
    title: 'Website Maintenance',
    description: 'Software updates, security monitoring and monthly backups for a live website.',
    href: '/pricing/website-maintenance-pretoria',
    anchor: 'View Maintenance Plans',
  },
  {
    title: 'Google Ads',
    description: 'Campaign setup and monthly management packages.',
    href: '/pricing/google-ads-pretoria',
    anchor: 'View Google Ads Pricing',
  },
  {
    title: 'Custom Development',
    description: 'Custom web applications, integrations and enterprise systems, scoped to your brief.',
    href: '/pricing/custom-development-pretoria',
    anchor: 'View Development Services',
  },
  {
    title: 'Contact Us',
    description: 'Tell us what the website has to do and we will quote it.',
    href: '/get-in-touch-pretoria',
    anchor: 'Contact Us',
  },
];

/* Price-led guides only. The "how to choose" guide sits with the web design page. */
export const GUIDES: TextLink[] = [
  {
    href: COST_GUIDE_PATH,
    text: `How much does a website cost in South Africa and Pretoria? (${PRICE_YEAR} guide)`,
  },
  {
    href: '/creative-industry-blog-pretoria/online-shop-cost-south-africa',
    text: 'How much does an online shop cost in South Africa? E-commerce website prices explained',
  },
  {
    href: '/creative-industry-blog-pretoria/website-maintenance-what-it-includes-and-costs',
    text: 'Website maintenance: what it includes and what it costs in South Africa',
  },
  {
    href: '/creative-industry-blog-pretoria/web-design-for-small-business-south-africa',
    text: 'Web design for small business in South Africa: what you need',
  },
  {
    href: '/creative-industry-blog-pretoria/website-builder-vs-web-designer-south-africa',
    text: 'Website builder vs web designer: which is better for your business?',
  },
];

/*
  Offers must match the prices the page shows. A "from" item carries its amount
  as a minimum price; a fixed item carries it as the price.
*/
const OFFERS: Array<{ id: string; name: string }> = [
  { id: 'website', name: NAME.three },
  { id: 'website-6', name: NAME.six },
  { id: 'website-9', name: NAME.nine },
  { id: 'website-catalog', name: NAME.catalogue },
  { id: 'ecommerce', name: NAME.shop },
  { id: 'popia', name: 'POPIA compliance setup (add-on)' },
];

function offerFor({ id, name }: { id: string; name: string }) {
  const item = priceItem(id);
  if (item.amount === null || (item.unit !== 'from' && item.unit !== 'fixed')) {
    throw new Error(`pricing/website-design-pretoria: "${id}" cannot be written as an Offer`);
  }
  const base = { '@type': 'Offer', name, priceCurrency: 'ZAR', url: PAGE_URL };
  return item.unit === 'from'
    ? {
        ...base,
        priceSpecification: { '@type': 'PriceSpecification', minPrice: item.amount, priceCurrency: 'ZAR' },
      }
    : { ...base, price: item.amount };
}

/** One Service node. The LocalBusiness and WebSite nodes and the BreadcrumbList come from the root layout. */
export function serviceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}#service`,
    name: 'Website design packages and prices',
    serviceType: 'Website design',
    url: PAGE_URL,
    description:
      'Website design packages for business websites, catalogue websites and online shops, with the published price of each package and what it includes.',
    provider: { '@id': `${BUSINESS.url}/#business` },
    // Pretoria and Centurion in person, the rest of South Africa remotely.
    areaServed: [
      { '@type': 'City', name: 'Pretoria' },
      { '@type': 'City', name: 'Centurion' },
      { '@type': 'Country', name: 'South Africa' },
    ],
    offers: OFFERS.map(offerFor),
  };
}
