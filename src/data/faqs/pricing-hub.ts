import type { FAQItem } from './types';
import { BUSINESS, OPENING_HOURS_TEXT } from '@/data/business';
import { STANDARD_INCLUSIONS } from '@/data/pricing';
import { rand, REVISIONS_SENTENCE } from './catalogue';
import { clause, figureIn } from './terms-clauses';

/*
  /pricing: the questions people ask before they ask for a quote.

  The quote and deposit answers take their figures from src/data/terms.ts, and
  the extra-round price is the catalogue price. The third answer prints the
  STANDARD_INCLUSIONS lines word for word (the page also shows them in their own
  box), because an answer engine reads the FAQPage JSON-LD away from the page and a
  pointer to a box "on this page" would give it nothing. The FAQ
  below is the only FAQ on the page: page.tsx hands this same array to
  FaqSection, which renders it and builds the FAQPage JSON-LD from it.

  No VAT answer (owner decision D11). No turnaround, discount or payment-method
  claims: none of them is in the catalogue or the terms.
*/
const QUOTE_VALID_DAYS = figureIn(1, /valid for (\d+) days/);

export const PRICING_HUB_FAQS: FAQItem[] = [
  {
    question: 'Is a quote the final price?',
    answer: `A quote is an estimate that stays valid for ${QUOTE_VALID_DAYS} days. Once you accept it, the price is fixed for the work described. It changes only if the scope changes, and we send a revised quote before any extra work begins.`,
  },
  {
    question: 'What do I pay up front?',
    answer: clause(4),
  },
  {
    question: 'What is included in every design price?',
    // Stands on its own: the FAQPage markup repeats this answer away from the page, where a pointer to a box
    // "on this page" says nothing. The points are the STANDARD_INCLUSIONS as pricing.ts words them, in the
    // order of the box above, which owner decision D2 allows on a price page. The catalogue joins one line
    // with a dash, and a colon keeps the copy free of dashes, as the homepage and About page do.
    answer: `These points apply to every design project. ${STANDARD_INCLUSIONS.map((line) => `${line.replace(/\s+—\s+/g, ': ')}.`).join(' ')}`,
  },
  {
    question: 'How many rounds of changes are included, and what does an extra round cost?',
    answer: `${REVISIONS_SENTENCE} Some packages list their own number of rounds, and the package shows it. An additional revision round is ${rand('extra-revision')}.`,
  },
  {
    question: 'Is printing included in the design price?',
    answer:
      'No. Design and print are quoted as separate lines. We buy printing in from trade printers, so the price depends on quantity, size, stock and finish, and we quote it once we have those details.',
  },
  {
    question: 'How do I get a quote?',
    answer: `Use the contact page or call ${BUSINESS.phoneDisplay}, and tell us what you need. The studio is open ${OPENING_HOURS_TEXT}.`,
  },
];
