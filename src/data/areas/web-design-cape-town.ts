import type { AreaPage } from '@/data/area-pages';
import { rand } from '@/data/faqs/catalogue';

/**
 * Cape Town web design: served remotely from the Pretoria studio, with
 * in-person meetings at the studio for clients who are in Gauteng. No office,
 * staff or phone number in Cape Town. Read the rules at the top of
 * area-pages.ts. Written for Cape Town on its own; do not copy for another city.
 */
const page: AreaPage = {
  slug: 'web-design-cape-town',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Western Cape',
  placeName: 'Cape Town',
  linkLabel: 'Web design for Cape Town businesses',
  metaTitle: 'Web Design Cape Town, Quoted by the Page | WL CreationX',
  metaDescription:
    'Websites and online shops for Cape Town hospitality, wine and food producers and start-ups, quoted by the page and built remotely by a Pretoria studio.',
  eyebrow: 'Cape Town · a Pretoria studio, working remotely',
  h1: 'Web Design for Cape Town Businesses',
  lead:
    'Cape Town venues, producers and firms commission websites and online shops from WL CreationX without anyone leaving the Western Cape. Scope and price are settled on paper first, the build is checked on a link while we talk it through, and the Pretoria studio is open to you by arrangement when you are up in Gauteng.',
  ctaLabel: 'Get a Cape Town website quote',
  quickFacts: [
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
    { label: 'Pricing', value: 'Fixed per package, by page count' },
    { label: 'Feedback', value: 'Link, video call or WhatsApp' },
  ],
  introHeading: 'A Cape Town website, built by a studio that quotes by the page',
  intro: [
    'Cape Town has a deep pool of web designers, and we would not tell you otherwise. A Pretoria studio can still suit a Cape Town business, for one of two reasons. You may want a fixed price for a set number of pages instead of an open-ended hourly estimate. Or you may sell into Gauteng and want the site written and designed with that buyer in mind.',
    'The build is remote, done by the team that also serves our Pretoria clients. In place of a developer down the road you get a written scope, a staging site to open on your phone between customers, and review calls set for the quieter hours of your trading day. If other business brings you to Gauteng, book a slot at the Waterkloof Glen studio, open weekdays from eight to five and Saturdays from eight to three.',
  ],
  servicesHeading: 'Website packages for Cape Town businesses',
  servicesIntro:
    'Amounts shown are the studio’s published rates; each link spells out what that package contains.',
  services: [
    {
      title: 'The six-page package for practices',
      priceId: 'website-6',
      body:
        'Home and about, a pair of service pages, past work and contact. That shape fits a City Bowl practice or a Century City firm that lives on enquiries, and search set-up and analytics are switched on before launch.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Six-page site and the other sizes',
    },
    {
      title: 'An online shop for producers and makers',
      priceId: 'ecommerce',
      body:
        'Woodstock makers and wine or food producers selling direct need an online store, product listings and a way to take card payments, which is what the Basic package holds. A buyer in Johannesburg then orders as easily as one in Constantia, and bigger ranges can step up to Advanced or Premium.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'Basic, Advanced and Premium compared',
    },
    {
      title: 'A catalogue for Montague Gardens suppliers',
      priceId: 'website-catalog',
      body:
        'Manufacturers and distributors in Montague Gardens and Epping can show a full range with search and filters, while orders keep arriving by phone or email.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'How the catalogue site works',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'Booking enquiries, newsletter sign-ups and tracking cookies all touch personal details. You receive a privacy policy, cookie consent and data-handling notices, put in place as practical set-up rather than legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA set-up',
    },
    {
      title: 'Suburb-level local search',
      priceId: 'seo-local-setup',
      body:
        'A guest house or restaurant is often found by someone typing Woodstock or Claremont into the search. This set-up targets those searches and is priced apart from the website.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'Suburb search pricing',
    },
    {
      title: 'Monthly website maintenance',
      priceId: 'maintenance-essential',
      body:
        'For venues and shops where nobody has time to watch the software: updates, security monitoring and a monthly backup. Optional.',
      href: '/pricing/website-maintenance-pretoria',
      linkLabel: 'Upkeep plans',
    },
  ],
  districtsHeading: 'Cape Town areas and the sites that suit them',
  districtsIntro:
    'Each part of the city asks something different of a website. Because the work is remote, the suburb plays no part in the price.',
  districts: [
    {
      name: 'City Bowl & the Foreshore',
      note: 'Professional services, venues and head offices. Service-led sites with a clear enquiry path, plus booking pages for the venues.',
    },
    {
      name: 'Woodstock, Salt River & Observatory',
      note: 'Independent brands, studios and food businesses. Portfolio-style sites and small shops run by the owner.',
    },
    {
      name: 'Century City & Tyger Valley',
      note: 'Corporate offices, professional practices and medical groups, where one site often has to speak to patients, clients and partners at once.',
    },
    {
      name: 'Claremont & the southern suburbs',
      note: 'Advisers, schools and practices run by their owners. Calm, readable sites where trust matters more than animation.',
    },
    {
      name: 'Montague Gardens & Epping',
      note: 'Manufacturers and distributors. Product search built for the trade buyer.',
    },
  ],
  industriesHeading: 'Sector notes for Cape Town',
  industries: [
    {
      name: 'Hospitality and tourism',
      body:
        'Plenty of guests arrive on a phone, often from overseas, so the book-now or enquire button has to be reachable without scrolling and the page has to load on a weak mobile signal. Give prices and directions in plain English, and prepare the summer and winter content ahead of each season.',
    },
    {
      name: 'Wine and artisanal food producers',
      body:
        'Selling direct means saying clearly what delivery to other provinces costs and how long it takes, before the customer is at checkout. Shoot every bottle or jar the same way so a new vintage or flavour slots into the range in minutes.',
    },
    {
      name: 'Technology start-ups',
      body:
        'A visitor gives your home page a few seconds. Say what the product does in one sentence, show it working, and put the next step above the fold. Start with a focused site and add pages as the business grows, instead of paying up front for pages you do not yet need.',
    },
    {
      name: 'Professional and financial services',
      body:
        'A prospective client weighs you against other firms before calling. One page per service, who they will actually work with and an enquiry route that is never hidden all help, and separate pages also give search engines something precise to match.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town project runs from a distance',
  process: [
    {
      title: 'A video call across two provinces',
      body: 'We learn about the products or the venue, the customers, and whatever photos or menus exist. An emailed scope follows, naming every page and feature next to the price.',
    },
    {
      title: 'Feedback on your own schedule',
      body: 'A private link shows the site as it develops. Comments can come as WhatsApp messages between services or as notes on a PDF, and the quote covers two change rounds.',
    },
    {
      title: 'Menus, vintages and launch',
      body: 'A wine producer supplies bottle shots and a venue its menus and rates, each by an agreed date. Tested on phones and laptops, the site goes live. Content management on the three-, six- and nine-page packages means the next menu or vintage is yours to change.',
    },
  ],
  faqs: [
    {
      q: 'Do you have anyone in Cape Town?',
      a: 'No. The studio is in Pretoria, at 194 Bancor Ave, Waterkloof Glen, and there is no staff member, phone line or meeting room in the Western Cape. You can meet us at the studio by arrangement when you are in Gauteng.',
    },
    {
      q: 'Why would a Cape Town business use a Pretoria studio?',
      a: 'Two reasons come up. Some owners want a fixed, published price for a set number of pages rather than an hourly estimate. Others sell into Gauteng and want the site pitched at buyers there.',
    },
    {
      q: 'Can you help our site show up for Cape Town searches?',
      a: 'SEO setup and analytics are part of the six- and nine-page packages, basic SEO setup of the three-page one. Visitors often search with a suburb in mind, so a guest house or restaurant does better when its suburb and services are named plainly on the page. Local SEO set-up is a separate item, and no studio can promise a ranking.',
    },
    {
      q: 'Is there help with the site after launch?',
      a: `Only if you want us to. The Essential maintenance plan is ${rand('maintenance-essential')} and takes care of software and plugin updates, security monitoring and monthly backups.`,
    },
    {
      q: 'Who holds the domain and the logins?',
      a: 'Distance does not change who should hold the domain. It should be registered to you or your company, and the administrator logins reach you when the site goes live.',
    },
  ],
  closingHeading: 'Ready to scope your website?',
  closing:
    'Tell us the job the site must do and your go-live date. A video call comes first, then a scope and a fixed quote you can approve from Cape Town.',
};

export default page;
