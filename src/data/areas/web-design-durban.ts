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
  eyebrow: 'Durban · designed in Pretoria, delivered remotely',
  h1: 'Web Design for Durban Businesses',
  lead:
    'Freight agents near the port, manufacturers in Pinetown and guest houses in Umhlanga can all brief WL CreationX from where they are. Our studio is in Pretoria. You approve the scope and price on paper first, look over the design on a private link while we explain it on a call, and a meeting at the studio can be arranged whenever you are in Gauteng.',
  ctaLabel: 'Get a Durban website quote',
  quickFacts: [
    { label: 'Studio', value: '194 Bancor Ave, Pretoria' },
    { label: 'Pricing', value: 'Per package, never hourly' },
    { label: 'Sign-off', value: 'Written scope before any build' },
  ],
  introHeading: 'A Durban website without the guesswork on price',
  intro: [
    'Durban businesses move freight, host visitors, manufacture, and run professional practices, and each of those needs a different kind of website. A logistics company needs a site that a procurement officer can read in two minutes. A guest house needs a booking route that works on a phone. A manufacturer in Pinetown needs a catalogue that trade buyers can search.',
    'Durban is a long way from Pretoria, so the work is organised to need no face-to-face meeting at all: video calls, a brief in writing, and proofs marked up as a PDF. The scope names each page and feature, the price follows from page count and features rather than hours, and you sign off on both before anything is built.',
  ],
  servicesHeading: 'Website packages for Durban businesses',
  servicesIntro: 'Each card is a published package price.',
  services: [
    {
      title: 'Six pages for a Durban service company',
      priceId: 'website-6',
      body:
        'Written for a buyer who wants to see quickly what you do, which parts of the metro or the province you cover, and whom to call. Home, about, case studies, contact and a pair of service pages, with search and analytics configured before launch.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'All page counts and prices',
    },
    {
      title: 'A searchable range for Pinetown and Jacobs suppliers',
      priceId: 'website-catalog',
      body:
        'Trade buyers in KwaZulu-Natal look up a part, read the spec and pick up the phone. A catalogue site with search and filters supports exactly that, without paying for a checkout you may never use.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Searchable catalogue spec',
    },
    {
      title: 'An online shop that sells past KZN',
      priceId: 'ecommerce',
      body:
        'The Basic package, with its store, catalogue and payment gateway, suits a Durban retailer or producer chasing orders from Gauteng and further afield. Advanced and Premium are the next steps up.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'Shop tiers and what they add',
    },
    {
      title: 'A mobile-first site for tourism and hospitality',
      priceId: 'mobile-first-site',
      body:
        'Holidaymakers on the beachfront look up a guest house or a tour on their phones. This build is designed for the small screen first, with up to five pages, quick-loading layouts and tap-to-call.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Mobile-first pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'Quote forms at a freight agent and booking forms at a guest house both gather names and contact numbers. We supply the privacy policy, the cookie banner and the data-handling wording and switch them on; legal advice is not part of it.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA package contents',
    },
    {
      title: 'Monthly upkeep',
      priceId: 'maintenance-essential',
      body:
        'For firms that would rather not think about plugin updates at all: updates, security monitoring and backups every month, on an optional plan.',
      href: '/pricing/website-maintenance-pretoria',
      linkLabel: 'What the monthly plan covers',
    },
  ],
  districtsHeading: 'What each part of Durban tends to need',
  districtsIntro:
    'The metro stretches along the coast and inland, and each node trades differently. Nothing is done on site, so the price is the same in all of them.',
  districts: [
    {
      name: 'Umhlanga & Gateway',
      note: 'Regional offices, property and financial firms, medical and retail businesses. Service sites that explain a handful of offerings clearly.',
    },
    {
      name: 'Durban CBD & the Point',
      note: 'Shipping and logistics agents, legal practices and hospitality. Lean, fast sites with the quote or contact route on the first screen.',
    },
    {
      name: 'Westville & Pinetown',
      note: 'Professional practices, manufacturers and trade suppliers, who often need a catalogue for trade customers and a service site for everyone else.',
    },
    {
      name: 'Durban North & La Lucia',
      note: 'Small retailers, schools and owner-run practices that want to post their own notices and photos.',
    },
    {
      name: 'Prospecton & Jacobs',
      note: 'Industrial and distribution businesses selling to procurement teams, who read specifications before anything else.',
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
        'Guests often read on a phone, so keep the booking button within thumb reach and spell out rooms, rates or experiences in plain English. Change seasonal details before the season starts, not after a guest points out they are stale.',
    },
    {
      name: 'Manufacturing and trade supply',
      body:
        'The buyer has a part number and a deadline. Name each product clearly, make the catalogue searchable and offer the data sheet as a download.',
    },
    {
      name: 'Professional and medical practices',
      body:
        'Patients and clients look for the practice name, the address, the hours and a way to book. Lead with those, and give each practitioner or service their own page.',
    },
  ],
  localWork: [],
  processHeading: 'How a Durban website is built from Pretoria',
  process: [
    {
      title: 'Video call, then a written brief',
      body: 'We hear about the customers you want and the content you already hold. A scope arrives by email listing every page, every feature and one fixed price.',
    },
    {
      title: 'Proofs on a private link',
      body: 'You open the site on your phone and laptop and send changes back as notes on a PDF or over WhatsApp. Two rounds are included.',
    },
    {
      title: 'Rates, routes and go-live',
      body: 'A guest house sends rates and room photographs; a freight agent sends its routes and the fields for a quote form. After testing on mobile and desktop the site launches. With content management, part of the three-, six- and nine-page packages, seasonal rates can then be edited without us.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Durban?',
      a: 'No. Pretoria’s Waterkloof Glen, at 194 Bancor Ave, is home to our only studio. Nobody from the team is based in KwaZulu-Natal, and there is no Durban line or meeting room; the one place to meet us is that studio, by arrangement.',
    },
    {
      q: 'Can a freight or logistics site take quote requests?',
      a: 'Yes. A quote form with the fields your desk needs can sit on the service pages. Because it collects personal details, POPIA set-up is available as an add-on.',
    },
    {
      q: 'Most of our customers are in Umhlanga or Westville. Can the site target them?',
      a: 'Yes. Every three-, six- and nine-page package includes SEO setup, and local SEO set-up can be added if being found nearby matters most.',
    },
    {
      q: 'Will I be able to edit the site myself?',
      a: 'Yes, on the three-, six- and nine-page packages, which include content management, so text, images and new pages can be changed in a browser. At go-live the administrator logins are handed to you, and the domain is registered in your or your company’s name.',
    },
    {
      q: 'Who keeps the site updated after it goes live?',
      a: `We can, on the Essential maintenance plan at ${rand('maintenance-essential')}. It takes care of updates to the software and plugins, watches security and backs the site up each month.`,
    },
  ],
  closingHeading: 'Start with what the site has to do',
  closing:
    'Tell us what you trade in, who should find you and your launch date. A video call comes next, then the scope and a fixed figure by email.',
};

export default page;
