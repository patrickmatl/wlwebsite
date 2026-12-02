import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** "24", read from the catalogue note "Minimum 24 pages" so the copy cannot drift. */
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
    'WL CreationX typesets books and e-books for authors and organisations in Johannesburg, Sandton and the surrounding metro: business and leadership books, company anniversary books, academic titles and personal histories. The studio is in Pretoria, so Johannesburg projects run remotely by video call, email and PDF.',
  ctaLabel: 'Get a Johannesburg book quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Remote, by call and PDF' },
    { label: 'Price', value: `${rand('book-layout')}, cover included` },
  ],
  introHeading: 'Books that do a job for the person who wrote them',
  intro: [
    'In Johannesburg, many books are written for a purpose beyond the bookshop. A consultant writes a book to explain a method and win clients. A founder writes the story of the company for its anniversary. A professional publishes a handbook for their field. These books must look credible next to the author\'s other material, which means the layout has to match the author\'s brand and the cover has to hold its own on a desk.',
    'That calls for restraint and consistency: a clean text page, clear heading levels, callouts and tables that look the same from chapter to chapter, and a cover that works as a business card. We set the interior and the cover together, so the book can be handed to a client without apology.',
    'Johannesburg is close to our studio, but we run it remotely like other cities outside Pretoria. Proofs are numbered PDFs, calls are by video, and the files go straight to your printer. If an in-person meeting is needed, it can be arranged by agreement, with travel costed and agreed first.',
  ],
  servicesHeading: 'Publishing services for Johannesburg authors',
  servicesIntro:
    'From the price list, in the order most business books need them.',
  services: [
    {
      title: 'Book and e-book layout',
      priceId: 'book-layout',
      body:
        `Full interior layout, a matching cover design, and a print-ready PDF plus a screen PDF. Priced per page with a minimum of ${MIN_PAGES} pages.`,
      href: '/book-layout-design-pretoria',
      linkLabel: 'Book layout and typesetting',
    },
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'A grammar, consistency and tone edit before layout, priced per page of roughly 400 to 500 words.',
      href: '/manuscript-editing-and-proofreading-pretoria',
      linkLabel: 'Manuscript editing and proofreading',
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
  processHeading: 'How a Johannesburg book project runs',
  process: [
    {
      title: 'Briefing by video call',
      body: 'We agree the purpose, trim size, page count and brand rules, and you send sample text.',
    },
    {
      title: 'Sample pages and cover direction',
      body: 'A few pages and a cover direction as a PDF, approved before the whole book is set.',
    },
    {
      title: 'Layout and proof rounds',
      body: 'Numbered PDF proofs, with one consolidated list of changes per round from a single named approver.',
    },
    {
      title: 'Files for the printer',
      body: 'A print-ready PDF built to the printer\'s specification, and a screen PDF.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. You deal directly with the designer by video call, phone and email. If an in-person meeting is needed outside Pretoria, it can be arranged by agreement, with travel costed and agreed with you first.',
    },
    {
      q: 'How much does book layout cost?',
      a: `The price is ${rand('book-layout')}, with a minimum of ${MIN_PAGES} pages and the cover design included. Printing is separate and quoted from a trade printer.`,
    },
    {
      q: 'Can the book match our company brand?',
      a: 'Yes. Send your brand guidelines, and we use your fonts and colours where they suit a book. See our company profile design service for related documents.',
    },
    {
      q: 'Do you edit the text?',
      a: 'Copy editing and proofreading is a separate service, priced per page of roughly 400 to 500 words. Structural and developmental editing are not part of what we offer.',
    },
    {
      q: 'Do you handle ISBNs and distribution?',
      a: 'No. Those are the publisher\'s responsibility. See our self-publishing guide for the steps.',
    },
  ],
  faqHeading: 'Questions about book layout for Johannesburg authors',
  closingHeading: 'Tell us about your book',
  closing:
    'Send the purpose of the book, the page count and a sample of the text. We will set up a video call and send a fixed quote.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/book-layout-cost-south-africa', label: 'Book layout cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-a-manuscript-for-layout', label: 'How to prepare a manuscript for layout' },
  ],
};

export default page;
