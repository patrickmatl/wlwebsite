import type { FAQItem } from './types';
import { packagesFor, rand, randInline } from './catalogue';

/*
  /pricing/internal-communications-design-pretoria

  Packages, prices and "what is included" are read from pricing.ts
  (internal-memo, internal-newsletter, internal-comms, internal-campaign). The
  FAQ below is the only FAQ on the page: page.tsx hands this same array to
  FaqSection, which renders it and builds the FAQPage JSON-LD from it. Answer
  only from the catalogue, from this page's own copy and from src/data/terms.ts.

  The catalogue's "includes" lines for these packages mention templates the
  client can edit. That wording is shown on the package cards only (owner
  decision D12). No question, answer or description here repeats it, because
  hard rule 7 allows no editable-file promise outside the cards. See the owner
  inputs in the W14 report.
*/
const PACKAGE_IDS = ['internal-memo', 'internal-newsletter', 'internal-comms', 'internal-campaign'] as const;

/* Editable-file lines stay in pricing.ts for the quote agent and are not printed (OWNER-DECISIONS row 10). */
export const INTERNAL_COMMS_PACKAGES = packagesFor(PACKAGE_IDS).map((pkg) => ({
  ...pkg,
  features: pkg.features.filter((line) => !/editable/i.test(line)),
}));

export const INTERNAL_COMMS_FAQS: FAQItem[] = [
  {
    question: 'What internal communications material do you design?',
    answer:
      'Memos and notices, multi-page staff newsletters, and internal campaign packs with posters, screens, email and intranet artwork.',
  },
  {
    question: 'How much does internal communications design cost?',
    answer: `An internal memo is ${rand('internal-memo')} and a staff newsletter is ${rand('internal-newsletter')}. An internal communications pack is ${randInline('internal-comms')} and a full internal campaign pack is ${rand('internal-campaign')}.`,
  },
  {
    question: 'Can you work to our style guide?',
    answer:
      'Yes. Send your style guide and tone-of-voice notes with the brief, and we design the memo, newsletter or campaign to match. If you have no style guide, we agree a visual system for the pieces first so that they look related.',
  },
  {
    question: 'What do you need to know before you start?',
    answer:
      'Your audience groups, such as head office, branches or the factory floor; the channels you use (email, intranet, print or screens); and who approves content before it goes out.',
  },
];

export const INTERNAL_COMMS_META_DESCRIPTION = `Internal communications design in Pretoria: memo ${rand('internal-memo')}, staff newsletter ${rand('internal-newsletter')}, communications pack ${randInline('internal-comms')}, campaign pack ${rand('internal-campaign')}.`;
