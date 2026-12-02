import { findPriceItem, formatPrice, STANDARD_INCLUSIONS, type PriceItem } from '@/data/pricing';

/*
  Helpers for the FAQ modules in this folder and for the price pages that use
  them. Every rand amount and every "what is included" list is read from
  pricing.ts at build time, so a page, its FAQ and its JSON-LD cannot drift
  from the catalogue the quotes come from. An unknown id throws, so a typo
  fails the build instead of printing "undefined" on a live page.

  Never type an amount in a file in this folder. src/lib/__tests__/guards.test.ts
  scans src/data for rand amounts that are not in pricing.ts, and the FAQ
  integrity test checks the finished answers as well.
*/

export function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`src/data/faqs: price item "${id}" is missing from pricing.ts`);
  return item;
}

/**
 * The catalogue price exactly as pricing.ts formats it: a plain amount, a
 * "From" amount, an amount per month or per page, or "Quoted on request".
 * pricing.ts groups digits with a no-break space (en-ZA); these pages use commas.
 */
export function rand(id: string): string {
  return formatPrice(priceItem(id)).replace(/[\u00a0\u202f]/g, ',');
}

/** Mid-sentence form: a leading "From" becomes "from". "From" prices stay "from". */
export function randInline(id: string): string {
  return rand(id).replace(/^From /, 'from ');
}

/**
 * A figure quoted in a catalogue item's name, "includes" lines or note, found by
 * a pattern with one capture group, such as /up to (\d+) pages/i. Copy and meta
 * descriptions that repeat a page, slide or graphic count read it from here, so
 * the number cannot drift from pricing.ts. A missing item or a line that no
 * longer matches throws, so a catalogue change fails the build. Pass a pattern
 * without the g flag.
 */
export function includedFigure(id: string, pattern: RegExp): string {
  const item = priceItem(id);
  for (const line of [item.name, ...item.includes, item.notes ?? '']) {
    const found = pattern.exec(line);
    if (found?.[1]) return found[1];
  }
  throw new Error(`src/data/faqs: "${id}" in pricing.ts no longer matches ${pattern}`);
}

export interface PackageSummary {
  id: string;
  name: string;
  price: string;
  features: string[];
}

/** Package cards for a price page: name, price and includes straight from the catalogue. */
export function packagesFor(ids: readonly string[]): PackageSummary[] {
  return ids.map((id) => {
    const item = priceItem(id);
    return { id, name: item.name, price: rand(id), features: [...item.includes] };
  });
}

/** "Two rounds of changes built into the quoted price", as a sentence. */
export const REVISIONS_SENTENCE = (() => {
  const line = STANDARD_INCLUSIONS.find((s) => /^Two rounds of changes/i.test(s));
  if (!line) throw new Error('src/data/faqs: STANDARD_INCLUSIONS no longer states the two rounds of changes');
  return line.replace(/^Two rounds of changes built into/, 'Two rounds of changes are built into') + '.';
})();
