import Link from 'next/link';
import type { ReactNode } from 'react';
import { findPriceItem, formatPrice } from '@/data/pricing';

/**
 * Inline copy for pages whose text lives in a data file.
 *
 * Two things can sit inside a string:
 *
 *   [label](/path)    a link. A path that starts with "/" renders as a Next link.
 *                     "#id", "tel:", "mailto:" and "https://" render as a plain anchor.
 *                     Anything else throws, so a typo fails the build. That includes
 *                     "//host" (it leaves the site but looks like a page path), a
 *                     backslash, and any space in the target, so a title such as
 *                     [x](/y "title") is not supported.
 *
 *   {{price:id}}      an amount from the catalogue in src/data/pricing.ts. The text
 *                     comes from formatPrice(), the helper every other page uses, so
 *                     the unit wording cannot be dropped:
 *                       a "from" item     "from R8,980"  (capital F at the start of a sentence)
 *                       a fixed item      "R14,780"
 *                       a monthly item    "R1,500/month"
 *                       a per-page item   "R950 per page"
 *                     Each of these throws, so a typo fails the build instead of
 *                     printing "undefined", "Quoted on request" or the raw token on a
 *                     live page:
 *                       an unknown id;
 *                       an item with no amount;
 *                       an item with a decimal amount (no decimal format is agreed, and
 *                         "R2,5" would read as R2,500 beside the commas used here);
 *                       a token it cannot read: an upper-case letter, an underscore or
 *                         a space in the id, a missing brace or a stray one. No brace
 *                         may be left in the text once the tokens are filled.
 *
 * Never type an amount in copy. Never write "from" in front of a token for a
 * "from" item: the token already says it.
 *
 * The same text feeds the visible page and the JSON-LD, through fillPrices() and
 * plainText(), so the two cannot disagree.
 *
 * catalogueText(), fillPrices(), plainText() and linkTargets() need no React. They sit
 * in this file because the only code that uses them runs inside Next. If a script
 * outside Next ever needs them, move them to a plain .ts module (for example
 * src/lib/price-tokens.ts) and re-export them from here, so no import path changes.
 * Inline() is a component. Outside Next, tsx compiles JSX with the classic runtime, so
 * React must be in scope first: set globalThis.React, as
 * src/lib/__tests__/inline-links.test.ts does.
 */

/** Any id up to the closing braces: an id that is not a catalogue id then fails in catalogueText(). */
const PRICE_TOKEN = /\{\{price:([^}]*)\}\}/g;
const MD_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/**
 * A brace still in the text after every price token is filled belongs to a token that could
 * not be read ("{{ price:x }}", "{{price:x}", "{{price:x}}}", "{price:x}"). Copy has no other
 * use for a brace. Not global, so test() keeps no state.
 */
const LEFTOVER_BRACE = /[{}]/;

/**
 * "/path", "#id", "tel:", "mailto:" or "https://", with no space anywhere. "//host" and
 * "/\host" are left out: a browser reads both as another site, not as a page of this one.
 */
const SUPPORTED_HREF = /^(?:\/(?![\/\\])|#|tel:|mailto:|https:\/\/)\S*$/;

/**
 * A full stop after one of these does not end a sentence, so a price after it keeps its
 * lower-case "from". "etc." and "No." are left out on purpose: either can end a sentence.
 */
const NOT_A_SENTENCE_END = /(?:^|[^a-z.])(?:e\.g|i\.e|vs|approx)\.$/i;

/**
 * The link style the area pages use. tailwind.config.ts scans src/lib, so these classes are
 * generated even when no other file spells them out.
 */
export const INLINE_LINK_CLASS = 'text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]';

/**
 * One catalogue price as text, for a spot in the middle of a sentence.
 * pricing.ts groups digits with a no-break space (en-ZA); these pages use commas,
 * the same way the other catalogue-driven pages do.
 */
export function catalogueText(id: string): string {
  const item = findPriceItem(id);
  if (!item) throw new Error(`inline-links: price item "${id}" is missing from pricing.ts`);
  if (item.amount === null) {
    throw new Error(`inline-links: price item "${id}" has no amount in pricing.ts, so it cannot be shown as a price`);
  }
  if (!Number.isInteger(item.amount)) {
    throw new Error(
      `inline-links: price item "${id}" has a decimal amount (${item.amount}) and no decimal format is agreed for inline copy: ` +
        `"R2,5" would read as R2,500 beside the commas this file puts in whole amounts`,
    );
  }
  return formatPrice(item)
    .replace(/(\d)[\s  ](?=\d)/g, '$1,')
    .replace(/^From /, 'from ');
}

/** True when `before` (the text ahead of a token, without trailing space) ends a sentence or is empty. */
function startsSentence(before: string): boolean {
  return before === '' || (/[.!?]$/.test(before) && !NOT_A_SENTENCE_END.test(before));
}

/** Replaces every {{price:id}} token. Throws on an unknown id and on a brace that is not part of a token. */
export function fillPrices(text: string): string {
  const filled = text.replace(PRICE_TOKEN, (_match, id: string, offset: number) => {
    const price = catalogueText(id);
    return startsSentence(text.slice(0, offset).trimEnd()) ? price.charAt(0).toUpperCase() + price.slice(1) : price;
  });
  if (LEFTOVER_BRACE.test(filled)) {
    throw new Error(
      `inline-links: a brace is left in "${text.slice(0, 60)}" after the price tokens were filled, so a token is mistyped. ` +
        'A price token is {{price:id}} with a lower-case catalogue id.',
    );
  }
  return filled;
}

/** What a reader sees, without markup: prices filled in, links reduced to their labels. */
export function plainText(text: string): string {
  return fillPrices(text).replace(MD_LINK, '$1');
}

/**
 * Every href that [label](href) links in a string point at, in order. The tests use it
 * to check the links in copy that renders only some of the time (for example the
 * link under "Websites we have built", which shows once real case studies exist).
 */
export function linkTargets(text: string): string[] {
  return [...text.matchAll(MD_LINK)].map((m) => m[2]);
}

function isSupportedHref(href: string): boolean {
  return SUPPORTED_HREF.test(href);
}

/** Renders text with its [label](href) links and {{price:id}} tokens resolved. */
export function Inline({ text, linkClassName = INLINE_LINK_CLASS }: { text: string; linkClassName?: string }) {
  const filled = fillPrices(text);
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of filled.matchAll(MD_LINK)) {
    const index = m.index ?? 0;
    const [whole, label, href] = m;
    if (!isSupportedHref(href)) {
      throw new Error(`inline-links: unsupported link target "${href}" in "${text.slice(0, 60)}"`);
    }
    if (index > last) parts.push(filled.slice(last, index));
    if (href.startsWith('/')) {
      parts.push(
        <Link key={index} href={href} className={linkClassName}>
          {label}
        </Link>,
      );
    } else if (href.startsWith('https://')) {
      parts.push(
        <a key={index} href={href} className={linkClassName} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      );
    } else {
      parts.push(
        <a key={index} href={href} className={linkClassName}>
          {label}
        </a>,
      );
    }
    last = index + whole.length;
  }
  if (last < filled.length) parts.push(filled.slice(last));
  return <>{parts}</>;
}
