import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand, randInline } from '@/data/faqs/catalogue';

/** "5", read from the catalogue line "Up to 5 pages" so the copy cannot drift. */
const SITE_PAGES = includedFigure('mobile-first-site', /Up to (\d+) pages/i);

/**
 * Mobile app development, Cape Town. REMOTE from the Pretoria studio. Same
 * price rules as the Pretoria page: every price is read from the catalogue,
 * discovery comes first, native app prices are FROM prices and only after
 * discovery, enterprise is scoped on a call, never quote an app from an email
 * alone. The catalogue's code-handover line is not shown (D2, OWNER-DECISIONS
 * row 10). Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Mobile app development',
  coverage: 'remote',
  province: 'Western Cape',
  slug: 'mobile-app-development-cape-town',
  placeName: 'Cape Town',
  linkLabel: 'Mobile app development in Cape Town',
  metaTitle: 'Mobile App Development Cape Town | WL CreationX',
  metaDescription:
    `Mobile app development for Cape Town tourism and wine businesses. Progressive web apps at ${rand('pwa')}, mobile-first sites at ${rand('mobile-first-site')}, native apps after discovery.`,
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Mobile App Development for Cape Town Businesses',
  lead:
    'WL CreationX designs and builds mobile apps for businesses in Cape Town and the Western Cape: start-ups, tourism and hospitality operators, wine and food businesses and service companies. Every native app starts with a paid discovery stage that produces a written specification, so scope and price are known before building starts. The studio is in Pretoria, so Cape Town projects run remotely by video call.',
  ctaLabel: 'Talk to us about your app',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'Discovery stage', value: rand('app-discovery') },
    { label: 'Progressive web app', value: rand('pwa') },
  ],
  introHeading: 'An app idea in Cape Town often fits a simpler first step',
  intro: [
    'Cape Town has an active start-up scene and a visitor economy that lives on phones: guests book tours and tables, look up directions, buy tickets and check opening hours on the move. That produces many sensible app ideas, from a booking app for a tour operator to a loyalty app for a restaurant group, from an ordering tool for a farm stall to a product concept from a founder in a co-working space.',
    'The cost of a mistake is high, because a native app is a significant investment. So we start with discovery: structured video sessions to pin down what the app must do, who uses it and what happens in the first minute, then documented features and flows, wireframes of every screen and a written specification. It is a fixed-price step.',
    'For many Cape Town businesses, the answer is not a native app. A progressive web app installs to the phone\'s home screen, works offline for content already loaded, supports push notifications and needs no app-store submission, which suits visitors who will not download an app for a single trip. When a native iOS and Android app is right, we build one and submit it to both stores.',
  ],
  servicesHeading: 'App services for Cape Town businesses',
  servicesIntro:
    'From the price list. Native app prices are FROM prices and only confirmed after discovery.',
  services: [
    {
      title: 'App discovery and specification',
      priceId: 'app-discovery',
      body:
        'The paid first step on any native app: structured sessions, documented features and user flows, wireframes of every screen and a written specification a developer can build and quote from.',
      href: '/mobile-app-development-pretoria',
      linkLabel: 'Mobile app development',
    },
    {
      title: 'Progressive web app',
      priceId: 'pwa',
      body:
        'An installable, app-like experience that works offline for content already loaded and needs no app-store submission, suited to visitors who will not download a full app.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Progressive web app price',
    },
    {
      title: 'Mobile-first website',
      priceId: 'mobile-first-site',
      body:
        `A site designed for phone screens first, up to ${SITE_PAGES} pages, with fast, touch-friendly layouts, a contact form and click-to-call. Often the right first step.`,
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Mobile-first website price',
    },
    {
      title: 'Native app for iOS and Android',
      priceId: 'app-native-mvp',
      body:
        'One cross-platform build that runs on iOS and Android, with the core features agreed at discovery and submission to both stores. A from price, only after discovery.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Native app MVP price',
    },
  ],
  districtsHeading: 'Where Cape Town\'s app ideas come from',
  districtsIntro:
    'Bookings for tourists and memberships for wine estates call for different first versions.',
  districts: [
    {
      name: 'The City Bowl, Woodstock and the start-up precinct',
      note: 'Founders and small teams testing a product idea and needing the smallest first version.',
    },
    {
      name: 'The Waterfront and Atlantic Seaboard',
      note: 'Tourism, hospitality and experience businesses with booking and visitor-information needs.',
    },
    {
      name: 'The Southern Suburbs and Constantia',
      note: 'Service businesses, clinics and schools wanting simple customer or parent apps.',
    },
    {
      name: 'Stellenbosch, Franschhoek and the Winelands',
      note: 'Wine estates and farm businesses with tasting bookings, club memberships and ordering.',
    },
    {
      name: 'Bellville, Century City and the northern suburbs',
      note: 'Logistics, retail and services companies exploring internal tools and customer apps.',
    },
  ],
  industriesHeading: 'Advice for Cape Town app projects',
  industries: [
    {
      name: 'Tourism and experiences',
      body:
        'Visitors want to book, pay and find the place without installing anything. A mobile-first site or a progressive web app often does this better than a native app, and costs less.',
    },
    {
      name: 'Restaurants and wine businesses',
      body:
        'Loyalty, bookings and orders are the usual first ideas. Start with the one customers will use most, and check how many would actually install an app.',
    },
    {
      name: 'Start-up products',
      body:
        'Decide what must exist on day one. Discovery gives you a written specification, which is also useful when you talk to investors or developers.',
    },
    {
      name: 'Service businesses',
      body:
        'Replace one awkward step, such as scheduling or reporting, instead of trying to digitise everything at once.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town app project runs',
  process: [
    {
      title: 'A first video call',
      body: 'Describe the idea and who will use it. We tell you plainly whether a website, a progressive web app or a native app is the better fit.',
    },
    {
      title: 'Discovery and specification',
      body: 'A set of structured video sessions, then a written specification with wireframes, at a fixed price.',
    },
    {
      title: 'Build quote and design',
      body: 'With the specification done, we quote the build, design the interface and agree milestones.',
    },
    {
      title: 'Build, test and launch',
      body: 'We build the app, test it with you and submit it to the stores.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Cape Town?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue, and nobody on our team is based in the Western Cape. App projects run remotely, by video call and email.',
    },
    {
      q: 'How much does a mobile app cost?',
      a: `A progressive web app is ${rand('pwa')} and a mobile-first website ${rand('mobile-first-site')}. For a native app, discovery comes first at ${rand('app-discovery')} and produces a written specification. A native iOS and Android MVP starts ${randInline('app-native-mvp')} and a native app with a backend and user accounts ${randInline('app-native-full')}, both only after discovery.`,
    },
    {
      q: 'Why do I need discovery first?',
      a: 'Because scope drives the price. Discovery turns an idea into a written specification, so the build can be quoted accurately and you are not paying for guesses.',
    },
    {
      q: 'Do I need an app or will a website do?',
      a: 'Often a mobile-first site or a progressive web app is enough. We tell you honestly which fits.',
    },
  ],
  faqHeading: 'Questions about app development for Cape Town businesses',
  closingHeading: 'Tell us about your app',
  closing:
    'Describe the idea in a few sentences and name the people who would use it. We will book a video call and say whether discovery, a progressive web app or a mobile-first website is the right first step.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/mobile-app-development-cost-south-africa', label: 'Mobile app development cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-build-a-mobile-app-south-africa', label: 'How to build a mobile app' },
  ],
};

export default page;
