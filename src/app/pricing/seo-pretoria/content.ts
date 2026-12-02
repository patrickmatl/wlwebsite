import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import { BUSINESS } from '@/data/business';
import { priceItem, rand } from '@/data/faqs/catalogue';
import { CURRENCY } from '@/data/pricing';

/*
  Every price and every list of what a package includes on this page is read
  from pricing.ts rather than typed, so the page, the quote agent and the
  metadata cannot drift apart. priceItem and rand are the shared catalogue
  helpers: a missing id fails the build instead of printing "undefined" on a
  live page, and the digits come out with commas, not the en-ZA no-break space.

  The FAQ below is the only FAQ on the page. page.tsx hands this same array to
  FaqSection, which prints every answer open and builds the FAQPage JSON-LD, so
  the JSON-LD cannot hold a question the reader cannot see.

  What this page no longer says, and why:
  - The earlier page claimed a client outcome within a set number of months.
    Nothing in the repo measures that, so the page now gives no timeline and
    no outcome.
  - The three packages used to list 8, 10 and 12 features. The catalogue lists
    four a tier and the page follows the catalogue. If more is really included,
    extend pricing.ts first (the quote agent reads it) and the page follows.
  - No "Most Popular" badge: nothing in the repo records which package clients
    choose, so the badge would be an invented statistic.
  - No file or ownership wording. SEO is not a design project, so the standard
    design inclusions do not apply to it.
  - No claim that the technical audit is "priced separately" from the monthly
    packages. Essential SEO lists a technical SEO audit and the catalogue also
    sells one on its own from its own price, and nothing says how the two
    relate. The page says only that the audit, local SEO setup, e-commerce SEO
    and per-page optimisation are also sold on their own.
  - No list of what local SEO setup covers beyond the sentence the Google
    Business Profile guide already uses. The catalogue line is only "Local
    business optimisation package".
*/

/** The bare amount, for a card that shows the period separately or a sentence that adds its own. */
const amount = (id: string) => rand(id).replace(/^From /, '').replace(/\/month$/, '');

/** A per-month price read the way people say it: "<amount> a month". */
const perMonth = (id: string) => rand(id).replace(/\/month$/, ' a month');

/** "Keyword research", "On-page SEO" -> "keyword research", "on-page SEO". Acronyms keep their capitals. */
const lowerFirst = (line: string) => (/^[A-Z][a-z]/.test(line) ? line.charAt(0).toLowerCase() + line.slice(1) : line);

