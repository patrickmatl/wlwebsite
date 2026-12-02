import type { FAQItem } from './types';
import { includedFigure, packagesFor, rand } from './catalogue';

/*
  /pricing/interactive-digital-publication-interactive-pdf-design-pretoria

  Packages, prices and "what is included" are read from pricing.ts
  (interactive-pdf-starter, interactive-pdf, interactive-pdf-enterprise). The
  FAQ below is the only FAQ on the page: page.tsx hands this same array to
  FaqSection, which renders it and builds the FAQPage JSON-LD from it. Answer
  only from the catalogue, from this page's own copy and from src/data/terms.ts.
*/
const PACKAGE_IDS = ['interactive-pdf-starter', 'interactive-pdf', 'interactive-pdf-enterprise'] as const;

export const INTERACTIVE_PDF_PACKAGES = packagesFor(PACKAGE_IDS);

/** Page counts as pricing.ts states them (the starter's includes line, the publication's name). */
const STARTER_PAGES = includedFigure('interactive-pdf-starter', /up to (\d+) pages/i);
const PUBLICATION_PAGES = includedFigure('interactive-pdf', /up to (\d+) pages/i);

export const INTERACTIVE_PDF_FAQS: FAQItem[] = [
  {
    question: 'What makes a PDF interactive?',
    answer:
      'It has working navigation and internal links, a clickable contents page and cross-references. Readers can jump straight to the section they need instead of scrolling through a flat file.',
  },
  {
    question: 'How much does an interactive PDF cost?',
    answer: `The starter interactive PDF is ${rand('interactive-pdf-starter')}, the interactive digital publication is ${rand('interactive-pdf')} and the enterprise interactive publication is ${rand('interactive-pdf-enterprise')}.`,
  },
  {
    question: 'How many pages can an interactive PDF have?',
    answer: `The starter covers up to ${STARTER_PAGES} pages and the interactive digital publication covers up to ${PUBLICATION_PAGES} pages. The enterprise publication has an extended page count, so send us the length of your document and we will quote it.`,
  },
  {
    question: 'Will the PDF be small enough to email?',
    answer:
      'The interactive digital publication includes file size optimised for email and web. If readers will open the file on a phone, tell us when you brief us.',
  },
  {
    question: 'Can an interactive PDF include video or forms?',
    answer:
      'Embedded media and forms are part of the enterprise interactive publication, which also includes full interactive navigation.',
  },
  {
    question: 'What should I send you to start an interactive PDF?',
    answer:
      'The source document or finished copy, a list of the links and destinations you want included, where readers will open it (email, your website or a phone), and your brand guidelines plus any images or video to embed.',
  },
];

export const INTERACTIVE_PDF_META_DESCRIPTION = `Interactive PDF design in Pretoria: starter PDF of up to ${STARTER_PAGES} pages ${rand('interactive-pdf-starter')}, digital publication of up to ${PUBLICATION_PAGES} pages ${rand('interactive-pdf')}, enterprise publication ${rand('interactive-pdf-enterprise')}.`;
