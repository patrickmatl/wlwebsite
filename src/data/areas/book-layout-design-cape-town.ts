import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** "24" and "12", read from the catalogue (book-layout note, lead-magnet name) so the copy cannot drift. */
const MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);
const E_BOOK_PAGES = includedFigure('lead-magnet', /up to (\d+) pages/i);

/**
 * Book layout, Cape Town. Served REMOTELY from the Pretoria studio: no office,
 * staff or routine visits in the Western Cape. On-site visits only by
 * arrangement, travel costed and agreed first. Do not copy this entry for
 * another city.
 */
const page: AreaPage = {
  kind: 'book-layout',
  coverage: 'remote',
  province: 'Western Cape',
  slug: 'book-layout-design-cape-town',
  placeName: 'Cape Town',
  linkLabel: 'Book layout and typesetting in Cape Town',
  metaTitle: 'Book Layout & Typesetting Cape Town | WL CreationX',
  metaDescription:
    `Book and e-book layout in Cape Town at ${rand('book-layout')}, cover included: memoir, travel, food and wine, and illustrated books. Done remotely from Pretoria.`,
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Book Layout and Typesetting for Cape Town Authors',
  lead:
    'WL CreationX typesets books and e-books for authors, small presses and organisations in Cape Town and the Western Cape: memoir, travel, food and wine, poetry, academic and illustrated books. The studio is in Pretoria, so Cape Town projects run remotely by video call, email and PDF, and your printer anywhere in the country receives the files.',
  ctaLabel: 'Get a Cape Town book quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Remote, by call and PDF' },
    { label: 'Price', value: `${rand('book-layout')}, cover included` },
  ],
  introHeading: 'Books from a city of writers, readers and illustrators',
  intro: [
    'Cape Town has a strong culture of writing and making books: independent authors, small presses, tourism and travel writers, food and wine publishers, poets, and a large academic community around the universities. Many of these books are visual. They carry photographs, maps, recipes, illustrations or tables, and they have to look right as well as read well.',
    'That affects layout. A recipe book needs a repeating structure that is easy to follow with floury hands. A photographic book needs the right image resolution and a gutter that does not swallow the picture. A poetry collection needs white space, and a line that is never broken in the wrong place. We set each kind with its own rules, and the cover is designed to match.',
    'Everything is run from the Pretoria studio. Because the work is remote, proofs are numbered PDFs with a consolidated list of changes, and the finished files are print-ready for a printer in the Western Cape or anywhere else.',
  ],
  servicesHeading: 'Publishing services for Cape Town authors',
  servicesIntro:
    'From the price list, in the order most books need them.',
  services: [
    {
      title: 'Book and e-book layout',
      priceId: 'book-layout',
      body:
        `Full interior typesetting, a matching cover design, and a print-ready PDF plus a screen PDF. Priced per page with a minimum of ${MIN_PAGES} pages.`,
      href: '/book-layout-design-pretoria',
      linkLabel: 'Book layout and typesetting',
    },
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'Have the text edited for grammar, consistency and tone before layout, priced per page of roughly 400 to 500 words.',
      href: '/manuscript-editing-and-proofreading-pretoria',
      linkLabel: 'Manuscript editing and proofreading',
    },
    {
      title: 'Magazine and periodical layout',
      priceId: 'magazine-layout',
      body:
        'For tourism magazines, club journals and organisation newsletters: a grid and style system, image placement and basic clean-up.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Print design prices',
    },
    {
      title: 'Short e-books and lead magnets',
      priceId: 'lead-magnet',
      body:
        `A branded e-book of up to ${E_BOOK_PAGES} pages for a business, guesthouse or farm, with a cover concept and a screen PDF sized for download.`,
      href: '/pricing/content-marketing-pretoria',
      linkLabel: 'Content marketing prices',
    },
  ],
  districtsHeading: 'Where Cape Town\'s books come from',
  districtsIntro:
    'Many of these books are visual, so image resolution and the gutter matter as much as the text. All of it runs remotely.',
  districts: [
    {
      name: 'The City Bowl and Gardens',
      note: 'Independent authors, small presses and design-minded writers producing literary and illustrated titles.',
    },
    {
      name: 'Woodstock and Observatory',
      note: 'Creative studios and writers working across art, photography and zines that need careful image handling.',
    },
    {
      name: 'The Southern Suburbs',
      note: 'Academics, memoirists and family-history authors.',
    },
    {
      name: 'The Atlantic Seaboard and Constantia',
      note: 'Travel, lifestyle and property books where photography carries the page.',
    },
    {
      name: 'Stellenbosch, Franschhoek and the Winelands',
      note: 'Wine, food and farm-history books, estate anniversary books and academic work from the university.',
    },
  ],
  industriesHeading: 'Advice for Cape Town\'s book types',
  industries: [
    {
      name: 'Food and wine books',
      body:
        'Decide the recipe structure first: ingredients, method, notes. Photograph at print resolution and plan for the gutter, so no dish is lost in the fold. Keep measurements consistent and allow room for conversions.',
    },
    {
      name: 'Travel and photographic books',
      body:
        'Send images at the highest resolution available and agree the colour approach with your printer. Maps need to be legible at final size, so provide them as vectors where possible.',
    },
    {
      name: 'Poetry and literary titles',
      body:
        'White space is part of the text. Agree how long lines turn over, avoid stranded words at the top of pages, and give each poem room to breathe.',
    },
    {
      name: 'Academic and institutional books',
      body:
        'Agree the style for headings, tables, figures and references first. Send final figures at the right size, so layout does not have to re-flow later.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town book project runs',
  process: [
    {
      title: 'Briefing by video call',
      body: 'We agree trim size, page count, binding and audience, and you send a sample of the text and any images.',
    },
    {
      title: 'Sample pages and cover direction',
      body: 'A few interior pages and a cover direction as a PDF. You approve the look before the whole book is set.',
    },
    {
      title: 'Layout and proof rounds',
      body: 'The book is laid out and sent as numbered PDF proofs. You return one consolidated list of changes per round.',
    },
    {
      title: 'Files for your printer',
      body: 'We supply a print-ready PDF built to your printer\'s specification, and a screen PDF.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Cape Town?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue, and nobody on our team is based in the Western Cape. You deal directly with the designer by video call, phone and email. If a meeting in person is needed, it can be arranged by agreement, and travel is costed and agreed with you first.',
    },
    {
      q: 'How much does book layout cost?',
      a: `${rand('book-layout')} with a minimum of ${MIN_PAGES} pages, and the cover design is included. Printing is separate and quoted from a trade printer.`,
    },
    {
      q: 'Can I use a Cape Town printer?',
      a: 'Yes. We build the print-ready PDF to your printer\'s specification, wherever they are.',
    },
    {
      q: 'Do you handle ISBNs and distribution?',
      a: 'No. Those are the publisher\'s responsibility. Our self-publishing guide explains the steps.',
    },
    {
      q: 'Can you edit my text first?',
      a: 'We offer copy editing and proofreading, priced per page of roughly 400 to 500 words. We do not offer structural or developmental editing.',
    },
  ],
  faqHeading: 'Questions about book layout for Cape Town authors',
  closingHeading: 'Tell us about your book',
  closing:
    'Send the page count, the trim size you have in mind and a sample of the text and images. We will set up a video call and send a fixed quote.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/book-layout-cost-south-africa', label: 'Book layout cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/self-publishing-in-south-africa-guide', label: 'Self-publishing in South Africa' },
  ],
};

export default page;
