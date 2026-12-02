import type { FAQItem } from './types';
import { includedFigure, packagesFor, rand, REVISIONS_SENTENCE } from './catalogue';

/*
  /pricing/presentation-design-services-pretoria

  Packages, prices and "what is included" are read from pricing.ts
  (powerpoint, presentation-professional, presentation-executive). The FAQ below
  is the only FAQ on the page: page.tsx hands this same array to FaqSection,
  which renders it and builds the FAQPage JSON-LD from it. Answer only from the
  catalogue, from this page's own copy and from src/data/terms.ts.

  The professional and executive packages list the file types a client receives.
  That wording is shown on the package cards only (owner decision D12). No
  question, answer or description here names a file type, a presentation program
  other than the catalogue's own "PowerPoint" product name, or an editable file,
  because hard rule 7 and D2 allow none of that outside the cards. See the owner
  inputs in the W14 report.
*/
const PACKAGE_IDS = ['powerpoint', 'presentation-professional', 'presentation-executive'] as const;

/* Lines that name a file type, a program or an editable file stay in pricing.ts for the quote agent and are not printed (owner decision, OWNER-DECISIONS row 10). */
const UNPRINTED = /editable|pptx|keynote|google slides|powerpoint/i;

export const PRESENTATION_PACKAGES = packagesFor(PACKAGE_IDS).map((pkg) => ({
  ...pkg,
  name: pkg.name.replace(/^PowerPoint p/, 'P'),
  features: pkg.features.filter((line) => !UNPRINTED.test(line)),
}));

/** Slide counts as pricing.ts states them. */
const PRO_SLIDES = includedFigure('presentation-professional', /up to (\d+) custom slides/i);
const EXEC_SLIDES = includedFigure('presentation-executive', /up to (\d+) slides/i);
const PRO_ROUNDS = includedFigure('presentation-professional', /(\d+) revision rounds/i);
const PACK_CONCEPTS = includedFigure('powerpoint', /(\d+) final concept/i);
const PACK_SLIDES = includedFigure('powerpoint', /(\d+) template slides/i);

export const PRESENTATION_FAQS: FAQItem[] = [
  {
    question: 'How much does presentation design cost?',
    answer: `The presentation concept pack is ${rand('powerpoint')}, the professional presentation deck is ${rand('presentation-professional')} and the executive presentation is ${rand('presentation-executive')}.`,
  },
  {
    question: 'What is the difference between a concept pack and a full deck?',
    answer: `A concept pack is a custom slide template with ${PACK_CONCEPTS} final concept and ${PACK_SLIDES} template slides, and further slides can be added. Your team writes the content. A full deck is designed for one purpose, such as a pitch, a board meeting or a tender: up to ${PRO_SLIDES} custom slides in the professional deck and up to ${EXEC_SLIDES} slides in the executive presentation.`,
  },
  {
    question: 'Can you redesign a deck we already have?',
    answer:
      'Yes. A full deck is designed slide by slide, starting from your outline or your existing slides. Send what you have and tell us how many slides you expect, and we will confirm the package and the price in a quote.',
  },
  {
    question: 'How many rounds of changes does a presentation include?',
    answer: `${REVISIONS_SENTENCE} The professional deck lists ${PRO_ROUNDS} revision rounds. An additional revision round is ${rand('extra-revision')}.`,
  },
  {
    question: 'What should I send you to start a presentation?',
    answer:
      'Your outline or existing slides, your logo, brand colours and fonts, any data you want charted, and where the presentation will be shown, for example a boardroom screen, a conference stage or an online meeting.',
  },
];

export const PRESENTATION_META_DESCRIPTION = `Presentation design in Pretoria: concept pack ${rand('powerpoint')}, professional deck of up to ${PRO_SLIDES} slides ${rand('presentation-professional')}, executive presentation of up to ${EXEC_SLIDES} slides ${rand('presentation-executive')}.`;
