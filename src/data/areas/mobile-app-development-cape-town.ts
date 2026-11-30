import type { AreaPage } from '@/data/area-pages';

/**
 * Mobile app development, Cape Town. REMOTE from the Pretoria studio. Same
 * price rules as the Pretoria page: discovery R25,000 first, native app prices
 * are FROM prices and only after discovery, enterprise scoped on a call, never
 * quote an app from an email alone. Do not copy this entry for another city.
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
    'Mobile app design and development for Cape Town start-ups, tourism and hospitality businesses: app discovery R25,000, progressive web apps R23,890, native apps after a written specification.',
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Mobile App Development for Cape Town Businesses',
  lead:
    'WL CreationX designs and builds mobile apps for businesses in Cape Town and the Western Cape: start-ups, tourism and hospitality operators, wine and food businesses and service companies. Every native app starts with a paid discovery stage that produces a written specification, so scope and price are known before building starts. The studio is in Pretoria, so Cape Town projects run remotely by video call.',
  ctaLabel: 'Talk to us about your app',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'Discovery stage', value: 'R25,000' },
    { label: 'Progressive web app', value: 'R23,890' },
  ],
  introHeading: 'Cape Town has a strong appetite for apps, and a lot of ideas that fit a simpler first step',
  intro: [
    'Cape Town has an active start-up scene and a visitor economy that lives on phones: guests book tours and tables, look up directions, buy tickets and check opening hours on the move. That produces many sensible app ideas, from a booking app for a tour operator to a loyalty app for a restaurant group, from an ordering tool for a farm stall to a product concept from a founder in a co-working space.',
    'The cost of a mistake is high, because a native app is a significant investment. So we start with discovery: structured video sessions to pin down what the app must do, who uses it and what happens in the first minute, then documented features and flows, wireframes of every screen and a written specification. It is a fixed-price step, and you keep the specification, whether or not you build with us.',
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
      linkLabel: 'Mobile solutions pricing',
    },
    {
      title: 'Mobile-first website',
      priceId: 'mobile-first-site',
      body:
        'A site designed for phone screens first, up to five pages, with fast, touch-friendly layouts, a contact form and click-to-call. Often the right first step.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Mobile solutions pricing',
    },
    {
      title: 'Native app for iOS and Android',
      priceId: 'app-native-mvp',
      body:
        'A cross-platform MVP build with the core features agreed at discovery, submitted to the Apple and Google stores with the source code handed over. A from price, only after discovery.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Mobile solutions pricing',
    },
  ],
  districtsHeading: 'Where Cape Town\'s app ideas come from',
  districtsIntro:
    'All served remotely. The kinds of app we are asked about, by part of the Western Cape.',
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
        'Loyalty, bookings and orders are the common asks. Start with the one customers will use most, and check how many would actually install an app.',
    },
    {
      name: 'Start-up products',
      body:
        'Decide what must exist on day one. Discovery gives you a specification you own, which is also useful when you talk to investors or developers.',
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
      body: 'Tell us the idea and who it is for. We say honestly whether a website, a progressive web app or a native app fits.',
    },
    {
      title: 'Discovery and specification',
      body: 'Structured sessions by video call, then a written specification with wireframes. Fixed price, and you keep the specification.',
    },
    {
      title: 'Build quote and design',
      body: 'We quote the build against the specification, design the interface and agree milestones.',
    },
    {
      title: 'Build, test and launch',
      body: 'We build, test with you and submit to the stores. The source code is handed over where the package includes it.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Cape Town?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue, and nobody on our team is based in the Western Cape. App projects run remotely, by video call and email.',
    },
    {
      q: 'How much does a mobile app cost?',
      a: 'Discovery is R25,000 and produces a written specification. A progressive web app is R23,890 and a mobile-first website R16,780. A native iOS and Android MVP starts from R185,000 and a native app with a backend and user accounts from R320,000, both only after discovery.',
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
  closingHeading: 'Tell us about your app',
  closing:
    'Send the idea in a few sentences and who it is for. We will set up a video call and tell you what the right first step is.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/mobile-app-development-cost-south-africa', label: 'Mobile app development cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-build-a-mobile-app-south-africa', label: 'How to build a mobile app' },
  ],
};

export default page;
