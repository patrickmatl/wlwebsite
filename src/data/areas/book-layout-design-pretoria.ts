import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** "24", read from the catalogue note "Minimum 24 pages" so the copy cannot drift. */
const MIN_PAGES = includedFigure('book-layout', /Minimum (\d+) pages/i);
/** The other page minimums and limits this page quotes, read from the catalogue the same way. */
const MAGAZINE_MIN = includedFigure('magazine-layout', /Minimum (\d+) pages/i);
const CATALOGUE_MIN = includedFigure('catalogue-page', /Minimum (\d+) pages/i);
const E_BOOK_PAGES = includedFigure('lead-magnet', /up to (\d+) pages/i);

/**
 * Book layout and typesetting, Pretoria. In person at the Pretoria studio
 * (194 Bancor Avenue, Waterkloof Glen), remote elsewhere. Priced per page from
 * the catalogue (book-layout, cover included), with every price and page limit
 * read through the catalogue helpers. File wording stays off this page: D2 and
 * OWNER-DECISIONS row 10 leave the working-file line to the price pages. Do not
 * copy this entry for another city: each location page has its own copy.
 */
const page: AreaPage = {
  kind: 'book-layout',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'book-layout-design-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'Book layout and typesetting in Pretoria',
  metaTitle: 'Book Layout & Typesetting Pretoria | WL CreationX',
  metaDescription:
    `Book and e-book layout in Pretoria at ${rand('book-layout')} (${MIN_PAGES}-page minimum), cover design included. Full interior typesetting with print-ready and screen PDFs.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Book Layout and Typesetting in Pretoria',
  lead:
    'WL CreationX lays out books and e-books from the studio at 194 Bancor Avenue in Waterkloof Glen, Pretoria: full interior typesetting, a cover designed to match, and a print-ready PDF plus a screen PDF. You can arrange to bring your manuscript to the studio and talk it through, and authors elsewhere in South Africa can work with us by video call.',
  ctaLabel: 'Get a book layout quote',
  quickFacts: [
    { label: 'Price', value: rand('book-layout') },
    { label: 'Minimum', value: `${MIN_PAGES} pages, cover included` },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'A well-set page is one a reader forgets is designed',
  intro: [
    'Good book layout is mostly invisible. The reader should never think about the margins, the line length or the spacing between paragraphs. They should simply read. When a self-published book looks homemade, it is usually because of the same small things: text that runs too close to the gutter, headings that jump around, pages that start with a single stranded line, and a cover that was made separately from the interior.',
    'We set books properly: a type size and leading that suit the length of the lines, consistent chapter openers, running heads and folios, and careful handling of widows, orphans and awkward word breaks. The cover is designed with the interior, so the two belong together, and the files are set up for the printer from the start.',
    'The price is per page, so you know what a longer book costs before you commit. The studio is in Pretoria, so authors in Pretoria and Centurion can arrange to come in, go through sample pages and proofs with us and make decisions across the table. For everyone else we work by video call, email and PDF.',
  ],
  servicesHeading: 'What we lay out',
  servicesIntro:
    'Book and publication work from the price list.',
  services: [
    {
      title: 'Book and e-book layout',
      priceId: 'book-layout',
      body:
        `Full interior layout and typesetting, a cover design, and a print-ready PDF plus a screen-optimised PDF. Priced per page with a minimum of ${MIN_PAGES} pages.`,
      href: '',
      linkLabel: '',
    },
    {
      title: 'Magazines and journals',
      priceId: 'magazine-layout',
      body:
        `A grid, a style and typography system, image placement and basic clean-up, for newsletters, club magazines and periodicals. Priced per page with a minimum of ${MAGAZINE_MIN} pages.`,
      href: '',
      linkLabel: '',
    },
    {
      title: 'Product catalogues',
      priceId: 'catalogue-page',
      body:
        `For companies publishing a product catalogue: a product grid layout, product images placed and cleaned up, a cover, and print-ready artwork plus a screen PDF. Priced per page with a minimum of ${CATALOGUE_MIN} pages.`,
      href: '',
      linkLabel: '',
    },
    {
      title: 'Lead magnets and short e-books',
      priceId: 'lead-magnet',
      body:
        `A branded e-book of up to ${E_BOOK_PAGES} pages for your website or email list, with cover concept, styled callouts and a screen PDF sized for download.`,
      href: '/pricing/content-marketing-pretoria',
      linkLabel: 'Content marketing prices',
    },
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'Before layout, have the text edited. We edit grammar, consistency and tone in copy you already have, priced per page of roughly 400 to 500 words.',
      href: '/manuscript-editing-and-proofreading-pretoria',
      linkLabel: 'Manuscript editing and proofreading',
    },
  ],
  districtsHeading: 'Authors and publishers in Pretoria',
  districtsIntro:
    'A thesis needs tables set clearly and a memoir needs photographs handled with care, so each kind of book gets its own layout.',
  districts: [
    {
      name: 'Hatfield and the university area',
      note: 'Academics and postgraduate researchers with theses, textbooks and journal issues that need consistent headings, tables and references set clearly.',
    },
    {
      name: 'Brooklyn, Waterkloof and Lynnwood',
      note: 'First-time authors with memoirs, family histories and novels who want a book that looks like it came from a publisher.',
    },
    {
      name: 'Menlyn and Pretoria East',
      note: 'Business owners and consultants turning expertise into a book that supports their practice, and company anniversary books.',
    },
    {
      name: 'Centurion',
      note: 'Corporate and technical authors: manuals, handbooks and training workbooks with figures, tables and numbered sections.',
    },
    {
      name: 'Arcadia, Muckleneuk and the government precinct',
      note: 'Public bodies, associations and institutions producing reports, guides and commemorative volumes.',
    },
  ],
  industriesHeading: 'Advice for different kinds of book',
  industries: [
    {
      name: 'Novels and narrative non-fiction',
      body:
        'Keep it quiet. A serif face at a comfortable size, generous margins, no clever effects. Make chapter openers consistent and let the text run. Decide early whether you are printing, publishing as an e-book, or both, because the layout differs.',
    },
    {
      name: 'Memoirs and family histories',
      body:
        'Photographs need care. Send images at the highest resolution you have, with captions in a single document, and decide whether pictures sit in a section or are scattered through the text. We will advise on what prints well.',
    },
    {
      name: 'Textbooks, manuals and workbooks',
      body:
        'Structure carries the book. Agree the heading levels, the style for tables, figures and boxed notes, and the numbering before layout starts, so that thirty chapters look like the same book.',
    },
    {
      name: 'Company and anniversary books',
      body:
        'These are brand documents as much as books. Use your brand fonts and colours, plan for photography, and decide who approves each chapter. The cover should look like it belongs to your brand and still work as a book.',
    },
  ],
  localWork: [],
  processHeading: 'How a book layout project runs',
  process: [
    {
      title: 'Brief and sample pages',
      body: 'We agree the trim size, page count, binding and audience, then set a few sample pages and a cover direction. You approve the look before the full book is laid out.',
    },
    {
      title: 'Full interior layout',
      body: 'Your edited text is flowed in, styles applied, and images, tables and figures placed. Chapter openers, running heads and page numbers are set.',
    },
    {
      title: 'Proof rounds',
      body: 'You receive numbered PDF proofs, and authors in Pretoria can arrange to go through them with us at the studio. Changes are made from one consolidated list per round, and the quoted price covers the rounds agreed in your quote.',
    },
    {
      title: 'Final files',
      body: 'We deliver a print-ready PDF set up to your printer\'s specification and a screen-optimised PDF for e-readers and email.',
    },
  ],
  faqs: [
    {
      q: 'How much does book layout cost?',
      a: `Book and e-book layout is ${rand('book-layout')} with a minimum of ${MIN_PAGES} pages, and the cover design is included. A longer book costs more because the work grows with the page count. Printing is separate and quoted from a trade printer, since the price depends on quantity, paper and binding.`,
    },
    {
      q: 'Is the cover included?',
      a: 'Yes. The cover is designed together with the interior, so the two match.',
    },
    {
      q: 'Do you edit the text as well?',
      a: 'We offer copy editing and proofreading, priced per page of roughly 400 to 500 words, as a separate service. Have the text edited before layout, because changes after layout cost time. See our manuscript editing and proofreading page.',
    },
    {
      q: 'Can I come to the studio?',
      a: 'Yes, by arrangement. Authors in Pretoria and Centurion can meet us at 194 Bancor Avenue in Waterkloof Glen to go through sample pages and proofs. For anyone elsewhere in South Africa we work by video call and PDF.',
    },
    {
      q: 'Do you handle ISBNs and distribution?',
      a: 'No. We lay out and design the book. ISBNs, legal deposit and distribution are the publisher\'s responsibility. Our self-publishing guide explains the steps and who to contact.',
    },
    {
      q: 'What files will I receive?',
      a: 'A print-ready PDF and a screen-optimised PDF.',
    },
  ],
  faqHeading: 'Questions about book layout',
  closingHeading: 'Tell us about your book',
  closing:
    'Send the page count, the trim size you have in mind and a sample of the text. We will confirm a fixed quote, and you can arrange to bring the manuscript to the studio.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/book-layout-cost-south-africa', label: 'Book layout cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-a-manuscript-for-layout', label: 'How to prepare a manuscript for layout' },
    { href: '/creative-industry-blog-pretoria/self-publishing-in-south-africa-guide', label: 'Self-publishing in South Africa' },
  ],
};

export default page;
