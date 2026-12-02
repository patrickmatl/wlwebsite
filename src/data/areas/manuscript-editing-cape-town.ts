import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** "24", read from the catalogue note "Minimum 24 pages" so the copy cannot drift. */
const BOOK_MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);

/**
 * Copy editing and proofreading, Cape Town. Served REMOTELY from the Pretoria
 * studio. Priced per page from the catalogue (copy-editing). The catalogue
 * says only "grammar, consistency and tone edit of copy you already have", so
 * this page names no editing method, no named style guide and no timing
 * (OWNER-DECISIONS rows 5 and 16). No structural or developmental editing on
 * the price list. Do not copy this entry for another city.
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
    'WL CreationX edits and proofreads text for writers, students and businesses in Cape Town and the Western Cape: manuscripts, theses, tourism and wine-estate copy, and company documents. Editing is priced per page of roughly 400 to 500 words and run remotely from our Pretoria studio.',
  ctaLabel: 'Get a Cape Town editing quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Remote, by email and call' },
    { label: 'Price', value: rand('copy-editing') },
  ],
  introHeading: 'Clean text for a city that sells itself in words',
  intro: [
    'In Cape Town, words do a lot of selling. Guesthouses, wine estates, restaurants and tour operators rely on copy to convince a visitor from another country, and a stray typo or an awkward phrase undermines the picture. Writers and students produce a great deal of text too: novels and memoirs, dissertations at the local universities, and reports for the many organisations in the city.',
    'A copy edit corrects grammar, spelling and punctuation, keeps names and terms consistent, and smooths unclear sentences while keeping your voice. A proofread is the last pass over laid-out pages. We do both, and we flag queries for you to decide.',
    'We do not offer structural or developmental editing, where the shape of the whole manuscript is questioned. If your text needs that, find a developmental editor first and send the revised text to us. Everything is remote: you send your files by email, we return the edited text, and we talk through queries by video call.',
  ],
  servicesHeading: 'Editing services for Cape Town clients',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'A grammar, consistency and tone edit of copy you already have, priced per page of roughly 400 to 500 words, from a short document to a full manuscript.',
      href: '/manuscript-editing-and-proofreading-pretoria',
      linkLabel: 'Manuscript editing and proofreading',
    },
    {
      title: 'Copywriting',
      priceId: 'copywriting',
      body:
        'Original copy written to your brief, for websites, brochures and tourism material, with one round of changes.',
      href: '/pricing/copywriting-services-pretoria-johannesburg',
      linkLabel: 'Copywriting prices',
    },
    {
      title: 'Book layout',
      priceId: 'book-layout',
      body:
        `After editing, we can lay out the book with its cover. Priced per page with a minimum of ${BOOK_MIN_PAGES} pages.`,
      href: '/book-layout-design-cape-town',
      linkLabel: 'Book layout in Cape Town',
    },
    {
      title: 'Transcription',
      priceId: 'transcription',
      body:
        'Typed transcripts of clear audio, useful for turning interviews and dictated chapters into text.',
      href: '/pricing/transcription-services-pretoria-johannesburg',
      linkLabel: 'Transcription prices',
    },
  ],
  districtsHeading: 'Where Cape Town\'s text comes from',
  districtsIntro:
    'Tourism copy, dissertations and memoirs are edited for different readers. All of it is done remotely.',
  districts: [
    {
      name: 'The City Bowl and the universities',
      note: 'Dissertations, articles and book manuscripts from students and academics.',
    },
    {
      name: 'The Atlantic Seaboard and Waterfront',
      note: 'Hospitality, property and tourism copy for international readers.',
    },
    {
      name: 'The Southern Suburbs',
      note: 'Memoirs, family histories and professional books.',
    },
    {
      name: 'Stellenbosch, Paarl and Franschhoek',
      note: 'Wine-estate websites, brochures, tasting notes and history books.',
    },
  ],
  industriesHeading: 'Advice for Cape Town text',
  industries: [
    {
      name: 'Tourism and wine copy',
      body:
        'International readers notice small errors. Keep names of estates, grape varieties and places consistent, and avoid idioms that overseas readers may not follow. Short, clear sentences work best.',
    },
    {
      name: 'Dissertations and theses',
      body:
        'Tell us your institution\'s referencing style and send the final draft, with figures and tables in place. The argument and the research remain yours.',
    },
    {
      name: 'Memoir and fiction',
      body:
        'We correct errors and query anything unclear, while the voice stays yours. Read the text aloud before you send it.',
    },
    {
      name: 'Organisation reports and websites',
      body:
        'Agree a glossary and one spelling convention, so the text reads as one voice from page to page.',
    },
  ],
  localWork: [],
  processHeading: 'How an editing project runs',
  process: [
    {
      title: 'Sample and quote',
      body: 'Send a sample and the total length. We confirm the page count and the price before starting.',
    },
    {
      title: 'Edit and queries',
      body: 'We do a grammar, consistency and tone edit of the copy you send, and list anything unclear as a query for you to decide.',
    },
    {
      title: 'Your review by call or email',
      body: 'You review the edit and answer the queries. We discuss anything unclear on a video call.',
    },
    {
      title: 'Clean copy',
      body: 'We deliver a clean copy, and proofread laid-out pages if we typeset the book.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Cape Town?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. You deal directly with us by email, phone and video call.',
    },
    {
      q: 'How much does editing cost?',
      a: `Copy editing and proofreading is ${rand('copy-editing')}, where a page is roughly 400 to 500 words. Larger projects are confirmed in writing before we start.`,
    },
    {
      q: 'Do you do developmental editing?',
      a: 'No. We offer copy editing and proofreading only.',
    },
    {
      q: 'Can you edit to a style guide?',
      a: 'Send the style guide with your sample and we will say what the edit can cover. A copy edit keeps spelling, punctuation, terms and references consistent.',
    },
    {
      q: 'Can you edit text for an international audience?',
      a: 'We edit for clarity and consistency. If your readers are international, tell us, and we will favour plain, clear wording.',
    },
  ],
  faqHeading: 'Questions about editing for Cape Town authors',
  closingHeading: 'Tell us about your text',
  closing:
    'Send a sample, the total length and the style you need. We will confirm the price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained', label: 'Copy editing vs proofreading explained' },
    { href: '/creative-industry-blog-pretoria/self-publishing-in-south-africa-guide', label: 'Self-publishing in South Africa' },
  ],
};

export default page;
