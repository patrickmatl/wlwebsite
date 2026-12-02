import type { AreaPage } from '@/data/area-pages';
import { rand } from '@/data/faqs/catalogue';

/**
 * Durban web design: served remotely from the Pretoria studio, with in-person
 * meetings at the studio for clients who are in Gauteng. No office, staff or
 * phone number in Durban. Read the rules at the top of area-pages.ts. Written
 * for Durban on its own; do not copy for another city.
 */
const page: AreaPage = {
  slug: 'web-design-durban',
  kind: 'web-design',
  coverage: 'remote',
  province: 'KwaZulu-Natal',
  placeName: 'Durban',
  linkLabel: 'Web design for Durban businesses',
  metaTitle: 'Web Design Durban & Umhlanga | WL CreationX',
  metaDescription:
    'Web design for Durban and Umhlanga freight, tourism, manufacturing and professional firms, quoted by page count and built remotely in Pretoria.',
  eyebrow: 'Durban · built in Pretoria, run remotely',
  h1: 'Web Design for Durban Businesses',
  lead:
    'WL CreationX builds websites and online shops for businesses in Durban, Umhlanga and Pinetown from a studio in Pretoria. A written scope and a fixed price come first, the design is reviewed on a private link and a call, and a meeting at the studio is possible by arrangement when you are in Gauteng.',
  ctaLabel: 'Get a Durban website quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria, 194 Bancor Ave' },
    { label: 'Quotes', value: 'By page count, not by the hour' },
    { label: 'Reviews', value: 'Private link, call, WhatsApp' },
  ],
  introHeading: 'A Durban website without the guesswork on price',
  intro: [
    'Durban businesses move freight, host visitors, manufacture, and run professional practices, and each of those needs a different kind of website. A logistics company needs a site that a procurement officer can read in two minutes. A guest house needs a booking route that works on a phone. A manufacturer in Pinetown needs a catalogue that trade buyers can search.',
    'We build all of these from Pretoria, remotely, and quote by page count and features instead of by the hour. You get a written scope that lists every page and feature, a private staging link to review the work on your own devices, and a fixed price you can approve before anything starts. Durban is a long way from our studio, so the routine is built around video calls, clear written briefs and marked-up proofs.',
  ],
  servicesHeading: 'Website packages for Durban businesses',
  servicesIntro:
    'Every card carries the published rate.',
  services: [
    {
      title: 'A business website for a service company',
      priceId: 'website-6',
      body:
        'Six pages is a sensible size for a Durban firm: home, about, two service pages, a case-study or portfolio page and contact. Written so a buyer can see what you do, where you operate and how to reach you, with search set-up and analytics done before launch.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A catalogue site for manufacturers and distributors',
      priceId: 'website-catalog',
      body:
        'Trade buyers want to find the right product, check the specification and call. A catalogue website with search and filtering does that without the cost of a full online shop.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For retailers and producers who want to sell beyond KwaZulu-Natal. The Basic package includes the store, the catalogue and the payment gateway, and larger shops can move up to the Advanced or Premium packages.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'A mobile-first website',
      priceId: 'mobile-first-site',
      body:
        'Tourism and hospitality sites are mostly opened on phones by people who are already on the move. A mobile-first build starts from the small screen and scales up, instead of shrinking a desktop design.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Mobile solutions pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'Booking forms and quote requests collect names, numbers and email addresses. The package supplies a privacy policy, a cookie consent banner and data handling notices; it is practical set-up, not legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA set-up',
    },
    {
      title: 'Monthly website maintenance',
      priceId: 'maintenance-essential',
      body:
        'Software updates, security monitoring and monthly backups, so the site stays up to date without anyone on your team having to remember.',
      href: '/pricing/website-maintenance-pretoria',
      linkLabel: 'Website maintenance plans',
    },
  ],
  districtsHeading: 'What each part of Durban tends to need',
  districtsIntro:
    'The metro is spread out, and the site follows the business. The work is remote, so the node you trade from does not change the price.',
  districts: [
    {
      name: 'Umhlanga & Gateway',
      note: 'Regional offices, property and financial firms, medical and retail businesses. Service sites that explain a few offerings clearly.',
    },
    {
      name: 'Durban CBD & the Point',
      note: 'Shipping and logistics agents, legal practices and hospitality. Straightforward, fast-loading sites with a clear contact route.',
    },
    {
      name: 'Westville & Pinetown',
      note: 'Professional practices, manufacturers and trade suppliers. Practical catalogue and service sites for trade and local customers.',
    },
    {
      name: 'Durban North & La Lucia',
      note: 'Owner-run practices, schools and small retailers. Readable sites that are easy for the owner to keep updated.',
    },
    {
      name: 'Prospecton & Jacobs',
      note: 'Industrial and distribution businesses. Catalogue and capability sites aimed at buyers and procurement teams.',
    },
  ],
  industriesHeading: 'Website notes for Durban’s main sectors',
  industries: [
    {
      name: 'Shipping, freight and logistics',
      body:
        'A shipper comparing forwarders wants three answers fast: which routes, what you handle and how to get a quote. Put them on the first screen, with accreditation details close by.',
    },
    {
      name: 'Tourism and hospitality',
      body:
        'Many visitors read on a phone, so keep the booking or enquiry button within reach and make prices, rooms or experiences clear in plain English. Update seasonal information on a schedule, not when someone complains it is out of date.',
    },
    {
      name: 'Manufacturing and trade supply',
      body:
        'A trade buyer wants the specification and a phone number, not a polished home page. Give each product a clear name, a searchable catalogue and a data sheet to download.',
    },
    {
      name: 'Professional and medical practices',
      body:
        'Patients and clients look for the practice name, the address, the hours and a way to book. Lead with those, and give each practitioner or service a page of its own.',
    },
  ],
  localWork: [],
  processHeading: 'How a Durban website is built from Pretoria',
  process: [
    {
      title: 'A call, then the scope in writing',
      body: 'We talk through the business on a video call, from the customers you want to the content you already hold. A written scope follows by email: pages, features and a fixed price.',
    },
    {
      title: 'Review on a staging link',
      body: 'You review the site on a private link, on your own phone and laptop, and send changes as a marked-up PDF or on WhatsApp. Two rounds of changes are built into the quoted price.',
    },
    {
      title: 'Content, build and testing',
      body: 'A guest house sends rates and room photographs, and a freight agent sends service pages and the fields for a quote form. We agree who supplies what and by when, and test the finished site on mobile and desktop before launch.',
    },
    {
      title: 'Launch and handover',
      body: 'The site goes live and the administrator logins are handed over. Content management is part of the three-, six- and nine-page packages, so seasonal rates and notices can be changed without a developer.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Durban?',
      a: 'No. Our only studio is at 194 Bancor Ave, Waterkloof Glen, Pretoria. Nobody from the team is based in KwaZulu-Natal, and there is no Durban phone line or meeting room. You can meet us at the studio by arrangement when you are in Gauteng.',
    },
    {
      q: 'Is the price different in Durban?',
      a: `No. The published package prices are the same everywhere: a six-page site is ${rand('website-6')} and a catalogue website is ${rand('website-catalog')}. Hosting and domain registration are billed by the provider, not by us.`,
    },
    {
      q: 'How long will my website take?',
      a: 'We do not publish a standard timeline. The pages you choose and how quickly your comments come back decide it.',
    },
    {
      q: 'Can you build a site for a business that mainly serves Umhlanga or Westville customers?',
      a: 'Yes. The three-, six- and nine-page packages include SEO setup, and local SEO set-up is available if you want more help being found locally.',
    },
    {
      q: 'Will I be able to edit the site myself?',
      a: 'Yes, on the three-, six- and nine-page packages, which include content management. Text, images and new pages can then be changed in a browser. At launch you receive the administrator logins, and the domain should be registered to you or your company.',
    },
    {
      q: 'Can you look after the site after launch?',
      a: `Yes, with the Essential maintenance plan at ${rand('maintenance-essential')}. It covers software and plugin updates, security monitoring and monthly backups.`,
    },
  ],
  closingHeading: 'Start with what the site has to do',
  closing:
    'A few lines on the business and the date you need the site are enough to start. We will set up a video call and send the scope and fixed quote in writing.',
};

export default page;
