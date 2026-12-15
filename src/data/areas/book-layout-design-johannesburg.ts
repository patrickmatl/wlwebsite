import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** Minimum page count for a book, from the catalogue. */
const MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);

/**
 * Book layout, Johannesburg. Served REMOTELY from the Pretoria studio, about
 * 45 to 60 minutes up the N1. The studio is in person only in Pretoria and
 * Centurion; elsewhere remote by default, on-site by arrangement with travel
 * costed and agreed first. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'book-layout',
  coverage: 'remote',
  province: 'Gauteng',
  slug: 'book-layout-design-johannesburg',
  placeName: 'Johannesburg',
  linkLabel: 'Book layout and typesetting in Johannesburg',
  metaTitle: 'Book Layout & Typesetting Johannesburg | WL CreationX',
  metaDescription:
    `Book layout for Johannesburg consultants and companies at ${rand('book-layout')}, cover included. Business, leadership and anniversary books, proofed by PDF.`,
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Book Layout and Typesetting for Johannesburg Authors',
  lead:
    'Book typesetting and covers for Johannesburg and Sandton: leadership and business books, company histories, academic titles and personal memoirs. Our studio is in Pretoria, and Johannesburg projects are handled remotely, with briefings on video calls and proofs sent as PDFs.',
  ctaLabel: 'Get a Johannesburg book quote',
  quickFacts: [
    { label: 'Per page', value: rand('book-layout') },
    { label: 'Cover', value: 'Included in the page rate' },
    { label: 'Working method', value: 'Remote: video call and PDF proofs' },
  ],
  introHeading: 'Books that do a job for the person who wrote them',
  intro: [
    'In Johannesburg, many books are written for a purpose beyond the bookshop. A consultant writes a book to explain a method and win clients. A founder writes the story of the company for its anniversary. A professional publishes a handbook for their field. These books must look credible next to the author\'s other material, which means the layout has to match the author\'s brand and the cover has to hold its own on a desk.',
    'That calls for restraint and consistency: a clean text page, clear heading levels, callouts and tables that look the same from chapter to chapter, and a cover that works as a business card. We set the interior and the cover together, so the book can be handed to a client without apology.',
    'Although Johannesburg is near the studio, these projects run remotely, the same way as any city outside Pretoria: briefings by video call, numbered PDF proofs, and files sent directly to your printer. A meeting in person can be arranged by agreement, with the travel cost agreed first.',
  ],
  servicesHeading: 'Layout and the documents around the book',
  servicesIntro:
    'Price-list items for authors whose book sits alongside a company brand.',
  services: [
    {
      title: 'Book and e-book layout',
      priceId: 'book-layout',
      body:
        `Interior pages set in your brand type and colours where they suit a book, a cover that holds its own on a client's desk, and files for print and screen. ${MIN_PAGES} pages is the minimum, charged per page.`,
      href: '/book-layout-design-pretoria',
      linkLabel: 'Book layout service',
    },
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'A language edit of the manuscript before it is set, so the method or the company story is clean before design starts. Charged per page.',
      href: '/manuscript-editing-johannesburg',
      linkLabel: 'Editing in Johannesburg',
    },
    {
      title: 'Company profiles and catalogues',
      priceId: 'company-profile',
      body:
        'For the company behind the book: a profile priced per page, or a product catalogue laid out in the same style.',
      href: '/company-profile-design-pretoria',
      linkLabel: 'Company profile design',
    },
    {
      title: 'Presentation decks',
      priceId: 'powerpoint',
      body:
        'A PowerPoint concept pack for the talks that go with the book, in the same visual system.',
      href: '/pricing/presentation-design-services-pretoria',
      linkLabel: 'Presentation design',
    },
  ],
  districtsHeading: 'Where Johannesburg\'s business books come from',
  districtsIntro:
    'A business book has to match its author\'s brand and do a job, whether that is winning clients or marking an anniversary.',
  districts: [
    {
      name: 'Sandton and Rosebank',
      note: 'Consultants, executives and advisory firms publishing thought-leadership and company books.',
    },
    {
      name: 'Braamfontein and the university precinct',
      note: 'Academics and researchers with titles that need disciplined tables, figures and references.',
    },
    {
      name: 'Randburg, Fourways and the northern suburbs',
      note: 'Entrepreneurs and professionals writing practical guides for their industry and clients.',
    },
    {
      name: 'The East Rand and Midrand',
      note: 'Corporate manuals, training workbooks and anniversary books for established companies.',
    },
  ],
  industriesHeading: 'Advice for Johannesburg\'s book types',
  industries: [
    {
      name: 'Business and leadership books',
      body:
        'Decide what the book is for before the layout starts: winning clients, training staff, or telling the company story. That sets the tone, the cover and where the call to action goes. Use your brand colours sparingly inside the text.',
    },
    {
      name: 'Company anniversary books',
      body:
        'Gather the photographs early and caption them as you go. Agree who approves each chapter, since several executives reading the same proof leads to conflicting comments.',
    },
    {
      name: 'Training manuals and workbooks',
      body:
        'Number the sections, style the exercises consistently and leave space to write. Plan for updates, because manuals change.',
    },
    {
      name: 'Academic titles',
      body:
        'Agree the referencing style, table style and figure sizes before layout. Late changes to figures cost time.',
    },
  ],
  localWork: [],
  processHeading: 'From brief to printer, run remotely',
  process: [
    {
      title: 'Purpose and brand',
      body: 'On a video call we settle what the book is for, the trim size, the page count and the brand rules it must follow. You send sample text and the brand guide.',
    },
    {
      title: 'Approve a direction',
      body: 'A few designed pages and a cover idea arrive as a PDF. The whole book is set only once you are happy with them.',
    },
    {
      title: 'One approver per proof',
      body: 'Proofs are numbered PDFs. Name one person to collect everyone\'s comments, so each round comes back as a single list. The print-ready and screen PDFs follow sign-off.',
    },
  ],
  faqs: [
    {
      q: 'Can we meet in Johannesburg?',
      a: 'Projects are run from our Pretoria studio by video call, phone and email, and there is no Johannesburg office. A meeting in Johannesburg can be arranged by agreement, with travel costed and agreed with you first.',
    },
    {
      q: 'Can the book match our company brand?',
      a: 'Yes. Send your brand guidelines, and we use your fonts and colours where they suit a book. See our company profile design service for related documents.',
    },
    {
      q: 'Who should approve the proofs?',
      a: 'One named person. When several executives comment on the same proof separately, the changes conflict. Collect the comments internally and send us one list per round.',
    },
    {
      q: 'Can the book be ready for a launch or an anniversary?',
      a: 'Tell us the date when you first brief us. The schedule is set when the 50% deposit books the job, and it depends on proofs coming back when agreed.',
    },
    {
      q: 'Is editing part of the layout price?',
      a: 'No. Copy editing and proofreading is a separate service, priced per page. We do not offer structural or developmental editing.',
    },
  ],
  faqHeading: 'Questions about a Johannesburg book project',
  closingHeading: 'Tell us what the book is for',
  closing:
    'Send a line on its purpose, the likely page count and a sample chapter. We will book a video call and send a fixed quote.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/book-layout-cost-south-africa', label: 'What book layout costs' },
    { href: '/creative-industry-blog-pretoria/how-to-create-brand-guidelines', label: 'How to create brand guidelines' },
  ],
};

export default page;
