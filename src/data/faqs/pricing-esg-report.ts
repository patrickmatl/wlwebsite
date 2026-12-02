import type { FAQItem } from './types';
import { includedFigure, packagesFor, rand } from './catalogue';

/*
  /pricing/sustainability-esg-report-design-services-pretoria

  Packages, prices and "what is included" are read from pricing.ts
  (esg-report-basic, esg-report, esg-integrated). The FAQ below is the only FAQ
  on the page: page.tsx hands this same array to FaqSection, which renders it and
  builds the FAQPage JSON-LD from it. Answer only from the catalogue, from this
  page's own copy and from src/data/terms.ts.

  Design only. No claim that a report meets a reporting framework or a listing
  rule, and no assurance or verification service (hard rule 7).

  Say each point once: the package cards carry what each report includes, so no
  question here lists it again.
*/
const PACKAGE_IDS = ['esg-report-basic', 'esg-report', 'esg-integrated'] as const;

export const ESG_REPORT_PACKAGES = packagesFor(PACKAGE_IDS);

/** Page counts as pricing.ts states them (the basic report's includes line, the full report's name). */
const BASIC_PAGES = includedFigure('esg-report-basic', /up to (\d+) pages/i);
const FULL_PAGES = includedFigure('esg-report', /up to (\d+) pages/i);

export const ESG_REPORT_FAQS: FAQItem[] = [
  {
    question: 'How much does ESG report design cost?',
    answer: `Basic ESG report design is ${rand('esg-report-basic')} for up to ${BASIC_PAGES} pages. A sustainability or ESG report of up to ${FULL_PAGES} pages is ${rand('esg-report')}, and an integrated annual and ESG report is ${rand('esg-integrated')}.`,
  },
  {
    question: 'How is an ESG report different from an annual report?',
    answer:
      'Some organisations put sustainability reporting inside the annual report and others publish a separate report. If you want both in one document, the integrated annual and ESG report combines them.',
  },
  {
    question: 'Do you write or check the sustainability data?',
    answer: `No. We design and lay out the content and data you supply, and writing, checking and assurance stay with your sustainability and finance teams. If you need text written, copywriting is a separate service at ${rand('copywriting')}.`,
  },
  {
    question: 'Do I get print and screen versions of the report?',
    answer: `The sustainability or ESG report of up to ${FULL_PAGES} pages includes print-ready artwork plus a screen-optimised PDF. The integrated annual and ESG report includes print-ready and digital versions.`,
  },
  {
    question: 'What should be ready before the layout starts?',
    answer:
      'Final or near-final report copy and data tables, images and approved case stories, the reporting framework you follow if any (an index table needs space planned early), and your assurance or sign-off timeline.',
  },
];

export const ESG_REPORT_META_DESCRIPTION = `Sustainability and ESG report design in Pretoria: basic report of up to ${BASIC_PAGES} pages ${rand('esg-report-basic')}, full report of up to ${FULL_PAGES} pages ${rand('esg-report')}, annual and ESG report ${rand('esg-integrated')}.`;
