import type { FAQItem } from './types';
import { packagesFor, rand, randInline } from './catalogue';

/*
  /pricing/investor-relations-material-design-services-pretoria

  Packages, prices and "what is included" are read from pricing.ts
  (ir-deck-basic, investor-relations, ir-shareholder-report). The FAQ below is
  the only FAQ on the page: page.tsx hands this same array to FaqSection, which
  renders it and builds the FAQPage JSON-LD from it. Answer only from the
  catalogue, from this page's own copy and from src/data/terms.ts.

  Design only. Nothing here may read as financial, legal or regulatory advice or
  as a compliance claim (hard rule 7).

  The investor relations pack's "includes" lines mention a master file the
  client can reuse. That wording is shown on the package card only (owner
  decision D12). No question, answer or description here repeats it, because
  hard rule 7 allows no editable-file promise outside the card. See the owner
  inputs in the W14 report.
*/
const PACKAGE_IDS = ['ir-deck-basic', 'investor-relations', 'ir-shareholder-report'] as const;

/* Editable-file lines stay in pricing.ts for the quote agent and are not printed (OWNER-DECISIONS row 10). */
export const INVESTOR_RELATIONS_PACKAGES = packagesFor(PACKAGE_IDS).map((pkg) => ({
  ...pkg,
  features: pkg.features.filter((line) => !/editable/i.test(line)),
}));

export const INVESTOR_RELATIONS_FAQS: FAQItem[] = [
  {
    question: 'What do you design for investor relations?',
    answer:
      'An investor deck, a results presentation or investor pack with styled financial charts and data tables, and a full shareholder report with data visualisation throughout.',
  },
  {
    question: 'How much does investor relations design cost?',
    answer: `The investor deck is ${rand('ir-deck-basic')}. The investor relations pack or results presentation is ${randInline('investor-relations')}, and the premium shareholder report is ${rand('ir-shareholder-report')}.`,
  },
  {
    question: 'Who checks the numbers?',
    answer:
      'Your finance team does. You supply the approved figures and we design them. We do not produce or alter numbers, and the layout is revised against feedback from finance, legal or your company secretary before we deliver.',
  },
  {
    question: 'Do you give financial or regulatory advice?',
    answer:
      'No. We design the material. The figures, listing rules and any regulatory wording stay with your finance, legal and company secretarial teams.',
  },
  {
    question: 'What should my finance team send you?',
    answer:
      "The approved financial figures, your results calendar and presentation dates, last period's deck or report so we can keep it consistent, and the name of the person who signs off the final wording.",
  },
];

export const INVESTOR_RELATIONS_META_DESCRIPTION = `Investor relations design in Pretoria: investor deck ${rand('ir-deck-basic')}, results pack ${randInline('investor-relations')}, shareholder report ${rand('ir-shareholder-report')}. Styled financial charts and tables.`;
