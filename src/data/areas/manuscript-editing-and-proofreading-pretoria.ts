import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** Book layout's page minimum, taken from its catalogue note so the copy cannot drift. */
const BOOK_MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);

/**
 * Manuscript copy editing and proofreading, Pretoria. In person at the
 * Pretoria studio, remote elsewhere. Priced per page (about 400 to 500 words)
 * from the catalogue (copy-editing). The catalogue describes the service only
 * as a language edit of existing copy, so this page names no editing method,
 * no named style guide and no timing (OWNER-DECISIONS rows 5 and 16).
 * Developmental or structural editing is NOT on the price list, so this page
 * must not promise it. Do not copy this entry for another city.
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
    'Copy editing and proofreading from our Waterkloof Glen studio, for manuscripts, theses, reports and company documents. We fix grammar and spelling, keep names and terms consistent and steady the tone, and charge per page, a page being about 400 to 500 words. Pretoria writers can book a time to go through the queries with us in person, and writers in other provinces work with us by email and video call.',
  ctaLabel: 'Get an editing quote',
  quickFacts: [
    { label: 'Price', value: rand('copy-editing') },
    { label: 'Counted per', value: 'Page of about 400 to 500 words' },
    { label: 'Meet us', value: '194 Bancor Ave, by arrangement' },
  ],
  introHeading: 'What editing can and cannot do for your text',
  intro: [
    'People use the word editing for several different jobs, and it helps to know which one you are buying. A copy edit works on what is already on the page: grammar, spelling, punctuation, the same term and name used throughout, clear sentences and an even tone. A proofread is the last check, done once the text has been laid out. Both deal with sentences, not with the story or the argument.',
    'Developmental or structural editing, which asks whether the chapters sit in the right order, whether the plot works or whether a thesis argument holds, is a different job and is not on our price list. We say so up front. If your manuscript needs it, work with a specialist first and bring the revised text to us afterwards.',
    'Where a sentence could mean two things we do not guess. It goes on a query list for you to decide, because the text is yours. Edit before layout if you can, since changes after typesetting take longer, and because we lay out books too, the edited file can move straight to that stage.',
  ],
  servicesHeading: 'What we edit, and what goes with it',
  servicesIntro:
    'Editing on its own, or with the transcription, layout and writing work around it.',
  services: [
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'The catalogue calls it a grammar, consistency and tone edit of copy you already have. That covers anything from a short policy to a full Hatfield thesis, and the price is per page.',
      href: '/pricing/copy-editing-services-pretoria-johannesburg',
      linkLabel: 'Copy editing prices',
    },
    {
      title: 'Transcription',
      priceId: 'transcription',
      body:
        'For researchers with recorded interviews and authors who dictate: a typed transcript of clear audio, with speaker labels where needed, ready to be shaped into chapters or appendices and then edited.',
      href: '/pricing/transcription-services-pretoria-johannesburg',
      linkLabel: 'Transcription prices',
    },
    {
      title: 'Book and e-book layout',
      priceId: 'book-layout',
      body:
        `When the edit is done, the clean text can be typeset at the same studio, with the cover designed alongside it. Charged per page, ${BOOK_MIN_PAGES} pages at least.`,
      href: '/book-layout-design-pretoria',
      linkLabel: 'Book layout and typesetting',
    },
    {
      title: 'Copywriting',
      priceId: 'copywriting',
      body:
        'When a Menlyn or Centurion firm needs new text rather than a polish of old text: original copy to your brief for a website, brochure or company profile, with one round of changes.',
      href: '/pricing/copywriting-services-pretoria-johannesburg',
      linkLabel: 'Copywriting prices',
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
      name: 'Arcadia and Sunnyside',
      note: 'Associations, non-profits and institutions with reports, guidelines and notices that need to sound like one organisation.',
    },
  ],
  industriesHeading: 'Advice for different kinds of text',
  industries: [
    {
      name: 'Fiction and memoir',
      body:
        'A copy edit keeps your voice. We correct errors and inconsistencies, such as a character\'s eye colour changing, and raise anything unclear as a question, while the choices stay yours. Read your own text aloud before sending it, because it catches things the eye misses.',
    },
    {
      name: 'Theses and academic writing',
      body:
        'Tell us the referencing style your institution requires, so the edit keeps your references consistent. The argument and the research belong to the author.',
    },
    {
      name: 'Business and technical documents',
      body:
        'Agree a glossary of terms before editing, so that the same thing is called the same name throughout. Send the final version, not a draft that is still changing.',
    },
    {
      name: 'Websites and marketing copy',
      body:
        'Short text needs more care, not less, because every word is seen. We can edit existing copy or write it from your brief. See our website content checklist for what to prepare.',
    },
  ],
  localWork: [],
  processHeading: 'How an editing project runs',
  process: [
    {
      title: 'A sample and a page count',
      body: 'Email a chapter or a few pages and tell us the full length. We count the pages and put the price in writing before any editing begins.',
    },
    {
      title: 'The edit',
      body: 'We work through the text for grammar, consistency and tone. Anything we cannot settle on your behalf goes on the query list.',
    },
    {
      title: 'Queries at the studio or by email',
      body: 'Pretoria writers can book a time at 194 Bancor Avenue to go through the queries across the table. Anyone further away answers them by email or on a video call.',
    },
    {
      title: 'Clean text, then a proofread',
      body: 'You receive a clean file ready for layout. If we typeset the book as well, we proofread the laid-out pages before they go to print.',
    },
  ],
  faqs: [
    {
      q: 'What does copy editing cost?',
      a: `${rand('copy-editing')}, and a page here means about 400 to 500 words of your text. We count your document, then confirm the price in writing before the edit starts.`,
    },
    {
      q: 'Do you do developmental or structural editing?',
      a: 'No. We copy edit and proofread: grammar, spelling, consistency and tone. A manuscript that needs its structure reworked should go to a specialist developmental editor first.',
    },
    {
      q: 'Will you rewrite my thesis?',
      a: 'No. The edit tidies the language and keeps it in your voice, and the research, the argument and the conclusions stay yours. Text written from scratch is copywriting, a separate service.',
    },
    {
      q: 'Can you work to my university\'s referencing style?',
      a: 'Send the style guide or the referencing rules with your sample, and we will tell you what the edit can cover. Within the edit we keep spelling, punctuation, terms and the form of references consistent.',
    },
    {
      q: 'Can we go through the edit in person?',
      a: 'Yes, by arrangement at the studio, 194 Bancor Avenue in Waterkloof Glen. Bring a printout or a laptop and we work through the queries together.',
    },
  ],
  faqHeading: 'Questions about editing and proofreading',
  closingHeading: 'Send us a few pages',
  closing:
    'Email a sample, the full length of the document and any style rules you follow. We will confirm the price, and if you are in Pretoria we can set a time to meet at the studio.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained', label: 'Copy editing vs proofreading explained' },
    { href: '/creative-industry-blog-pretoria/self-publishing-in-south-africa-guide', label: 'Self-publishing in South Africa' },
  ],
};

export default page;
