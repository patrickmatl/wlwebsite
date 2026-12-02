import type { FAQItem } from './types';
import { includedFigure, packagesFor, rand } from './catalogue';

/*
  /pricing/infographic-data-visualization-design-pretoria

  Packages, prices and "what is included" are read from pricing.ts
  (infographic, data-visualisation, infographic-storytelling). The FAQ below is
  the only FAQ on the page: page.tsx hands this same array to FaqSection, which
  renders it and builds the FAQPage JSON-LD from it. Answer only from the
  catalogue, from this page's own copy and from src/data/terms.ts.

  No question here is about the files a client receives: that is shown on the
  package cards (owner decision D12) and nowhere else.
*/
const PACKAGE_IDS = ['infographic', 'data-visualisation', 'infographic-storytelling'] as const;

export const INFOGRAPHIC_PACKAGES = packagesFor(PACKAGE_IDS);

/** "12": how many graphics the largest package covers, as pricing.ts states it. */
const STORYTELLING_GRAPHICS = includedFigure('infographic-storytelling', /up to (\d+) infographics/i);

export const INFOGRAPHIC_FAQS: FAQItem[] = [
  {
    question: 'What is the difference between an infographic and a data visualisation set?',
    answer:
      'An infographic explains a process, comparison or idea with illustration and short text. A data visualisation set is a group of charts built from your data in one consistent visual system, so patterns are obvious at a glance. Many projects need both.',
  },
  {
    question: 'How much does infographic design cost?',
    answer: `A single custom infographic is ${rand('infographic')}, a data visualisation set is ${rand('data-visualisation')} and comprehensive visual storytelling is ${rand('infographic-storytelling')}. Comprehensive visual storytelling covers up to ${STORYTELLING_GRAPHICS} infographics or data visuals.`,
  },
  {
    question: 'What do I need to send you for an infographic?',
    answer:
      'Your source figures with units and dates, the comparison that matters most (for example year on year), where the graphic will be published and at what size, and any brand colours and fonts to follow.',
  },
  {
    question: 'Can the graphics be animated or interactive?',
    answer:
      'Yes, in the largest package. Comprehensive visual storytelling includes advanced animation and interactive options.',
  },
];

export const INFOGRAPHIC_META_DESCRIPTION = `Infographic and data visualisation design in Pretoria: infographic ${rand('infographic')}, data visualisation set ${rand('data-visualisation')}, visual storytelling of up to ${STORYTELLING_GRAPHICS} graphics ${rand('infographic-storytelling')}.`;
