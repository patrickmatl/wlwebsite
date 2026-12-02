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
  eyebrow: 'Cape Town · built in Pretoria, run remotely',
  h1: 'Web Design for Cape Town Businesses',
  lead:
    'WL CreationX is a Pretoria studio that builds websites and online shops for Cape Town companies at a distance. You get a written scope and a price before work starts, you review the site on a link and a call, and you can meet us at the studio by arrangement when you are in Gauteng.',
  ctaLabel: 'Get a Cape Town website quote',
  quickFacts: [
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
    { label: 'Quotes', value: 'By page count and features' },
    { label: 'Reviews', value: 'Staging link, video call, WhatsApp' },
  ],
  introHeading: 'A Cape Town website, built by a studio that quotes by the page',
  intro: [
    'Cape Town has a deep pool of web designers, and we would not tell you otherwise. A Pretoria studio can still suit a Cape Town business, for one of two reasons. You may want a fixed price for a stated number of pages instead of an open-ended hourly estimate. Or you may sell into Gauteng and want the site written and designed with that buyer in mind.',
    'Everything is done remotely, by the same team that builds sites for our Pretoria clients. You will not have a developer sitting in your office, so we replace that with a clear written scope, a staging link you can click through on your own phone and laptop, and review calls booked at times that suit your trading day. If you are travelling to Gauteng anyway, you can book a time at the studio in Waterkloof Glen. Its hours are weekdays from eight to five and Saturdays from eight to three.',
  ],
  servicesHeading: 'Website packages for Cape Town businesses',
  servicesIntro:
    'Each card shows the published rate, and the page it links to lists what the package includes.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'A Cape Town practice or small firm that needs to be found, explain what it does and take enquiries fits in six pages: home, about, two service pages, a portfolio or case-study page and contact. Each page is designed for its job, with search set-up and analytics in place before launch.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For makers and producers who want to sell direct to customers across the country. The Basic package covers the store, the product catalogue and the payment gateway, so a customer in Johannesburg can order as easily as one in Constantia. Shops with bigger ranges can step up to the Advanced or Premium package.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'A catalogue website',
      priceId: 'website-catalog',
      body:
        'If you show products to trade buyers or walk-in customers but do not take payment online, a catalogue site with search and filtering lets people find the right item quickly and phone or email to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'A contact form, a newsletter sign-up or tracking cookies all collect personal information. The package covers a privacy policy, cookie consent and data handling notices. It is practical set-up, not legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA set-up',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'Guest houses and restaurants are found through searches that name a suburb, such as Woodstock or Claremont. This set-up is priced separately from the website.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
    {
      title: 'Monthly website maintenance',
      priceId: 'maintenance-essential',
      body:
        'Software updates, security monitoring and monthly backups, so the site does not quietly become a risk. Optional, and a good fit if nobody on your team wants to look after updates.',
      href: '/pricing/website-maintenance-pretoria',
      linkLabel: 'Website maintenance plans',
    },
  ],
  districtsHeading: 'Cape Town business areas and the sites they need',
  districtsIntro:
    'Each area’s businesses want something different from a site. The suburb has no effect on the price, because the work is remote.',
  districts: [
    {
      name: 'City Bowl & the Foreshore',
      note: 'Professional services, hospitality venues and head offices. Service-led sites with clear enquiry paths, and booking pages for venues.',
    },
    {
      name: 'Woodstock, Salt River & Observatory',
      note: 'Independent brands, studios and food businesses. Portfolio-style sites and small online shops for owner-run businesses.',
    },
    {
      name: 'Century City & Tyger Valley',
      note: 'Corporate offices, professional practices and medical groups. Sites that explain several services to different audiences and stay easy to update.',
    },
    {
      name: 'Claremont & the southern suburbs',
      note: 'Owner-run practices, schools and advisers. Calm, readable sites where trust matters more than animation.',
    },
    {
      name: 'Montague Gardens & Epping',
      note: 'Manufacturers and distributors. Catalogue sites with product search for trade buyers.',
    },
  ],
  industriesHeading: 'What Cape Town’s sectors need from a website',
  industries: [
    {
      name: 'Hospitality and tourism',
      body:
        'Many of your visitors will arrive on a phone, often from overseas, so the booking or enquiry button has to be reachable without scrolling and the page has to load well on a mobile connection. Show prices and directions in plain English, and plan content updates for the seasons rather than rebuilding at the last minute.',
    },
    {
      name: 'Wine and artisanal food producers',
      body:
        'Selling direct means a shop that handles delivery to other provinces clearly: say what shipping costs and how long it takes before the customer reaches checkout. Keep product photography consistent across the range so a new vintage or flavour can be added in minutes.',
    },
    {
      name: 'Technology start-ups',
      body:
        'A visitor gives your home page a few seconds. Say what the product does in one sentence, show it working, and put the next step above the fold. Start with a focused site and add pages as the business grows, instead of paying up front for pages you do not yet need.',
    },
    {
      name: 'Professional and financial services',
      body:
        'Clients compare you with other firms before they call. Give each service its own page, name the people they will deal with, and keep the contact route obvious. Separate pages for separate services also give search engines something specific to match.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town project runs from a distance',
  process: [
    {
      title: 'A video call, then the scope in writing',
      body: 'A video call covers what you sell, who buys it and what content you already have. The scope arrives by email, listing the pages, the features and the price, so nothing is left to guess.',
    },
    {
      title: 'Review on a staging link',
      body: 'You see the design running on a private link, on your own phone and laptop, and mark up changes in a PDF or leave comments by WhatsApp. Two rounds of changes are built into the quoted price.',
    },
    {
      title: 'Content, build and testing',
      body: 'For a wine producer the content is product shots; for a venue it is menus and rates. Deadlines for each piece are agreed up front, and the finished site is checked on mobile and desktop before it goes live.',
    },
    {
      title: 'Launch and changes',
      body: 'The site goes live, and a new menu or vintage is a change you can make yourself because content management is part of the three-, six- and nine-page packages.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Cape Town?',
      a: 'No. The studio is in Pretoria, at 194 Bancor Ave, Waterkloof Glen, and there is no staff member, phone line or meeting room in the Western Cape. Your site is built by the same team that works with our Pretoria clients, and you can meet us at the studio by arrangement when you are in Gauteng.',
    },
    {
      q: 'How much does a website cost for a Cape Town business?',
      a: `The same as for a Pretoria business. A six-page site is ${rand('website-6')} and a catalogue website is ${rand('website-catalog')}. An online shop starts with the Basic package at ${rand('ecommerce')}, and the Advanced package is ${rand('ecommerce-advanced')}. Hosting and domain registration are paid to the provider, outside the package price.`,
    },
    {
      q: 'How long does a website take to build?',
      a: 'There is no standard timeline. The pages you choose matter, and so does how quickly the photographs, menus and comments come back.',
    },
    {
      q: 'Do you look after the site once it is live?',
      a: `Yes, with a maintenance plan. The Essential plan is ${rand('maintenance-essential')} and covers software and plugin updates, security monitoring and monthly backups. It is optional.`,
    },
    {
      q: 'Who holds the domain and the logins?',
      a: 'Distance does not change who should hold the domain. It should be registered to you or your company, and the administrator logins reach you when the site goes live.',
    },
    {
      q: 'Can you help our site show up for Cape Town searches?',
      a: 'The three-page package includes basic SEO setup, and the six- and nine-page packages include SEO setup and analytics. Visitors tend to search with a suburb in mind, so a guest house or restaurant gains from naming its suburb and its services plainly on the page. Local SEO set-up is a separate item, and nobody can promise a ranking.',
    },
  ],
  closingHeading: 'Ready to scope your website?',
  closing:
    'Send us what the site has to do and the date you need it live. We will book a video call and follow up with a written scope and a fixed quote that you can approve without leaving Cape Town.',
};

export default page;
