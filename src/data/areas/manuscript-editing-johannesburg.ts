import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** "24", read from the catalogue note "Minimum 24 pages" so the copy cannot drift. */
const BOOK_MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);

/**
 * Copy editing and proofreading, Johannesburg. Served REMOTELY from the
 * Pretoria studio. Priced per page from the catalogue (copy-editing). The
 * catalogue says only "grammar, consistency and tone edit of copy you already
 * have", so this page names no editing method and no timing (OWNER-DECISIONS
 * rows 5 and 16). No structural or developmental editing on the price list.
 * Do not copy this entry for another city.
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
    'WL CreationX edits and proofreads text for professionals, authors and companies in Johannesburg, Sandton and the surrounding metro: reports, proposals, tender responses, manuscripts and web copy. Editing is priced per page of roughly 400 to 500 words and run remotely from our Pretoria studio.',
  ctaLabel: 'Get a Johannesburg editing quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Remote, by email and call' },
    { label: 'Price', value: rand('copy-editing') },
  ],
  introHeading: 'Text that has to survive a hostile reader',
  intro: [
    'Much of what is written in Johannesburg is read by someone who is looking for a reason to say no: a tender evaluator, an investor, a regulator, a prospective client comparing five proposals. In that situation, errors cost credibility. A misplaced decimal, an inconsistent company name or a sentence that has to be read twice can tip the balance.',
    'A copy edit catches those problems. We correct grammar and spelling, make names, terms and numbers consistent, and tighten sentences that are unclear, in your voice and to your house style. A proofread is the last check over the laid-out document. We flag queries for you to decide and return a clean copy.',
    'We do not offer structural or developmental editing. Johannesburg is close to our Pretoria studio, but editing is a remote service: files by email, queries by video call, and nobody has to travel.',
  ],
  servicesHeading: 'Editing services for Johannesburg clients',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'We edit copy you already have for grammar, consistency and tone, priced per page of roughly 400 to 500 words, whether it is a short proposal or a full manuscript.',
      href: '/manuscript-editing-and-proofreading-pretoria',
      linkLabel: 'Manuscript editing and proofreading',
    },
    {
      title: 'Copywriting',
      priceId: 'copywriting',
      body:
        'Original copy written to your brief for websites, brochures and company profiles, with one round of changes.',
      href: '/pricing/copywriting-services-pretoria-johannesburg',
      linkLabel: 'Copywriting prices',
    },
    {
      title: 'Company profile design',
      priceId: 'company-profile',
      body:
        'Once the text is edited, it can be designed as a company profile, priced per page.',
      href: '/company-profile-design-pretoria',
      linkLabel: 'Company profile design',
    },
    {
      title: 'Book layout',
      priceId: 'book-layout',
      body:
        `For a book, we lay out the edited text with a matching cover. Priced per page with a minimum of ${BOOK_MIN_PAGES} pages.`,
      href: '/book-layout-design-johannesburg',
      linkLabel: 'Book layout in Johannesburg',
    },
  ],
  districtsHeading: 'Where Johannesburg\'s text comes from',
  districtsIntro:
    'Proposals, investor documents and theses are all read by someone checking for mistakes.',
  districts: [
    {
      name: 'Sandton and Rosebank',
      note: 'Investor documents, proposals, policies and executive writing where every number must agree.',
    },
    {
      name: 'Braamfontein and the university precinct',
      note: 'Theses, journal articles and book manuscripts from researchers.',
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
  industriesHeading: 'Advice for Johannesburg text',
  industries: [
    {
      name: 'Tenders and proposals',
      body:
        'Answer the question that is asked, in the order it is asked, and use the evaluator\'s own headings. Check every figure against the source before editing, since an editor corrects language, not your numbers.',
    },
    {
      name: 'Investor and corporate documents',
      body:
        'Agree a glossary and one spelling and numbering convention. Send the final draft, not one that is still changing. Legal and financial accuracy remain with your advisers.',
    },
    {
      name: 'Books and manuscripts',
      body:
        'Edit before layout. We keep your voice and query anything unclear. Read the text aloud before you send it.',
    },
    {
      name: 'Web and marketing copy',
      body:
        'Short text is read closely. Keep sentences plain, use the words customers use and check that every claim is true.',
    },
  ],
  localWork: [],
  processHeading: 'How an editing project runs',
  process: [
    {
      title: 'Sample and quote',
      body: 'Send a short sample and the total length. We confirm the page count and the price before work starts.',
    },
    {
      title: 'Edit and queries',
      body: 'The edit covers grammar, consistency and tone. Anything unclear becomes a query for you to decide.',
    },
    {
      title: 'Your review',
      body: 'You review the edit and answer the queries, by email or on a video call.',
    },
    {
      title: 'Clean copy',
      body: 'We return a clean copy, and proofread laid-out pages where we typeset the document.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. Editing is done remotely, by email, phone and video call.',
    },
    {
      q: 'How much does editing cost?',
      a: `Editing is priced at ${rand('copy-editing')}, and a page is roughly 400 to 500 words. We confirm larger projects in writing before we start.`,
    },
    {
      q: 'Do you check facts and figures?',
      a: 'We check consistency, such as a number that appears differently in two places, and query it. We do not verify facts or give legal or financial advice. That remains with you and your advisers.',
    },
    {
      q: 'Do you do developmental editing?',
      a: 'No. We offer copy editing and proofreading only.',
    },
    {
      q: 'Can you work to a tender deadline?',
      a: 'Tell us your deadline at the start. The schedule is confirmed when the 50% deposit books the job.',
    },
  ],
  faqHeading: 'Questions about editing for Johannesburg authors',
  closingHeading: 'Tell us about your text',
  closing:
    'Send a sample, the total length and your deadline. We will confirm the price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained', label: 'Copy editing vs proofreading explained' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-a-manuscript-for-layout', label: 'How to prepare a manuscript for layout' },
  ],
};

export default page;
