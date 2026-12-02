import type { FAQItem } from './types';
import type { AreaPage } from '@/data/area-pages';
import { FULL_ADDRESS } from '@/data/business';

/*
  /service-areas-pretoria

  Coverage wording follows hard rule 4 and the header of src/data/area-pages.ts:
   - in person in the Pretoria metro (Centurion and Pretoria East count as Pretoria);
   - remote by default everywhere else;
   - on-site work elsewhere by arrangement, with travel costed and agreed first;
   - never "no travel charge" outside Pretoria and Centurion, never a travel figure.

  Visits to the studio are by arrangement. Whether anyone may drop in without
  booking is an open owner decision (D13), so nothing here says "welcome during
  opening hours".

  The FAQ below is the only FAQ on the page: page.tsx hands this same array to
  FaqSection, which renders it and builds the FAQPage JSON-LD from it.
*/
export const IN_PERSON_LABEL = 'In person, Pretoria metro';
export const REMOTE_LABEL = 'Remote';

/*
  Card wording for the area cards on the index page.

  The cards print each area page's metaDescription. Add an entry here only if a
  description breaks a rule when it is shown on this page, and correct the
  description itself as well, because that is the text search results show.
  There are no overrides today: every area description follows the coverage,
  ownership and catalogue rules, and faq-integrity.test.ts checks every word the
  index page prints, the cards included. The prices come from the catalogue,
  never typed.
*/
export const AREA_CARD_COPY: Readonly<Record<string, string>> = {};

/** The description a card on the index page shows for an area page. */
export function areaCardCopy(area: Pick<AreaPage, 'slug' | 'metaDescription'>): string {
  return AREA_CARD_COPY[area.slug] ?? area.metaDescription;
}

export const SERVICE_AREAS_FAQS: FAQItem[] = [
  {
    question: 'Do you have an office outside Pretoria?',
    answer: `No. We have one studio, at ${FULL_ADDRESS}, and no offices anywhere else.`,
  },
  {
    question: 'Where do you meet clients in person?',
    answer:
      'At our studio in Waterkloof Glen, by arrangement. In person means the Pretoria metro, which includes Centurion and Pretoria East. Everywhere else we work remotely by default.',
  },
  {
    question: 'Can you work on site outside the Pretoria metro?',
    answer:
      'By arrangement. On-site work elsewhere, such as a shoot, is possible, but travel has a cost, and we cost it and agree it with you before anything is booked.',
  },
  {
    question: 'How does a remote project work?',
    answer:
      'We take the brief on a video call and send concepts as PDFs you can comment on. The two rounds of changes built into the quoted price happen the same way, and one designer stays on your project from brief to handover.',
  },
  {
    question: 'How is printing handled for clients outside Pretoria?',
    answer:
      'We buy printing in from trade printers. A job can be produced in Gauteng and couriered to you, or the print-ready files can go to a printer near you. Printing is always quoted separately.',
  },
  {
    question: 'Which provinces do you work in?',
    answer:
      'All nine, remotely from our Pretoria studio. The larger cities have their own pages on this site, and smaller towns are served the same way.',
  },
];