/** ["a", "b", "c"] -> "a, b and c" */
function joinList(lines: string[]): string {
  const items = lines.map(lowerFirst);
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/*
  Two facts the wording leans on cannot be built from the catalogue lines, and
  both are about money, so the build stops if either goes: that the ad spend is
  paid to Google on top of the management fee, and that content optimisation is
  a per-page rate published as a from price. Everything else on this page is
  built from the catalogue lines themselves, so a copy edit in pricing.ts
  cannot leave the page saying something the catalogue no longer says.
*/
if (!/spend.*google/i.test(priceItem('google-ads-starter').notes ?? '')) {
  throw new Error('pricing/seo-pretoria: google-ads-starter no longer says the ad spend is paid to Google, so the Google Ads wording is out of date');
}

/*
  Content optimisation is stored as a per-page rate whose note says it is
  published as a from price. Showing "From" keeps the price as it has always
  been published, and the check stops the word outliving the note.
*/
const CONTENT_OPT = priceItem('seo-content-optimisation');
if (CONTENT_OPT.unit !== 'per-page' || !/from price/i.test(CONTENT_OPT.notes ?? '')) {
  throw new Error('pricing/seo-pretoria: seo-content-optimisation is no longer a per-page rate published as a from price');
}
const CONTENT_OPT_PRICE = `From ${rand('seo-content-optimisation')}`;

export const PAGE_TITLE = `SEO Services Pretoria | From ${amount('seo-essential')} a Month`;
export const PAGE_DESCRIPTION = `SEO packages for Pretoria and South Africa: Essential ${perMonth('seo-essential')}, Professional ${amount('seo-professional')}, Enterprise ${amount('seo-enterprise')}. Local SEO and audits are also sold on their own.`;

export const INTRO = [
  `Essential SEO is ${perMonth('seo-essential')}, Professional is ${amount('seo-professional')} and Enterprise is ${amount('seo-enterprise')}. A technical SEO audit, local SEO setup, e-commerce SEO and per-page content optimisation are also sold on their own.`,
  "SEO often takes months, not weeks, and nobody can promise a position on Google. We don't.",
];

const PACKAGE_IDS = ['seo-essential', 'seo-professional', 'seo-enterprise'] as const;

/** The three monthly packages, lines exactly as pricing.ts words them. */
export const PACKAGES = PACKAGE_IDS.map((id) => {
  const item = priceItem(id);
  if (item.unit !== 'per-month') {
    throw new Error(`pricing/seo-pretoria: "${id}" is no longer priced per month`);
  }
  // The price carries its own "/month" and the card gets no separate period.
  // PackageCard prints "Subscribe Now" whenever it is given a period, and the
  // button opens an enquiry form, so that label promised a self-serve
  // subscription the studio does not offer. Without a period it says "Get Started".
  return { name: item.name, price: rand(id), features: [...item.includes] };
});

const ADD_ON_IDS = ['seo-technical-audit', 'seo-local-setup', 'seo-ecommerce', 'seo-content-optimisation'] as const;

/** Separate jobs, each with its own price. */
export const ADD_ONS = ADD_ON_IDS.map((id) => {
  const item = priceItem(id);
  return {
    name: item.name,
    price: id === 'seo-content-optimisation' ? CONTENT_OPT_PRICE : rand(id),
    includes: [...item.includes],
  };
});

/**
 * Prices the page quotes inside sentences that carry links, so they stay in this file's care.
 * contentPerPage reads "R950 per page": the catalogue's own unit travels with the amount.
 */
export const PRICES = {
  audit: amount('seo-technical-audit'),
  local: amount('seo-local-setup'),
  ecommerce: amount('seo-ecommerce'),
  contentPerPage: amount('seo-content-optimisation'),
};

/**
 * The website item's own SEO line ("Basic SEO setup") and the Essential line that mentions
 * reports, in the catalogue's words. Each sentence that uses one drops that clause if the
 * line is ever reworded away, so a copy edit in pricing.ts cannot leave a stale claim here.
 */
const WEBSITE_SEO_LINE = priceItem('website').includes.find((line) => /seo/i.test(line));
const ESSENTIAL_REPORT_LINE = priceItem('seo-essential').includes.find((line) => /report/i.test(line));

export const RELATED_SERVICES = [
  {
    title: 'Digital marketing',
    description: 'Prices for Google Ads management, email marketing and social media packages, plus three monthly retainers.',
    href: '/digital-marketing-services-pretoria',
    anchor: 'View digital marketing',
  },
  {
    title: 'Google Ads',
    description: `Management is ${perMonth('google-ads-starter')} for Starter. Your ad spend is paid to Google directly.`,
    href: '/pricing/google-ads-pretoria',
    anchor: 'View Google Ads',
  },
  {
    title: 'Website design',
    description: `Business website design starts at ${amount('website')}${WEBSITE_SEO_LINE ? `, with ${lowerFirst(WEBSITE_SEO_LINE)} included` : ''}.`,
    href: '/web-design-pretoria',
    anchor: 'View web design',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does SEO cost in Pretoria?',
    answer: `Essential SEO is ${perMonth('seo-essential')}, Professional is ${amount('seo-professional')} and Enterprise is ${amount('seo-enterprise')}, billed monthly. A technical SEO audit starts at ${amount('seo-technical-audit')}, local SEO setup at ${amount('seo-local-setup')}, e-commerce SEO at ${amount('seo-ecommerce')} and content optimisation at ${amount('seo-content-optimisation')}.`,
  },
  {
    question: 'What is included in each SEO package?',
    answer: `Essential includes ${joinList(priceItem('seo-essential').includes)}. Professional includes ${joinList(priceItem('seo-professional').includes)}. Enterprise includes ${joinList(priceItem('seo-enterprise').includes)}.`,
  },
  {
    question: 'How long does SEO take?',
    answer: `Often months, not weeks. It depends on how competitive your search terms are and what condition the website is in.${
      ESSENTIAL_REPORT_LINE ? ` While you wait, Essential includes ${lowerFirst(ESSENTIAL_REPORT_LINE)}.` : ''
    }`,
  },
  {
    question: 'Do you guarantee first-page rankings?',
    answer:
      "No. Nobody controls Google's results, so we don't promise a position or a date, and you should be wary of anyone who does. What you pay for is the work listed in the package.",
  },
  {
    question: 'Can you work on my existing website?',
    answer: `Yes. A technical SEO audit of an existing site starts at ${amount('seo-technical-audit')}, and optimising the content of an existing page starts at ${amount('seo-content-optimisation')}.`,
  },
];

/*
  Service node for the page. It points at the one LocalBusiness node that the
  root layout publishes (by @id) instead of carrying a copy of it, and takes
  areaServed from business.ts so the coverage wording lives in one place.
  Prices come straight from the catalogue.
*/
export function seoServiceSchema(): string {
  const url = `${BUSINESS.url}/pricing/seo-pretoria`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'SEO services',
    serviceType: 'Search engine optimisation',
    description: 'Monthly SEO packages from WL CreationX. Technical audits and local SEO setup are also sold on their own.',
    url,
    provider: { '@id': `${BUSINESS.url}/#business` },
    areaServed: BUSINESS.areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'SEO packages',
      itemListElement: PACKAGE_IDS.map((id) => {
        const item = priceItem(id);
        if (item.amount === null) throw new Error(`pricing/seo-pretoria: "${id}" has no amount`);
        return {
          '@type': 'Offer',
          name: item.name,
          url,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: item.amount,
            priceCurrency: CURRENCY,
            unitCode: 'MON',
            unitText: 'month',
          },
        };
      }),
    },
  });
}
