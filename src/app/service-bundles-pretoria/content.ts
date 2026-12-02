import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import { BUSINESS } from '@/data/business';
import { priceItem, rand, randInline } from '@/data/faqs/catalogue';

/*
  Every price, and every list of what a package includes, on this page is read
  from pricing.ts rather than typed, so the page, the quote agent and the
  metadata cannot drift apart. A missing id fails the build instead of printing
  "undefined" on a live page. The catalogue is the only source: this page lists
  what each catalogue item includes and nothing more. It states no delivery
  times, support hours or open-ended allowances, because the catalogue does
  not.

  pricing.ts names this page as the home of the three brand packages and the
  three monthly marketing plans, so those are the only price cards here. The
  logo, website and maintenance prices belong to their own pages, so SINGLE_PARTS
  points to them with one catalogue figure each and does not repeat their price
  ladders.

  FAQS is the only FAQ on the page. The first entry is the answer-first section
  for startups and is shown as its own block; the rest go to the accordion.
  page.tsx hands this same array to generateFAQSchema, so the FAQPage JSON-LD
  cannot contain a question the reader cannot see.

  Social media wording (owner decision D15): the studio sells social media
  design, so this page says "design". pricing.ts still words two retainer lines
  as "management", and that file is not this page's to edit, so socialDesign()
  below changes the word for display. Once pricing.ts says "design" itself the
  function finds nothing to change and can be deleted. What the retainers cover
  in practice is an open owner question.

  This page reads catalogue wording by id. If a bundle, retainer or logo item in
  pricing.ts is renamed, the build fails here on purpose, so build this route
  after any edit to those items.
*/

/** Lower-case the first letter so a catalogue line can sit inside a sentence. */
const lc = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** "a, b and c" from a list of catalogue lines. */
function inSentence(lines: readonly string[]): string {
  const items = lines.map(lc);
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** The notes of an item, which the catalogue keeps for exactly this kind of plain fact. */
function note(id: string): string {
  const text = priceItem(id).notes;
  if (!text) throw new Error(`service-bundles-pretoria: price item "${id}" has no notes in pricing.ts`);
  return text;
}

/** "Social media management" becomes "Social media design", and keeps the capital it started with. */
const socialDesign = (text: string) => text.replace(/(social media) management/gi, '$1 design');

/*
  No card carries a "Most Popular" badge: nothing in the repo records which
  package clients choose, so the badge would be an invented statistic.
*/
function cards(defs: ReadonlyArray<{ name: string; id: string; withNote?: boolean }>) {
  return defs.map(({ name, id, withNote }) => ({
    name,
    price: rand(id),
    features: [...priceItem(id).includes.map(socialDesign), ...(withNote ? [note(id)] : [])],
  }));
}

export const BRAND_PACKAGES = cards([
  { name: 'Startup Brand Package', id: 'bundle-startup' },
  { name: 'Professional Brand Package', id: 'bundle-professional' },
  { name: 'Enterprise Brand Package', id: 'bundle-enterprise' },
]);

/** The notes on the first two retainers are plain facts for the reader: the minimum term and who pays for ads. */
export const RETAINERS = cards([
  { name: 'Startup Growth', id: 'marketing-startup-growth', withNote: true },
  { name: 'Business Pro', id: 'marketing-business-pro', withNote: true },
  { name: 'Enterprise Growth', id: 'marketing-enterprise-growth' },
]);

/**
 * For a reader who wants one part of a package. Each row gives one catalogue
 * figure and the page that owns the full price list. A "from" price keeps its
 * "from".
 */
export const SINGLE_PARTS = [
  {
    title: 'A logo on its own',
    body: `The logo package with ${lc(priceItem('logo-2').includes[0])} is ${rand('logo-2')}. Packages with more concepts are on the logo page.`,
    href: '/logo-design-pretoria',
    linkLabel: 'Logo design in Pretoria',
  },
  {
    title: 'A website on its own',
    body: `Business websites are ${randInline('website')}, and the final price depends on page count and functionality.`,
    href: '/pricing/website-design-pretoria',
    linkLabel: 'Website design prices',
  },
  {
    title: 'Care for a live website',
    body: `Monthly maintenance plans for a website that is already live. Essential is ${rand('maintenance-essential')}.`,
    href: '/pricing/website-maintenance-pretoria',
    linkLabel: 'Website maintenance prices',
  },
];

/*
  The first FAQ answers the question the Startup brand package exists for: the
  Ubersuggest AI prompt "Which branding agency in Pretoria can do a full brand
  identity for a startup?". The answer names the studio, the place, the package
  and the price in its first sentence, and lists what the catalogue says the
  package includes. Printing is left out of every package price because
  pricing.ts says printing is bought in from trade printers and can never be
  quoted from a fixed list.
*/
export const FAQS: FAQItem[] = [
  {
    question: 'Which branding agency in Pretoria can do a full brand identity for a startup?',
    answer: `WL CreationX, a design studio in Waterkloof Glen, Pretoria, builds a startup's brand identity and basic website in one package: the Startup brand package at ${rand('bundle-startup')}. It covers ${inSentence(priceItem('bundle-startup').includes)}. One published price covers all of it. Printing is quoted separately.`,
  },
  {
    question: 'How much do the brand packages cost?',
    answer: `The Startup brand package is ${rand('bundle-startup')}, the Professional brand package is ${rand('bundle-professional')} and the Enterprise brand package is ${rand('bundle-enterprise')}. Each price covers the items listed for that package on the service bundles page.`,
  },
  {
    question: 'What do the monthly digital marketing plans cost?',
    answer: `Startup Growth is ${rand('marketing-startup-growth')}, with a ${note('marketing-startup-growth')}. Business Pro is ${rand('marketing-business-pro')} and Enterprise Growth is ${rand('marketing-enterprise-growth')}. ${note('marketing-business-pro')}.`,
  },
  {
    question: 'How do I book a package?',
    answer: `Send your brief through the contact page, call or WhatsApp ${BUSINESS.phoneDisplay}, or email ${BUSINESS.email}. We reply with a written quote. A 50% deposit books the work into our schedule, and the balance is due on handover.`,
  },
  {
    question: 'Can you work with businesses outside Pretoria?',
    answer:
      'Yes. We work with clients elsewhere in South Africa remotely. Meetings at our studio in Waterkloof Glen are by arrangement. If a job needs us on site outside Pretoria, we arrange it with you first and agree the travel cost before anything is booked.',
  },
];

export const META_DESCRIPTION = `Brand packages and marketing plans from a Pretoria design studio. The Startup brand package is ${rand('bundle-startup')}: logo, business card, basic website and style guide.`;
