import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** The smallest book the layout service takes, read from pricing.ts. */
const BOOK_MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);

/**
 * Copy editing and proofreading, Cape Town. Served REMOTELY from the Pretoria
 * studio. Priced per page from the catalogue (copy-editing). This page names
 * no editing method, no named style guide and no timing (OWNER-DECISIONS rows
 * 5 and 16), and offers no structural or developmental editing, which the
 * price list does not carry. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'editing',
  coverage: 'remote',
  province: 'Western Cape',
  slug: 'manuscript-editing-cape-town',
  placeName: 'Cape Town',
  linkLabel: 'Manuscript editing and proofreading in Cape Town',
  metaTitle: 'Manuscript Editing & Proofreading Cape Town | WL CreationX',
  metaDescription:
    `Copy editing and proofreading for Cape Town writers, students and tourism and wine businesses at ${rand('copy-editing')}. Run remotely from the Pretoria studio.`,
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Manuscript Editing and Proofreading for Cape Town Writers',
  lead:
    'Editing and proofreading for Cape Town and Western Cape writers, from novelists and postgraduate students to guesthouses and wine estates. The work is done remotely from our Pretoria studio: you email the text, it comes back corrected with a short list of queries, and the fee is worked out per page of roughly 400 to 500 words.',
  ctaLabel: 'Get a Cape Town editing quote',
  quickFacts: [
    { label: 'Based in', value: 'Pretoria; Cape Town work is remote' },
    { label: 'Contact', value: 'Email and video call' },
    { label: 'Rate', value: rand('copy-editing') },
  ],
  introHeading: 'Clean text for a city that sells itself in words',
  intro: [
    'In Cape Town, words do a lot of selling. Guesthouses, wine estates, restaurants and tour operators rely on copy to convince a visitor from another country, and a stray typo or an awkward phrase undermines the picture. Writers and students produce a great deal of text too: novels and memoirs, dissertations at the local universities, and reports for the many organisations in the city.',
    'Our job is the sentence level. We put grammar, spelling and punctuation right, make sure an estate, a cultivar or a street name is spelt the same way on every page, and smooth wording that trips the reader, without changing how you sound. Proofreading is a separate, final pass over pages that have already been laid out. Wherever we are unsure what you meant, we ask rather than assume.',
    'Structural and developmental editing, the kind that reorders chapters or reworks a plot, are not services we sell. If your draft needs that, a developmental editor should see it before we do. Nobody needs to travel for this: files come and go by email, and a video call settles anything a written query cannot.',
  ],
  servicesHeading: 'What Cape Town writers can send us',
  servicesIntro:
    'Three services from the price list, each handled from Pretoria.',
  services: [
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'Corrects and steadies text that already exists, from a one-page tasting note to a full dissertation. The rate is set per page.',
      href: '/manuscript-editing-and-proofreading-pretoria',
      linkLabel: 'How our editing works',
    },
    {
      title: 'Copywriting',
      priceId: 'copywriting',
      body:
        'For a guesthouse, tour operator or estate that needs fresh text rather than corrections: new copy written to your brief, with one round of changes included.',
      href: '/pricing/copywriting-services-pretoria-johannesburg',
      linkLabel: 'Copywriting prices',
    },
    {
      title: 'Book layout',
      priceId: 'book-layout',
      body:
        `Once a Cape Town manuscript is edited, we can typeset it and design its cover, ready for a printer in the Western Cape or elsewhere. Charged by the page, with ${BOOK_MIN_PAGES} pages as the minimum.`,
      href: '/book-layout-design-cape-town',
      linkLabel: 'Book layout in Cape Town',
    },
  ],
  districtsHeading: 'Where Cape Town\'s text comes from',
  districtsIntro:
    'Tourism copy, dissertations and memoirs are edited for different readers. All of it is done remotely.',
  districts: [
    {
      name: 'The City Bowl and the universities',
      note: 'Postgraduate dissertations, journal papers and first books by academics.',
    },
    {
      name: 'The Atlantic Seaboard and Waterfront',
      note: 'Hotel, property and tour copy read by visitors from abroad.',
    },
    {
      name: 'The Southern Suburbs',
      note: 'Memoirs, family histories and books by retired professionals.',
    },
    {
      name: 'Stellenbosch, Paarl and Franschhoek',
      note: 'Estate websites, brochures, tasting notes and farm histories.',
    },
  ],
  industriesHeading: 'Before you send Cape Town copy for editing',
  industries: [
    {
      name: 'Tourism and wine copy',
      body:
        'Visitors from abroad pick up small mistakes quickly. Decide how estate names, cultivars and place names are spelt and stick to it, and swap local idioms for plain wording a first-time visitor will follow.',
    },
    {
      name: 'Dissertations and theses',
      body:
        'Send the version you plan to submit, with tables and figures already in place, and name the referencing style your faculty uses. We edit the language; the findings are yours to defend.',
    },
    {
      name: 'Memoir and fiction',
      body:
        'Your voice stays. We mark slips and inconsistencies, such as a date that moves between chapters, and leave the choices to you. Printing the draft and reading it on paper first catches a lot.',
    },
    {
      name: 'Organisation reports and websites',
      body:
        'Pick one spelling convention and keep a short list of house terms, so a report written by several people still sounds like one organisation.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town editing job runs remotely',
  process: [
    {
      title: 'Email the text',
      body: 'Send the full document, or one chapter if it is long, and say how long the whole thing is. We reply with the page count and the price before any editing starts.',
    },
    {
      title: 'Corrections and a query list',
      body: 'The edited text comes back by email, with a separate list of questions wherever your meaning was unclear.',
    },
    {
      title: 'A call if you need one',
      body: 'Questions that are easier to talk through are settled on a video call. After that the final clean copy follows, and if we are also typesetting the book, its laid-out pages get a proofread.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Cape Town?',
      a: 'No. There is one studio, in Pretoria. Cape Town editing is handled by email and video call, and none of it needs a meeting in person.',
    },
    {
      q: 'What does editing cost for Cape Town clients?',
      a: `The rate is ${rand('copy-editing')} wherever you are, with a page counted as roughly 400 to 500 words. For a long manuscript we confirm the page count in writing first.`,
    },
    {
      q: 'Can you edit wine-estate and tourism copy for overseas visitors?',
      a: 'Yes. Tell us who will read it and we will favour plain, clear wording, and keep the names of estates, cultivars and places consistent.',
    },
    {
      q: 'Will you restructure my novel?',
      a: 'No. Structural and developmental editing are outside our service. We copy edit and proofread, so the shape of the book stays as you wrote it.',
    },
    {
      q: 'Can you follow my faculty\'s style guide?',
      a: 'Send it with your sample and we will tell you which parts of it an edit can apply. Spelling, punctuation, terms and the format of references are kept the same throughout.',
    },
  ],
  faqHeading: 'Questions about editing for Cape Town authors',
  closingHeading: 'Email us your text',
  closing:
    'Attach a sample, say how long the whole document is and which spelling or referencing rules apply. We will reply with a price, and a video call if it helps.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/how-to-prepare-a-manuscript-for-layout', label: 'Getting a manuscript ready for layout' },
    { href: '/creative-industry-blog-pretoria/website-content-checklist-south-africa', label: 'Website content checklist' },
  ],
};

export default page;
