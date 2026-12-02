import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import type { PriceListCard } from '@/components/PriceListPage';
import { BUSINESS } from '@/data/business';
import { priceItem, rand } from '@/data/faqs/catalogue';

/*
  Helpers for the content.ts files of the plain price pages (Google Ads, social
  media, email marketing, content marketing, website maintenance, custom
  development, print design and e-commerce). Everything they return is read from
  pricing.ts, so a page cannot show a price or a package line the quote tool
  does not know. An unknown id throws, so a typo fails the build.

  Never type a rand amount in a content.ts file. src/lib/__tests__/guards.test.ts
  scans for it.
*/

/**
 * The price as a page shows it. A catalogue note that says "Published as a from
 * price" means the card must read "From", even when the unit is per month.
 * "From" prices stay "from" (hard rule 2).
 */
export function shown(id: string): string {
  const item = priceItem(id);
  const price = rand(id);
  return /published as a from price/i.test(item.notes ?? '') && !/^From /.test(price) ? `From ${price}` : price;
}

/** Mid-sentence form: a leading "From" becomes "from". */
export const shownInline = (id: string) => shown(id).replace(/^From /, 'from ');

/** The catalogue's own lines as one list: first letters lowercased, "; " between them. */
export function lines(id: string): string {
  return priceItem(id)
    .includes.map((line) => (/^[A-Z][a-z]/.test(line) ? line[0].toLowerCase() + line.slice(1) : line))
    .join('; ');
}

/** Package cards: the catalogue's name, price and includes lines. */
export function cards(ids: readonly string[]): PriceListCard[] {
  return ids.map((id) => ({ name: priceItem(id).name, price: shown(id), features: [...priceItem(id).includes] }));
}

/** Coverage, in the owner's wording (rule 4): in person at the studio, remote elsewhere, on-site by arrangement. */
export const WHERE_FAQ: FAQItem = {
  question: 'Where do you work, and can we meet in person?',
  answer:
    'The studio is in Waterkloof Glen, Pretoria, and meetings are in person at the studio. We work with clients elsewhere remotely, by video call and email. On-site work outside Pretoria is by arrangement, and travel is costed and agreed with you first.',
};

/** The last FAQ on every price page. `what` is one sentence about what to tell us. */
export const startFaq = (what: string): FAQItem => ({
  question: 'How do I get started?',
  answer: `${what} Use the contact page or call ${BUSINESS.phoneDisplay}, and we will send you a quote.`,
});
