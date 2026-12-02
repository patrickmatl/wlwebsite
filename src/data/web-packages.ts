import { ALL_ITEMS, findPriceItem, type PriceItem } from '@/data/pricing';

/**
 * The website packages, as catalogue ids with a short name for tables.
 *
 * Nothing in this file is a price or a list of inclusions. Prices and
 * "includes" lists are read from src/data/pricing.ts when they are shown, so a
 * change there reaches the web design page, the quote agent and the page's
 * JSON-LD together. Add a package here only after it exists in pricing.ts.
 *
 * The catalogue carries no revision counts, training sessions or support months
 * per package. They are not published on the price page or on the web design page
 * until the owner confirms them (owner decisions D5 and D12), so do not add them
 * here.
 */
export type WebPackage = {
  /** Catalogue id in src/data/pricing.ts. */
  id: string;
  /** Short name for tables and for the Offer list in the page's JSON-LD. */
  label: string;
};

export const WEB_PACKAGES: readonly WebPackage[] = [
  { id: 'website', label: 'Business website, three pages' },
  { id: 'website-6', label: 'Business website, six pages' },
  { id: 'website-9', label: 'Business website, nine pages' },
  { id: 'website-catalog', label: 'Catalogue website' },
  { id: 'ecommerce', label: 'Online shop, Basic' },
  { id: 'ecommerce-advanced', label: 'Online shop, Advanced' },
  { id: 'ecommerce-premium', label: 'Online shop, Premium' },
];

/** A catalogue item with an amount. Throws if the id is missing from pricing.ts, so a typo fails the build. */
export function catalogueItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item || item.amount === null) {
    throw new Error(`web-packages: "${id}" has no catalogue amount in pricing.ts`);
  }
  return item;
}

/** What the catalogue says an item includes. */
export function catalogueIncludes(id: string): string[] {
  return [...catalogueItem(id).includes];
}

/** "Everything in the Basic package": a catalogue line that points at the tier below instead of listing it. */
const EVERYTHING_IN = /^everything in the (.+?) package$/i;

/** The first letter lowercased for use inside a sentence, unless the line starts with an acronym or a number. */
const lowerFirst = (line: string) => (/^[A-Z][a-z]/.test(line) ? line[0].toLowerCase() + line.slice(1) : line);

/**
 * The tier an "Everything in the Basic package" line points at: the item in the same family
 * ("E-commerce website — Basic" for "E-commerce website — Advanced"). Throws if there is none, so
 * a reworded catalogue fails the build instead of printing a reference to a package nobody can see.
 */
function referencedItem(from: PriceItem, tier: string): PriceItem {
  const family = from.name.split(' — ')[0];
  const wanted = `${family} — ${tier}`.toLowerCase();
  const found = ALL_ITEMS.find((item) => item.name.toLowerCase() === wanted);
  if (!found) {
    throw new Error(`web-packages: "${from.id}" says "Everything in the ${tier} package", but pricing.ts has no item named "${family} — ${tier}"`);
  }
  return found;
}

/** An item's lines with every "Everything in the X package" line replaced by that package's own lines. */
function flatIncludes(item: PriceItem, depth = 0): string[] {
  if (depth > 4) throw new Error(`web-packages: "${item.id}" refers to packages in a loop`);
  return item.includes.flatMap((line) => {
    const match = EVERYTHING_IN.exec(line);
    return match ? flatIncludes(referencedItem(item, match[1]), depth + 1) : [line];
  });
}

/**
 * What an item includes, as one line for a card: "Includes: a; b; c." The first
 * letter of each catalogue line is lowercased unless the line starts with an
 * acronym or a number, so "SEO setup and analytics" stays as it is. The words are
 * the catalogue's own. The area pages use this instead of typing a package list.
 *
 * A card that shows one shop tier has no Basic or Advanced card beside it, so a line
 * that reads "Everything in the Basic package" is followed, in brackets, by what that
 * package holds, in the catalogue's own words.
 */
export function includesLine(id: string): string {
  const item = catalogueItem(id);
  const parts = item.includes.map((line) => {
    const match = EVERYTHING_IN.exec(line);
    if (!match) return lowerFirst(line);
    const base = flatIncludes(referencedItem(item, match[1])).map(lowerFirst).join('; ');
    return `${lowerFirst(line)} (${base})`;
  });
  return `Includes: ${parts.join('; ')}.`;
}
