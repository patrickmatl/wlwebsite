import type { AreaPage } from '@/data/area-pages';

/**
 * East Rand web design: served remotely from the Pretoria studio. The owner
 * confirmed on 2026-11-30 that the studio is in person only in Pretoria and
 * remote everywhere else. No office, staff or phone number on the East Rand. Read the
 * rules at the top of area-pages.ts. Written for the East Rand on its own; do
 * not copy for another area. Drive times are approximate and match
 * graphic-design-east-rand.ts.
 */
const page: AreaPage = {
  slug: 'web-design-east-rand',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Gauteng',
  placeName: 'East Rand (Ekurhuleni)',
  linkLabel: 'Web design for East Rand businesses',
  metaTitle: 'Web Design East Rand: Kempton Park, Boksburg | WL CreationX',
  metaDescription:
    'Web design and catalogue sites for Kempton Park, Boksburg, Benoni and Germiston manufacturers and distributors, from a Pretoria studio founded in 2013.',
  eyebrow: 'Ekurhuleni · a remote project from Pretoria',
  h1: 'Web Design for East Rand Businesses',
  lead:
    'Manufacturers in Isando, freight agents around OR Tambo, engineering works in Boksburg and family firms in Benoni and Germiston can get a website, a product catalogue or an online shop from WL CreationX without stepping off the floor. Projects are handled by video call, WhatsApp and email, and the Waterkloof Glen studio is about 35 to 50 minutes up the R21 when you would rather meet.',
  ctaLabel: 'Get an East Rand website quote',
  quickFacts: [
    { label: 'Distance', value: 'About 35–50 min via the R21' },
    { label: 'Kick-off', value: 'Video call or a studio meeting' },
    { label: 'Pricing', value: 'Set by pages and features' },
  ],
  introHeading: 'Websites for the part of Gauteng that makes and moves things',
  intro: [
    'The East Rand is where a large share of Gauteng manufactures, stores and ships goods. Factories in Isando, distributors in Boksburg, freight agents near OR Tambo, engineering works in Germiston and family-owned businesses in Benoni sell mostly to other businesses. Their buyers vet suppliers online, so the site has to answer practical questions quickly: what do you make or move, what can you handle, and who do I call?',
    'That is a different job from a restaurant or boutique site. Product and service pages have to be grouped so a buyer can land on one specific item. Contact numbers, delivery areas and trading hours belong on every page. And for a distributor whose customers order by phone or email, a filterable catalogue usually beats a full online shop.',
    'Price and scope are agreed before work starts, based on pages and features. Photographs or a short phone video walking through the plant or warehouse help a great deal, because they show us how to structure the product and capability pages. After that, reviews are a private link and a short call.',
  ],
  servicesHeading: 'Website packages for East Rand businesses',
  servicesIntro:
    'Published package rates, ordered for companies that sell to other companies.',
  services: [
    {
      title: 'A catalogue site for Germiston and Boksburg distributors',
      priceId: 'website-catalog',
      body:
        'Put the whole range online with filters by product type, so a buyer can locate the right item before calling. Orders still come in by phone or email, the way your sales desk already handles them.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Product catalogue features',
    },
    {
      title: 'Six pages for a works or a freight agent',
      priceId: 'website-6',
      body:
        'A home page and an about page, a few pages on product lines or services, and contact. Enough for an Isando manufacturer or an airport freight agent to be checked out and taken seriously.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Mid-size site pricing',
    },
    {
      title: 'Nine pages for a multi-division company',
      priceId: 'website-9',
      body:
        'Space for separate divisions, a page on quality and certifications, and the team. Splitting each process or service out also gives a buyer who searches for that one thing a page that answers it.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Larger-site pricing',
    },
    {
      title: 'An online shop for direct sales',
      priceId: 'ecommerce',
      body:
        'When trade or retail customers should be able to pay without phoning, the Basic package supplies an online store with a product catalogue and card payments.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce prices',
    },
    {
      title: 'Being found by town',
      priceId: 'seo-local-setup',
      body:
        'Buyers type Boksburg or Kempton Park into a supplier search. This set-up is for firms where those searches bring in work.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'Search set-up by town',
    },
    {
      title: 'Monthly website maintenance',
      priceId: 'maintenance-essential',
      body:
        'Updates to the software and plugins, security checks and backups each month, so the website is not one more job for the workshop manager.',
      href: '/pricing/website-maintenance-pretoria',
      linkLabel: 'Maintenance options',
    },
  ],
  districtsHeading: 'East Rand nodes and what each needs',
  districtsIntro:
    'Every East Rand project is remote, with the studio close enough for a meeting. What changes from node to node is the buyer.',
  districts: [
    {
      name: 'Kempton Park & Isando',
      note: 'The closest node, about 35 minutes from our studio. Manufacturing and distribution in Isando, offices and retail in Kempton Park. Sites built around capability and the product range.',
    },
    {
      name: 'OR Tambo airport precinct',
      note: 'Freight and logistics agents, airport-related services and hospitality. Service pages, quote forms and the phone number on the first screen.',
    },
    {
      name: 'Boksburg',
      note: 'Engineering works, family-owned manufacturers and a busy trade and services sector. Practical product and service sites.',
    },
    {
      name: 'Benoni',
      note: 'Family firms, retailers and light industry. Short, plain sites where the owner changes the prices and photos.',
    },
    {
      name: 'Germiston & Edenvale',
      note: 'Heavy and light industry, wholesalers and professional practices. Catalogues for trade buyers and service sites for corporate ones.',
    },
  ],
  industriesHeading: 'Website notes for East Rand industries',
  industries: [
    {
      name: 'Manufacturing and engineering',
      body:
        'The buyer is checking capacity, materials, tolerances and who to speak to. Show those early, use real photographs of the shop floor, and add a page per product line or process.',
    },
    {
      name: 'Freight, logistics and airport services',
      body:
        'A shipper near the airport needs to know what you carry, to where, and how to request a rate. A short quote form, service areas on the opening screen and easy-to-find accreditation details do most of the work.',
    },
    {
      name: 'Wholesalers and distributors',
      body:
        'Trade customers want to find the item, check the spec and order. Searchable ranges, clear product names and data sheets to download matter more than a showy home page.',
    },
    {
      name: 'Family-owned and retail businesses',
      body:
        'Customers want your address, your hours and what is on the shelves. Make those obvious, keep the site small, and set it up so the owner can update prices and photos without calling a developer.',
    },
  ],
  localWork: [],
  processHeading: 'How an East Rand website project runs',
  process: [
    {
      title: 'Kick-off by video, or at the studio',
      body: 'We ask what you make or move and who buys it; photos or a walk-round video help here. The written scope follows, with the pages, the features and a fixed price.',
    },
    {
      title: 'Products and pages agreed early',
      body: 'For a distributor the product list is the heart of the job, so we settle early how the range is grouped and who sends the specs, images and data sheets. Pages then appear on a private link, and the price includes two rounds of changes.',
    },
    {
      title: 'Testing and handover',
      body: 'After checks on phones and desktops the site launches. On the three-, six- and nine-page packages the owner can then change prices, photos and products in a browser.',
    },
  ],
  faqs: [
    {
      q: 'Where is the studio, and can we meet there?',
      a: 'We have a single studio, in Waterkloof Glen, Pretoria (194 Bancor Ave), about 35 to 50 minutes from most of the East Rand via the R21. There is no East Rand office. Projects run remotely, and you are welcome at the studio if you book ahead.',
    },
    {
      q: 'Does a distributor need an online shop, or is a catalogue enough?',
      a: 'When orders arrive by phone or email, a catalogue site does the job. Taking payment on the site calls for a shop. Where the simpler one fits, we will say so.',
    },
    {
      q: 'Can the site show our certifications and accreditations?',
      a: 'Yes, on their own page or beside each product line. We only publish credentials you can document, so we ask for copies of the certificates.',
    },
    {
      q: 'Will buyers searching for Kempton Park or Boksburg suppliers find us?',
      a: 'Naming your town and your products plainly on the page helps, and each website package from three pages up includes SEO setup. For firms that live on those searches, local search set-up goes a step further. No one can guarantee where you will rank.',
    },
    {
      q: 'Who ends up with the domain and the admin logins?',
      a: 'Registration should be in your name or your company’s. The administrator logins are handed to you on launch day.',
    },
  ],
  closingHeading: 'Let us scope your website',
  closing:
    'Send a line or two on what you make or move and when the site should be live. We will arrange a call, or a sit-down at the studio, and then send the scope and a fixed figure.',
};

export default page;
