import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** "24", read from the catalogue note "Minimum 24 pages" so the copy cannot drift. */
const BOOK_MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);

/**
 * Manuscript copy editing and proofreading, Pretoria. In person at the
 * Pretoria studio, remote elsewhere. Priced per page (about 400 to 500 words)
 * from the catalogue (copy-editing). The catalogue says only "grammar,
 * consistency and tone edit of copy you already have", so this page names no
 * editing method, no named style guide and no timing (OWNER-DECISIONS rows 5
 * and 16). Developmental or structural editing is NOT on the price list, so
 * this page must not promise it. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'editing',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'manuscript-editing-and-proofreading-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'Manuscript editing and proofreading in Pretoria',
  metaTitle: 'Manuscript Editing & Proofreading Pretoria | WL CreationX',
  metaDescription:
    `Copy editing and proofreading in Pretoria at ${rand('copy-editing')}. Grammar, consistency and tone edits for manuscripts, theses, reports and company documents.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Manuscript Editing and Proofreading in Pretoria',
  lead:
    'WL CreationX offers copy editing and proofreading from the Pretoria studio: grammar, consistency and tone edits for manuscripts, theses, reports and company documents, priced per page of roughly 400 to 500 words. Authors in Pretoria can arrange to talk their text through at the studio, and writers across South Africa can work with us by email and video call.',
  ctaLabel: 'Get an editing quote',
  quickFacts: [
    { label: 'Price', value: rand('copy-editing') },
    { label: 'A page is', value: 'About 400 to 500 words' },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'What editing can and cannot do for your text',
  intro: [
    'People use the word editing for several different jobs, and it helps to know which one you are buying. A copy edit improves what is on the page: grammar, spelling, punctuation, consistency of terms and names, clarity, and tone. A proofread is the final check for errors in the text once it has been laid out. Both work on the sentences, not on the story.',
    'Structural or developmental editing is a different job, where the shape of the whole manuscript is questioned: whether chapters are in the right order, whether the argument holds, whether the plot works. That is not on our price list, and we will say so plainly instead of pretending otherwise. If you need it, find a specialist developmental editor, and bring the text to us afterwards.',
    'Where something is unclear we flag it as a query for you to decide instead of guessing, because it is your text. The best time to edit is before layout, since changes after typesetting cost time. We also lay out books, so the two services work together.',
  ],
  servicesHeading: 'What we edit',
  servicesIntro:
    'Editing and the writing and layout services that go with it, from the price list.',
  services: [
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'A grammar, consistency and tone edit of copy you already have, priced per page of roughly 400 to 500 words, from a short document to a full manuscript.',
      href: '/pricing/copy-editing-services-pretoria-johannesburg',
      linkLabel: 'Copy editing prices',
    },
    {
      title: 'Copywriting',
      priceId: 'copywriting',
      body:
        'Original copy written to your brief, for websites, brochures and company profiles, with one round of changes. Priced per page of roughly 400 to 500 words.',
      href: '/pricing/copywriting-services-pretoria-johannesburg',
      linkLabel: 'Copywriting prices',
    },
    {
      title: 'Book and e-book layout',
      priceId: 'book-layout',
      body:
        `After editing, the book is laid out with the cover. Priced per page with a minimum of ${BOOK_MIN_PAGES} pages.`,
      href: '/book-layout-design-pretoria',
      linkLabel: 'Book layout and typesetting',
    },
    {
      title: 'Transcription',
      priceId: 'transcription',
      body:
        'A typed transcript of clear audio, with speaker labels where needed, useful for turning interviews and dictated chapters into text before editing.',
      href: '/pricing/transcription-services-pretoria-johannesburg',
      linkLabel: 'Transcription prices',
    },
  ],
  districtsHeading: 'Writers across Pretoria',
  districtsIntro:
    'A dissertation, a memoir and a tender response each need a different kind of edit.',
  districts: [
    {
      name: 'Hatfield and the university area',
      note: 'Dissertations, theses and articles from postgraduate students and researchers, where consistency of terms, references and headings matters.',
    },
    {
      name: 'Brooklyn, Waterkloof and Lynnwood',
      note: 'Authors of memoirs and novels, and professionals writing books about their field, who want a clean text before layout.',
    },
    {
      name: 'Centurion and Menlyn',
      note: 'Corporate writers with proposals, policies, tender responses and manuals that must read clearly.',
    },
    {
      name: 'Arcadia and the government precinct',
      note: 'Public bodies and associations with reports, guidelines and public notices that need a consistent voice.',
    },
  ],
  industriesHeading: 'Advice for different kinds of text',
  industries: [
    {
      name: 'Fiction and memoir',
      body:
        'A copy edit keeps your voice. We correct errors and inconsistencies, such as a character\'s eye colour changing, and query anything unclear, while the choices stay yours. Read your own text aloud before sending it, because it catches things the eye misses.',
    },
    {
      name: 'Theses and academic writing',
      body:
        'Tell us the referencing style your institution requires, so the edit keeps your references consistent. The argument and the research remain the author\'s.',
    },
    {
      name: 'Business and technical documents',
      body:
        'Agree a glossary of terms before editing, so that the same thing is called the same name throughout. Send the final version, not a draft that is still changing.',
    },
    {
      name: 'Websites and marketing copy',
      body:
        'Short text needs more care, not less. Every word is seen. We can edit existing copy or write it from your brief. See our website content checklist for what to prepare.',
    },
  ],
  localWork: [],
  processHeading: 'How an editing project runs',
  process: [
    {
      title: 'Sample and quote',
      body: 'Send a sample of the text and the total length. We confirm the page count and the price before starting.',
    },
    {
      title: 'Edit and queries',
      body: 'We do a grammar, consistency and tone edit of the copy you send, and list anything unclear as a query for you to decide.',
    },
    {
      title: 'Your review',
      body: 'You review the edit and answer the queries. If an issue needs a second look, we discuss it.',
    },
    {
      title: 'Clean copy and proofread',
      body: 'We produce a clean copy for layout, and proofread the laid-out pages if we typeset the book.',
    },
  ],
  faqs: [
    {
      q: 'How much does editing cost?',
      a: `Copy editing and proofreading is ${rand('copy-editing')}, where a page is roughly 400 to 500 words. A longer document is priced by its page count, and larger projects are confirmed in writing before we start.`,
    },
    {
      q: 'Do you do developmental or structural editing?',
      a: 'No. Our service is copy editing and proofreading: grammar, consistency, clarity and tone. If your manuscript needs structural work, you will need a specialist developmental editor first.',
    },
    {
      q: 'Will you rewrite my text?',
      a: 'A copy edit improves what you wrote and keeps your voice. If you want text written from scratch, that is copywriting, a separate service.',
    },
    {
      q: 'Can you edit to a particular style guide?',
      a: 'If your institution or publisher has a style guide, send it with your sample and we will say what the edit can cover. A copy edit keeps spelling, punctuation, terms and references consistent.',
    },
    {
      q: 'Can I come to the studio to discuss my manuscript?',
      a: 'Yes, by arrangement at 194 Bancor Avenue in Waterkloof Glen. Writers elsewhere in South Africa can work with us by email and video call.',
    },
    {
      q: 'How long will it take?',
      a: 'It depends on the length and on how quickly you answer queries. Tell us your deadline at the start. The schedule is confirmed when the 50% deposit books the job.',
    },
  ],
  faqHeading: 'Questions about editing and proofreading',
  closingHeading: 'Tell us about your text',
  closing:
    'Send a sample, the total length and the style you need. We will confirm the price, and you can arrange to talk it through at the studio.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained', label: 'Copy editing vs proofreading explained' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-a-manuscript-for-layout', label: 'How to prepare a manuscript for layout' },
    { href: '/creative-industry-blog-pretoria/self-publishing-in-south-africa-guide', label: 'Self-publishing in South Africa' },
  ],
};

export default page;
