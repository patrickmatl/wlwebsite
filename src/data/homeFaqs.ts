import type { FAQ } from '@/data/serviceFAQs';
import { BUSINESS } from '@/data/business';
import { findPriceItem, formatPrice, STANDARD_INCLUSIONS, type PriceItem } from '@/data/pricing';

/*
  Every price on the homepage, and the name and contents of the Startup brand
  package, are read from pricing.ts rather than typed, so the page, the FAQ and
  the quote agent cannot drift apart. A missing id fails the build instead of
  printing "undefined" on a live page.

  homeFaqs is the only FAQ on the homepage. page.tsx hands this same array to
  generateFAQSchema and HomeContent hands it to the accordion, so the FAQPage
  JSON-LD cannot contain a question the reader cannot see. Add a question here
  only if the answer is in pricing.ts or is wording the owner has already
  approved. No timelines: the catalogue states none.

  Revisions: pricing.ts says the two rounds of changes "apply to every design
  project". The homepage also sells web, video and photography work, and some
  of those packages list a different count (the starter video lists one round).
  So any sentence here or in HomeContent that mentions rounds says "design
  projects", never "every project", and never claims a count the catalogue does
  not list.
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`homeFaqs: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). The site writes R2,080. */
const rand = (id: string) => formatPrice(priceItem(id)).replace(/[\u00a0\u202f]/g, ',');

/** Mid-sentence form: a leading "From" becomes "from". */
const randInline = (id: string) => rand(id).replace(/^From /, 'from ');

/** The line of an item's `includes` list that matches a pattern, or a build error. */
function includesLine(id: string, pattern: RegExp): string {
  const line = priceItem(id).includes.find((entry) => pattern.test(entry));
  if (!line) throw new Error(`homeFaqs: "${id}" has no includes line matching ${pattern}`);
  return line;
}

/** "Print-ready files" reads as "print-ready files" mid-sentence; "2 revision rounds" is untouched. */
const midSentence = (entry: string) => (/^[A-Z][a-z]/.test(entry) ? entry[0].toLowerCase() + entry.slice(1) : entry);

/** "a, b and c" */
const andList = (entries: readonly string[]) =>
  entries.length < 2 ? entries.join('') : `${entries.slice(0, -1).join(', ')} and ${entries[entries.length - 1]}`;

const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

/** "2 revision rounds" reads as "two revision rounds" in a sentence. Only a leading 1 to 10 is spelled out. */
const spellLeadingNumber = (entry: string) =>
  entry.replace(/^(\d{1,2})(?=\s)/, (digits) => (Number(digits) >= 1 ? NUMBER_WORDS[Number(digits)] ?? digits : digits));

/**
 * A line of STANDARD_INCLUSIONS, found by its opening words so that reordering
 * the list in pricing.ts cannot swap the lines on the page.
 */
function standardInclusion(opening: string): string {
  const line = STANDARD_INCLUSIONS.find((entry) => entry.startsWith(opening));
  if (!line) throw new Error(`homeFaqs: STANDARD_INCLUSIONS has no line starting "${opening}"`);
  return line;
}

/** "Two rounds of changes built into the quoted price", as the catalogue words it. HomeContent reads this too. */
export const TWO_ROUNDS = standardInclusion('Two rounds of changes');

/** What one extra round is, as the catalogue words it: "One further round of changes beyond the two included". */
const EXTRA_ROUND_LINE = includesLine('extra-revision', /further round/i);

/*
  The lines the homepage lists under "Included with every design project": the
  STANDARD_INCLUSIONS lines except the ownership sentence. Owner decision D2
  allows that sentence, word for word, on price and service pages only, and the
  homepage is neither. The About page makes the same cut. The catalogue joins
  one line with a dash, and a colon keeps the page free of dashes. The check
  below stops the page quietly showing the ownership line, or losing a
  different one, if the catalogue is ever reworded.
*/
export const HOME_INCLUSIONS: string[] = STANDARD_INCLUSIONS.filter((line) => !/\bown\b/i.test(line)).map((line) =>
  line.replace(/\s+\u2014\s+/g, ': '),
);
if (HOME_INCLUSIONS.length !== STANDARD_INCLUSIONS.length - 1) {
  throw new Error(
    'homeFaqs: expected to leave exactly one ownership line out of STANDARD_INCLUSIONS. Update the filter in homeFaqs.ts.',
  );
}

/** Catalogue prices in the form the homepage copy uses them. HomeContent reads these too. */
export const HOME_PRICES = {
  logo2: rand('logo-2'),
  logo4: rand('logo-4'),
  logo6: rand('logo-6'),
  brandEssentials: rand('brand-standard-essentials'),
  website: randInline('website'),
  packaging: randInline('packaging'),
  startupPackage: rand('bundle-startup'),
  extraRound: rand('extra-revision'),
} as const;

const STARTUP = priceItem('bundle-startup');

/** What every logo price carries besides the concept count, as the catalogue words it. */
const LOGO_INCLUDES = priceItem('logo-2').includes.filter((entry) => !/concept/i.test(entry));

/** The revision count the brand identity packages list ("4 revision rounds"). */
const BRAND_ROUNDS = includesLine('brand-standard-essentials', /revision round/i);

const STUDIO = `${BUSINESS.address.street}, ${BUSINESS.address.suburb}`;

export const homeFaqs: FAQ[] = [
  {
    question: 'What graphic design services do you offer in Pretoria?',
    answer:
      'WL CreationX designs logos, brand identities, flyers, brochures, company profiles, packaging, annual reports and presentation decks. The studio also does web design, video and photography.',
  },
  {
    question: 'How much does a graphic design company in Pretoria charge?',
    answer: `WL CreationX publishes its prices: a logo is ${HOME_PRICES.logo2} with two concepts to choose from, and a business website is ${HOME_PRICES.website}. The pricing page lists every service and what its price includes.`,
  },
  {
    question: 'How much does a logo design cost in Pretoria?',
    answer: `A logo is ${HOME_PRICES.logo2} with two concepts to choose from, ${HOME_PRICES.logo4} with four and ${HOME_PRICES.logo6} with six. Every logo price also includes ${andList(LOGO_INCLUDES.map(midSentence).map(spellLeadingNumber))}.`,
  },
  {
    question: 'Can you do a full brand identity for a startup in Pretoria?',
    answer: `Yes. The ${STARTUP.name} is ${HOME_PRICES.startupPackage} and covers ${andList(STARTUP.includes.map(midSentence))}. If you only need the identity, the brand identity packages start with Standard Essentials at ${HOME_PRICES.brandEssentials}.`,
  },
  {
    question: 'How many rounds of changes are included?',
    answer: `Design projects include ${midSentence(TWO_ROUNDS)}. ${EXTRA_ROUND_LINE} is ${HOME_PRICES.extraRound}. A package that lists a different number of rounds says so, and the brand identity packages include ${BRAND_ROUNDS}.`,
  },
  {
    question: 'Do you serve Pretoria East, Hatfield and Centurion?',
    answer: `Yes. Pretoria East, Hatfield and Centurion are all part of the Pretoria metro, where we work in person. Client meetings take place at our studio at ${STUDIO}. Businesses elsewhere in South Africa work with us remotely by default, and on-site work outside the Pretoria metro is by arrangement, with the travel costed and agreed with you first.`,
  },
  {
    question: 'How do we get started?',
    answer: `Send your brief through the contact page, call or WhatsApp ${BUSINESS.phoneDisplay}, or email ${BUSINESS.email}. We reply with a quote. A 50% deposit books the work into our schedule, and the balance is due on handover.`,
  },
];
