import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** Page minimum for book layout, looked up in the catalogue. */
const BOOK_MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);

/**
 * Copy editing and proofreading, Johannesburg. Served REMOTELY from the
 * Pretoria studio and priced per page from the catalogue (copy-editing). No
 * editing method and no timing are named here (OWNER-DECISIONS rows 5 and
 * 16). Structural and developmental editing are not on the price list and are
 * not offered. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'editing',
  coverage: 'remote',
  province: 'Gauteng',
  slug: 'manuscript-editing-johannesburg',
  placeName: 'Johannesburg',
  linkLabel: 'Manuscript editing and proofreading in Johannesburg',
  // 'Manuscript Editing & Proofreading Johannesburg | WL CreationX' is 61 characters and titles are kept to 60,
  // so the keyword part is shortened (the H1 and description carry "proofreading") and the brand stays.
  metaTitle: 'Manuscript Editing Johannesburg | WL CreationX',
  metaDescription:
    `Copy editing and proofreading for Johannesburg professionals, authors and companies at ${rand('copy-editing')}. Reports, proposals and manuscripts, done remotely.`,
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Manuscript Editing and Proofreading in Johannesburg',
  lead:
    'For Johannesburg and Sandton professionals, companies and authors, we copy edit and proofread reports, proposals, tender responses, manuscripts and website text. Work is billed by the page, each page being 400 to 500 words or so, and handled remotely from our Pretoria studio.',
  ctaLabel: 'Get a Johannesburg editing quote',
  quickFacts: [
    { label: 'Billed', value: rand('copy-editing') },
    { label: 'Done from', value: 'Our Pretoria studio' },
    { label: 'Meetings', value: 'Video call' },
  ],
  introHeading: 'Text that has to survive a hostile reader',
  intro: [
    'Much of what is written in Johannesburg is read by someone who is looking for a reason to say no: a tender evaluator, an investor, a regulator, a prospective client comparing five proposals. In that situation, errors cost credibility. A misplaced decimal, an inconsistent company name or a sentence that has to be read twice can tip the balance.',
    'That is the work: grammar and spelling put right, company names, defined terms and figures made to agree wherever they appear, and sentences that need a second reading tightened, in your house style and your voice. The proofread comes last, on the designed document. Anything we cannot resolve alone goes back to you as a question.',
    'We do not do structural or developmental editing. Johannesburg is near our Pretoria studio, yet editing runs remotely: the document travels by email and questions are settled on a video call.',
  ],
  servicesHeading: 'Editing, and the documents that follow it',
  servicesIntro:
    'Copy editing first, then the design work an edited document often goes on to.',
  services: [
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'For a bid that must read cleanly on the first pass, a board pack or a book: the text you have is checked for grammar, consistency and tone, and charged per page.',
      href: '/manuscript-editing-and-proofreading-pretoria',
      linkLabel: 'Our editing service in full',
    },
    {
      title: 'Company profile design',
      priceId: 'company-profile',
      body:
        'Once the wording is settled, a Sandton consultancy or an East Rand manufacturer can have it designed as a company profile, priced per page.',
      href: '/company-profile-design-pretoria',
      linkLabel: 'Company profile design',
    },
    {
      title: 'Book layout',
      priceId: 'book-layout',
      body:
        `A leadership book or company history is typeset after the edit, with a cover to match. Per-page pricing, ${BOOK_MIN_PAGES} pages minimum.`,
      href: '/book-layout-design-johannesburg',
      linkLabel: 'Book layout in Johannesburg',
    },
  ],
  districtsHeading: 'Who writes what in Johannesburg',
  districtsIntro:
    'Proposals, investor documents and theses are all read by someone checking for mistakes.',
  districts: [
    {
      name: 'Sandton and Rosebank',
      note: 'Investor documents, proposals, policies and executive writing where every number must agree.',
    },
    {
      name: 'Braamfontein and the university precinct',
      note: 'Theses, journal papers and academic books, where references and terms must match from the first chapter onwards.',
    },
    {
      name: 'Randburg, Fourways and the northern suburbs',
      note: 'Small-business web copy, brochures and professional guides.',
    },
    {
      name: 'The East Rand and the industrial areas',
      note: 'Technical manuals, safety procedures and tender documents.',
    },
  ],
  industriesHeading: 'Notes for Johannesburg documents',
  industries: [
    {
      name: 'Tenders and proposals',
      body:
        'Answer the question that is asked, in the order it is asked, and use the evaluator\'s own headings. Check every figure against the source before editing, since an editor corrects language, not your numbers.',
    },
    {
      name: 'Investor and corporate documents',
      body:
        'Settle a glossary and one numbering convention up front. Send the final draft, not one that is still changing. Legal and financial accuracy remain with your advisers.',
    },
    {
      name: 'Books and manuscripts',
      body:
        'Get the edit done before the book goes to layout, because every correction after typesetting means re-flowing pages. Your voice is kept, and unclear passages come back as questions.',
    },
    {
      name: 'Web and marketing copy',
      body:
        'Short text is read closely. Keep sentences plain, use the words customers use and check that every claim is true.',
    },
  ],
  localWork: [],
  processHeading: 'How a Johannesburg editing job runs',
  process: [
    {
      title: 'Send the document and the deadline',
      body: 'Email the draft, or part of it if it is long, with its length and the date it must be submitted. We confirm the page count and price in writing.',
    },
    {
      title: 'Edit and question list',
      body: 'Grammar, consistency and tone are corrected throughout, and any figure or name that disagrees with itself elsewhere in the document is flagged for you to check.',
    },
    {
      title: 'Answers, then the final copy',
      body: 'You answer the questions by email or on a video call, and we return the clean version. Where we also design the document, its laid-out pages get a proofread.',
    },
  ],
  faqs: [
    {
      q: 'Is there a Johannesburg office?',
      a: 'No, only the studio in Waterkloof Glen, Pretoria. Johannesburg clients send documents by email, and we talk through questions by phone or video call.',
    },
    {
      q: 'Do you check facts and figures?',
      a: 'We check consistency, such as a number that appears differently in two places, and query it. We do not verify facts or give legal or financial advice. That remains with you and your advisers.',
    },
    {
      q: 'Can you restructure a proposal or a book?',
      a: 'No. Structural and developmental editing are not part of our service. We edit the language of the document you send, in the order you wrote it.',
    },
    {
      q: 'Can you work to a tender deadline?',
      a: 'Give us the submission date when you first send the document. The schedule is fixed when the 50% deposit books the job.',
    },
    {
      q: 'Can you edit to our house style?',
      a: 'Send the house style or writing guide with the draft. Its rules for spelling, capitals and numbers are then followed through the edit.',
    },
  ],
  faqHeading: 'Questions about editing Johannesburg documents',
  closingHeading: 'Send the draft and the deadline',
  closing:
    'Email the document, its length and when it is due. We will come back with a price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/what-to-include-in-a-company-profile-south-africa', label: 'What to include in a company profile' },
    { href: '/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained', label: 'Which do you need: a copy edit or a proofread?' },
  ],
};

export default page;
