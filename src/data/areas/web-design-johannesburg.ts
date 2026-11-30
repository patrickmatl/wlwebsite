import type { AreaPage } from '@/data/area-pages';

/**
 * Johannesburg web design: served remotely from the Pretoria studio. The owner
 * confirmed on 2026-11-30 that the studio is in person only in Pretoria and
 * remote everywhere else. No office, staff or phone number in Johannesburg. Read the rules at the top
 * of area-pages.ts. Written for Johannesburg on its own; do not copy for
 * another city.
 */
const page: AreaPage = {
  slug: 'web-design-johannesburg',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Gauteng',
  placeName: 'Johannesburg',
  linkLabel: 'Web design in Johannesburg & Sandton',
  metaTitle: 'Web Design Johannesburg & Sandton | WL CreationX',
  metaDescription:
    'Business websites, online shops and catalogue sites for Johannesburg, Sandton and Randburg companies. Published page-count prices, built by our Pretoria studio since 2013.',
  eyebrow: 'Johannesburg & Sandton · built in Pretoria',
  h1: 'Web Design for Johannesburg & Sandton Businesses',
  lead:
    'WL CreationX builds business websites and online shops for companies in Johannesburg, Sandton, Rosebank and Randburg. We work with you remotely, by video call, WhatsApp and email, and our studio in Waterkloof Glen, Pretoria, is about 45 to 60 minutes up the N1 if you would like to meet in person.',
  ctaLabel: 'Get a Johannesburg website quote',
  quickFacts: [
    { label: 'From our studio', value: 'About 45–60 min via the N1' },
    { label: 'Meetings', value: 'Video call, or at our Pretoria studio' },
    { label: 'Typical build', value: 'One to four weeks once content is ready' },
  ],
  introHeading: 'A Johannesburg website that is priced before it is built',
  intro: [
    'Johannesburg, or Joburg as most people say, is the most crowded market in the country for web design, and most agencies there quote by the hour. We quote by the page. A three-page site, a six-page site and a nine-page site each have a published price, and a catalogue or online shop has its own. You see the number and the scope before anything starts, and the project does not drift.',
    'A lot of our Johannesburg work is for companies that sell to other companies: consultancies, engineering and industrial suppliers, financial advisers, and firms that live on tenders and referrals. Their buyers read a website to decide whether a supplier is serious. That means clear service pages, named people, proof of what you have done, and a contact route that does not take hunting for.',
    'We are a Pretoria studio, not a Johannesburg one. The upside is that a lot of the work happens on a call with a staging link open on your screen, which most busy teams prefer, and if you would like to meet in person, you are welcome at our Pretoria studio.',
  ],
  servicesHeading: 'Websites Johannesburg businesses ask us to build',
  servicesIntro:
    'Ordered by how often we are asked. Each price is the published rate for that package.',
  services: [
    {
      title: 'A nine-page business website',
      priceId: 'website-9',
      body:
        'Johannesburg firms usually need more than a brochure: separate pages for each service, a team page, a case-study or portfolio page, and contact. Nine pages gives each service its own page, which also gives search engines more specific pages to rank.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'The right size for a smaller consultancy or practice that offers a handful of services. Built to be found, to explain what you do, and to produce enquiries.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Six-page website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For retailers and brands selling to customers across Gauteng and the rest of the country. The Basic package covers the store, the product catalogue and the payment gateway. Larger shops can move up to the Advanced or Premium packages.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'Engineering, industrial and trade suppliers need buyers to find the right product fast. A catalogue site with search and filtering gives them that, and the buyer phones or emails to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'Custom web applications',
      priceId: 'custom-web-app',
      body:
        'For companies that need a client portal, an internal tool or a system that does something a standard website cannot. Scoped carefully before a price is confirmed.',
      href: '/pricing/custom-development-pretoria',
      linkLabel: 'Custom development pricing',
    },
    {
      title: 'Technical SEO audit',
      priceId: 'seo-technical-audit',
      body:
        'If you already have a site that is not being found, an audit shows what is holding it back, such as slow pages, missing metadata or structure problems, before you decide on a rebuild.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
  ],
  districtsHeading: 'Johannesburg business areas we build for',
  districtsIntro:
    'We work with companies across the north and centre of the city, remotely. If you would like to meet in person, our Pretoria studio is about 45 to 60 minutes away.',
  districts: [
    {
      name: 'Sandton & Rosebank',
      note: 'Financial services, consultancies and regional head offices. Credible, well-structured sites with a clear route to the right person.',
    },
    {
      name: 'Randburg & Fourways',
      note: 'Growing service businesses, retailers and professional practices. Practical business sites and small online shops.',
    },
    {
      name: 'Bryanston & Rivonia',
      note: 'Advisers, property firms and owner-managed companies. Clean sites that are easy for the owner to update.',
    },
    {
      name: 'Midrand & Waterfall',
      note: 'Logistics, technology and distribution companies between Johannesburg and Pretoria. Capability and catalogue sites for corporate buyers.',
    },
    {
      name: 'Johannesburg CBD & Braamfontein',
      note: 'Legal, media and education organisations. Sites that explain several services or programmes to different audiences.',
    },
  ],
  industriesHeading: 'Practical website notes for Johannesburg sectors',
  industries: [
    {
      name: 'Consultancies and professional services',
      body:
        'Buyers compare several firms before they call anyone. Give each service its own page, name the people, and show the kind of problems you solve. Keep the contact route obvious on every page.',
    },
    {
      name: 'Financial services',
      body:
        'Clients look for credibility and clarity. Make regulatory and registration details easy to find, keep the language plain, and separate pages for separate products so each can be found in search.',
    },
    {
      name: 'Industrial and engineering suppliers',
      body:
        'A procurement officer wants specifications, accreditations and a person to phone. Put those first, and use a catalogue structure so each product or service has its own page.',
    },
    {
      name: 'Retail and e-commerce brands',
      body:
        'Speed and trust decide whether a visitor buys. Clear delivery information, a simple checkout and consistent product photography matter more than an elaborate home page.',
    },
  ],
  localWork: [],
  processHeading: 'How a Johannesburg website project runs',
  process: [
    {
      title: 'A kick-off meeting and a written scope',
      body: 'We meet on video, or at our Pretoria studio if you prefer, to go through the business, the audience and the content. A written scope follows with the pages, features and a fixed price.',
    },
    {
      title: 'Design shared on a staging link',
      body: 'You review the design on a private link on your own devices. Changes are collected in one marked-up PDF or on a call, and revision rounds are included.',
    },
    {
      title: 'Content, build and testing',
      body: 'We agree who supplies which text and photos and by when. The site is tested on mobile and desktop before launch.',
    },
    {
      title: 'Launch, training and handover',
      body: 'We take the site live, train you to edit it and hand over the administrator logins. Domain and hosting stay in your name.',
    },
  ],
  faqs: [
    {
      q: 'You are in Pretoria. Can you really build a site for a Johannesburg business?',
      a: 'Yes. We work with Johannesburg and Sandton clients remotely, with a staging link open on your screen and a call to talk it through, which most busy teams prefer. If you would like to meet in person, our studio in Pretoria is about 45 to 60 minutes up the N1.',
    },
    {
      q: 'Is there a WL CreationX office in Johannesburg?',
      a: 'No. We have one studio, at 194 Bancor Ave, Waterkloof Glen, Pretoria. Every website is designed and built there by our own team.',
    },
    {
      q: 'How much does a website cost?',
      a: 'The package prices on this page are the published rates, and they are the same for every client. Hosting and domain registration are paid separately to the provider. Our website cost guide explains what changes the price.',
    },
    {
      q: 'How long will it take?',
      a: 'Most projects take one to four weeks once your content is ready. Catalogue and e-commerce sites take longer. A rush service is available at 50% on top of the package price for delivery in five to seven business days.',
    },
    {
      q: 'Can you rebuild or improve a website we already have?',
      a: 'Yes. Start with a technical SEO audit if the aim is to be found in search, or brief a rebuild if the site no longer fits the business. We will tell you honestly which makes sense.',
    },
    {
      q: 'Will we own the site and the domain?',
      a: 'Yes. Your domain should be in your name or your company name, and at handover you receive the administrator logins. The design belongs to your business once the project is paid for.',
    },
  ],
  closingHeading: 'Let us scope your website',
  closing:
    'Tell us what the site has to do and when you need it live. We will arrange a call or a meeting, then send a written scope and a fixed quote.',
};

export default page;
