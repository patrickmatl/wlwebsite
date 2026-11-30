import type { AreaPage } from '@/data/area-pages';

/**
 * Copy editing and proofreading, Johannesburg. Served REMOTELY from the
 * Pretoria studio. Priced per page from the catalogue (copy-editing). No
 * structural or developmental editing on the price list. Do not copy this
 * entry for another city.
 */
const page: AreaPage = {
  kind: 'editing',
  coverage: 'remote',
  province: 'Gauteng',
  slug: 'manuscript-editing-johannesburg',
  placeName: 'Johannesburg',
  linkLabel: 'Manuscript editing and proofreading in Johannesburg',
  metaTitle: 'Manuscript Editing & Proofreading Johannesburg | WL CreationX',
  metaDescription:
    'Copy editing and proofreading for Johannesburg and Sandton professionals, authors and companies from R250 per page. Reports, proposals, manuscripts and web copy, edited with tracked changes.',
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Manuscript Editing and Proofreading in Johannesburg',
  lead:
    'WL CreationX edits and proofreads text for professionals, authors and companies in Johannesburg, Sandton and the surrounding metro: reports, proposals, tender responses, manuscripts and web copy. Editing is priced per page of roughly 400 to 500 words, done with tracked changes, and run remotely from our Pretoria studio.',
  ctaLabel: 'Get a Johannesburg editing quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Remote, by email and call' },
    { label: 'Price', value: 'R250 per page' },
  ],
  introHeading: 'Text that has to survive a hostile reader',
  intro: [
    'Much of what is written in Johannesburg is read by someone who is looking for a reason to say no: a tender evaluator, an investor, a regulator, a prospective client comparing five proposals. In that situation, errors cost credibility. A misplaced decimal, an inconsistent company name or a sentence that has to be read twice can tip the balance.',
    'A copy edit catches those problems. We correct grammar and spelling, make names, terms and numbers consistent, and tighten sentences that are unclear, in your voice and to your house style. A proofread is the last check over the laid-out document. We work in Word with tracked changes, flag queries for you to decide and return a clean copy.',
    'We do not offer structural or developmental editing. Johannesburg is close to our Pretoria studio, but editing is a remote service: files by email, queries by video call, and no travel needed.',
  ],
  servicesHeading: 'Editing services for Johannesburg clients',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'A grammar, consistency and tone edit of copy you already have, priced per page of roughly 400 to 500 words. Any size of project, from a short proposal to a full manuscript.',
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
        'For a book, we lay out the edited text with a matching cover. Priced per page with a 24-page minimum.',
      href: '/book-layout-design-johannesburg',
      linkLabel: 'Book layout in Johannesburg',
    },
  ],
  districtsHeading: 'Where Johannesburg\'s text comes from',
  districtsIntro:
    'All served remotely. The kinds of text we expect from each part of the city.',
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
      body: 'Send a sample and the total length. We confirm the page count, price and turnaround before starting.',
    },
    {
      title: 'Edit with tracked changes',
      body: 'We edit in Word with tracked changes and comments. Nothing is changed silently.',
    },
    {
      title: 'Your review',
      body: 'You accept or reject changes and answer queries, by email or on a video call.',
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
      a: 'Copy editing and proofreading is R250 per page, where a page is roughly 400 to 500 words. Larger projects are confirmed in writing before we start.',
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
      q: 'How fast can you turn a tender document around?',
      a: 'We confirm the turnaround when we confirm the price. Tell us your deadline at the start.',
    },
  ],
  closingHeading: 'Tell us about your text',
  closing:
    'Send a sample, the total length and your deadline. We will confirm the price and turnaround.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained', label: 'Copy editing vs proofreading explained' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-a-manuscript-for-layout', label: 'How to prepare a manuscript for layout' },
  ],
};

export default page;
