import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Bloemfontein web design: served remotely from the Pretoria studio, with
 * in-person meetings at the studio. No office, staff or phone number in
 * Bloemfontein. Read the rules at the top of area-pages.ts. Written for
 * Bloemfontein on its own; do not copy for another city.
 */
const page: AreaPage = {
  slug: 'web-design-bloemfontein',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Free State',
  placeName: 'Bloemfontein',
  linkLabel: 'Web design for Bloemfontein businesses',
  metaTitle: 'Web Design for Bloemfontein Businesses | WL CreationX',
  metaDescription:
    'Web design for Bloemfontein law practices, medical rooms, schools and agricultural suppliers. Scope and price agreed in writing, built remotely in Pretoria.',
  eyebrow: 'Bloemfontein · built in Pretoria, run remotely',
  h1: 'Web Design for Bloemfontein Businesses',
  lead:
    'WL CreationX builds websites for Bloemfontein law practices, medical rooms, agricultural suppliers, schools and owner-run companies. The studio is in Pretoria, a straight run up the N1, so you can book a time to meet there. Otherwise the work happens on a private preview link, on video calls and on WhatsApp, with the scope and price written down first.',
  ctaLabel: 'Get a Bloemfontein website quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria, not Bloemfontein' },
    { label: 'Starter site', value: `${rand('website')} for three pages` },
    { label: 'Reviews', value: 'Private link, call or WhatsApp' },
  ],
  introHeading: 'A website for a city where word of mouth still matters',
  intro: [
    'Bloemfontein is a city of professional practices, schools, government offices and agricultural businesses, and much of its trade still runs on referrals. A website in this market has a specific job: when someone has been recommended your firm, they look you up before they phone, and what they find in thirty seconds decides whether they do. That means clear services, the people behind them, your location and hours, and a phone number or enquiry form that is easy to find.',
    'A website here needs a page for each service, the details people actually search for, such as your suburb and what you do, and enough upkeep that the hours and phone numbers stay current.',
    'The work is remote. The scope is written down before anything is built, you review the site on a private link, and a video call covers whatever is easier said than typed. If you would like to meet once, book a time at the studio in Waterkloof Glen.',
  ],
  servicesHeading: 'Website packages for Bloemfontein businesses',
  servicesIntro:
    'Each card shows the published rate for that package and links to the full list of what it includes.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Home, about, two service pages, a team or portfolio page and contact. That is enough room for a law practice, a medical room, an accounting firm or a school to be found and trusted.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A starter business website',
      priceId: 'website',
      body:
        'A new practice or a one-person firm can start with three pages: what you do, where you are and how to reach you. More pages can be added later.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Starter website detail',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'Feed, seed and equipment suppliers can put a whole range online with search and filtering. A farmer finds the product, then phones or emails to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For retailers and producers who want customers beyond the Free State. The Basic package includes the online store, the payment gateway and the product catalogue.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'Someone looking for an attorney or a dentist often adds the suburb or the city to the search. This set-up is aimed at those searches.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'A contact form collects names and phone numbers, which is personal information. This set-up adds a privacy policy, a cookie consent banner and data handling notices. It is practical set-up, not legal advice, so check your professional obligations with an adviser.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA set-up',
    },
  ],
  districtsHeading: 'Where Bloemfontein’s businesses are based',
  districtsIntro:
    'The suburb does not change the price, because the work is remote. The notes show what each area’s businesses tend to need from a site.',
  districts: [
    {
      name: 'Bloemfontein CBD',
      note: 'Law firms, government-facing businesses and long-established professional practices. Clear, conservative sites that build trust.',
    },
    {
      name: 'Westdene & Second Avenue',
      note: 'Medical rooms, dentists and small professional firms. Sites with services, practitioners, hours and a booking or call route up front.',
    },
    {
      name: 'Brandwag & the university area',
      note: 'Student-facing businesses, tutoring, accommodation and education providers. Sites that load fast on a phone and answer a student’s first questions.',
    },
    {
      name: 'Langenhoven Park & Willows',
      note: 'Owner-run retailers, builders and service trades. Simple sites with a gallery of work and an enquiry form.',
    },
    {
      name: 'Hamilton & Shannon',
      note: 'Light industrial, equipment and agricultural suppliers. Catalogue-style sites for buyers who know what they are looking for.',
    },
  ],
  industriesHeading: 'What Bloemfontein’s sectors need from a website',
  industries: [
    {
      name: 'Legal and professional practices',
      body:
        'Clients usually arrive on a referral and check you out before calling. Name the attorneys or practitioners, list the areas of work each handles, and make the phone number and address visible on every page.',
    },
    {
      name: 'Agricultural suppliers and services',
      body:
        'Someone looking for a part, a feed or a service wants the range and a phone number. Give each product group its own page, keep the pages light for a weak signal, and make the number tappable.',
    },
    {
      name: 'Education and training',
      body:
        'A parent comparing schools wants fees, term dates and the application steps without hunting for them. Put them on one page and update it each term, because last year’s dates send enquiries elsewhere.',
    },
    {
      name: 'Medical and wellness practices',
      body:
        'A new patient wants to know who the practitioner is, where the rooms are and how to book. Put the name and the booking route first, then give each treatment its own page so it can be found in search.',
    },
  ],
  localWork: [],
  processHeading: 'From first call to launch, for a Bloemfontein business',
  process: [
    {
      title: 'A call, then a written scope',
      body: 'We start on a video call about your practice, school or supply business, who your customers are and what content exists. The written scope that follows by email lists the pages, the features and a fixed price.',
    },
    {
      title: 'Design on a private link',
      body: 'The design goes on a private link that you open on your own phone and laptop. Send changes as a marked-up PDF or on WhatsApp. Two rounds of changes are built into the quoted price.',
    },
    {
      title: 'Content and testing',
      body: 'Partner profiles and areas of work for a practice, term dates and fees for a school: we agree who supplies each piece and by when. Before launch we test the site on a phone and on a desktop.',
    },
    {
      title: 'Launch',
      body: 'The site goes live and you can update fees, hours and staff pages yourself, because content management is part of the three-, six- and nine-page packages.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Bloemfontein?',
      a: 'No. We have one studio, at 194 Bancor Ave in Waterkloof Glen, Pretoria, and nobody stationed in Bloemfontein: no staff, no phone line and no meeting room. The team that works with our Pretoria clients builds your site.',
    },
    {
      q: 'Why choose a Pretoria studio over a local Bloemfontein designer?',
      a: 'Some businesses prefer a local designer, and that is a fair choice. What we offer is a fixed price for a stated number of pages, a written scope before work starts, and a studio founded in 2013.',
    },
    {
      q: 'How much does a website cost for a Bloemfontein business?',
      a: `A three-page business website is ${randInline('website')}, a six-page site is ${rand('website-6')} and a catalogue website for a supplier is ${rand('website-catalog')}. The rates are the same for every client. The provider charges separately for hosting and domain registration.`,
    },
    {
      q: 'How long does a website take?',
      a: 'We do not give a standard timeline, because page count and the speed of your feedback change it. A practice with many partners has more profiles to supply than a sole practitioner.',
    },
    {
      q: 'Can we meet in person?',
      a: 'Yes, by arrangement, at our studio in Waterkloof Glen, Pretoria, if you are travelling up the N1. Phone or email first to book a time. Otherwise everything works well over video call.',
    },
    {
      q: 'Who holds the domain and the logins?',
      a: 'Ask any designer this before you sign. At WL CreationX the domain should be registered to you or your company, and the administrator logins come to you at launch.',
    },
  ],
  closingHeading: 'Send a note about your practice or business',
  closing:
    'Say what the site has to do and when you need it live. After a video call you get a written scope and a fixed quote to approve.',
};

export default page;
