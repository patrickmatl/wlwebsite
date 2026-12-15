import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** The page minimum and the short e-book page limit, both looked up in pricing.ts. */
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
    'Typesetting and cover design for Cape Town and Western Cape books: memoir, travel, food and wine, poetry, academic and illustrated titles, for independent authors, small presses and organisations. We work from Pretoria, so the project runs over video calls and emailed PDF proofs, and the final files go to whichever printer you choose.',
  ctaLabel: 'Get a Cape Town book quote',
  quickFacts: [
    { label: 'Where the work is done', value: 'Our Pretoria studio' },
    { label: 'Proofs', value: 'Numbered PDFs by email' },
    { label: 'Rate', value: `${rand('book-layout')}, cover included` },
  ],
  introHeading: 'Books from a city of writers, readers and illustrators',
  intro: [
    'Cape Town has a strong culture of writing and making books: independent authors, small presses, tourism and travel writers, food and wine publishers, poets, and a large academic community around the universities. Many of these books are visual. They carry photographs, maps, recipes, illustrations or tables, and they have to look right as well as read well.',
    'That affects layout. A recipe book needs a repeating structure that is easy to follow with floury hands. A photographic book needs the right image resolution and a gutter that does not swallow the picture. A poetry collection needs white space, and a line that is never broken in the wrong place. We set each kind with its own rules, and the cover is designed to match.',
    'From Pretoria the process works on paper rather than across a table: proofs arrive as numbered PDFs, you send back one combined list of changes, and the print-ready file is built for a Western Cape printer or any other.',
  ],
  servicesHeading: 'Publishing services for Cape Town authors',
  servicesIntro:
    'Four price-list items that suit visual books and the businesses around them.',
  services: [
    {
      title: 'Book and e-book layout',
      priceId: 'book-layout',
      body:
        `For a photographic or recipe-led book, the interior is typeset and the cover designed with it, then delivered as a print-ready file and a version for screens. Charged per page; the smallest job is ${MIN_PAGES} pages.`,
      href: '/book-layout-design-pretoria',
      linkLabel: 'How we set books',
    },
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'A language pass on the text before it is set, so corrections are not made on finished pages. Charged per page of about 400 to 500 words.',
      href: '/manuscript-editing-cape-town',
      linkLabel: 'Editing for Cape Town writers',
    },
    {
      title: 'Magazine and periodical layout',
      priceId: 'magazine-layout',
      body:
        'For a tourism magazine, a wine club journal or a society newsletter: a grid and type system set up once, with images placed and tidied on every page.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Print design prices',
    },
    {
      title: 'Short e-books and lead magnets',
      priceId: 'lead-magnet',
      body:
        `A guesthouse, an estate or a farm stall can offer a branded download of up to ${E_BOOK_PAGES} pages, with a cover concept, sized for email.`,
      href: '/pricing/content-marketing-pretoria',
      linkLabel: 'E-book and lead magnet prices',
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
        'Supply the original photo files, not copies saved from social media or email, and agree the colour approach with your printer. Maps must stay legible at final size, so send them as vectors where you can.',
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
      title: 'A first video call',
      body: 'We talk through the kind of book, who will read it, the trim size and binding, and how many images it carries. You then email a chapter and a selection of pictures.',
    },
    {
      title: 'Test spreads',
      body: 'A few spreads and a cover idea come back as a PDF, so you can judge the type and the image handling before the whole book is set.',
    },
    {
      title: 'Proofs by email',
      body: 'The full layout follows as numbered PDF proofs. Mark them up, gather every change into one list per round and send it back.',
    },
    {
      title: 'Handover to your printer',
      body: 'The final PDF is built to the specification your printer gives us, with a lighter PDF for screens.',
    },
  ],
  faqs: [
    {
      q: 'Is anyone from WL CreationX based in Cape Town?',
      a: 'No. We work only from our Pretoria studio, and no one on the team is based in the Western Cape. You talk to the designer directly by video call, phone and email. A meeting in Cape Town can be arranged if it is really needed, with the travel cost quoted and agreed with you first.',
    },
    {
      q: 'Can my book go to a Cape Town printer?',
      a: 'Yes. Ask the printer for their file specification and we build the print-ready PDF to it, wherever they are based.',
    },
    {
      q: 'Is the cover part of the price?',
      a: `Yes. ${rand('book-layout')} pays for the interior and the cover design together, with a ${MIN_PAGES}-page minimum. Printing is not part of it; a printer quotes for that.`,
    },
    {
      q: 'How do you handle photographs in a food or travel book?',
      a: 'Images are placed at the size they will print and checked for resolution, and spreads are planned so nothing important falls into the gutter. Send the original files and we will tell you which ones will not print well.',
    },
    {
      q: 'Can you edit the text before layout?',
      a: 'Yes, as copy editing and proofreading, charged per page. We do not offer structural or developmental editing. See our Cape Town editing page for the details.',
    },
  ],
  faqHeading: 'Questions about book layout for Cape Town authors',
  closingHeading: 'Start with a sample chapter',
  closing:
    'Email a chapter, a few of the pictures, and the page count and trim size you are thinking of. We will arrange a video call and send a fixed quote.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/how-to-prepare-files-for-print-south-africa', label: 'Preparing files for print' },
    { href: '/creative-industry-blog-pretoria/self-publishing-in-south-africa-guide', label: 'A guide to publishing your own book' },
  ],
};

export default page;
