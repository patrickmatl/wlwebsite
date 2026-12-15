import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand, randInline } from '@/data/faqs/catalogue';

/** Page count of the mobile-first site, read from its catalogue line so the copy cannot drift. */
const SITE_PAGES = includedFigure('mobile-first-site', /Up to (\d+) pages/i);

/**
 * Mobile apps for Cape Town and the Western Cape, served REMOTELY from Pretoria.
 * Prices through the catalogue helpers only. Paid discovery precedes any native
 * build; native figures are FROM prices and only after discovery; enterprise is
 * scoped on a call; nothing is quoted from an email alone. Code-handover wording
 * stays off (D2, OWNER-DECISIONS row 10). Cape Town copy only.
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
    'WL CreationX builds mobile apps and app-like websites for Cape Town and Western Cape businesses: tour and experience operators, restaurants, wine estates, service companies and founders. The work is run from our Pretoria studio by video call. Before any native app, a paid discovery stage produces a written specification, and the build is quoted from that.',
  ctaLabel: 'Describe your app idea',
  quickFacts: [
    { label: 'Based in', value: 'Pretoria, working remotely' },
    { label: 'Discovery fee', value: rand('app-discovery') },
    { label: 'Mobile-first site', value: rand('mobile-first-site') },
  ],
  introHeading: 'An app idea in Cape Town often fits a simpler first step',
  intro: [
    'Cape Town has an active start-up scene and a visitor economy that lives on phones: guests book tours and tables, look up directions, buy tickets and check opening hours on the move. That produces many sensible app ideas, from a booking app for a tour operator to a loyalty app for a restaurant group, from an ordering tool for a farm stall to a product concept from a founder in a co-working space.',
    'A native app is a big spend, and building the wrong one costs more. Discovery is how we avoid that: video sessions on what the app must do, who opens it and what they do first, followed by user flows, a wireframe of each screen and a specification. It carries a fixed fee.',
    'Often the answer here is not native at all. A tourist on a short trip will not install an app for one booking, but a progressive web app opens from a link, can be added to the home screen and needs no store listing. When native iOS and Android really is right, we build it and submit it to both stores.',
  ],
  servicesHeading: 'Options for Cape Town businesses',
  servicesIntro:
    'Start with whichever fits. Anything native is quoted after discovery, against the FROM price shown.',
  services: [
    {
      title: 'Discovery and specification',
      priceId: 'app-discovery',
      body:
        'As useful to a Woodstock founder preparing to pitch as to a wine estate planning a members app: fixed-fee sessions by video call, ending in wireframes and a specification.',
      href: '/mobile-app-development-pretoria',
      linkLabel: 'How our app projects work',
    },
    {
      title: 'Progressive web app for visitors',
      priceId: 'pwa',
      body:
        'Lets a tour operator or a Waterfront venue offer bookings and visitor information from a link, with nothing to download from a store.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Progressive web app cost',
    },
    {
      title: 'Mobile-first website',
      priceId: 'mobile-first-site',
      body:
        `For a farm stall, clinic or guesthouse that mainly needs to be found and called from a phone: up to ${SITE_PAGES} pages built for small screens first. Often the sensible place to begin.`,
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Mobile-first website cost',
    },
    {
      title: 'Native iOS and Android app',
      priceId: 'app-native-mvp',
      body:
        'For an idea that has to live in both stores, such as a wine club whose members come back all year. Features come from discovery, and the FROM price applies only once discovery is done.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Native app cost',
    },
  ],
  districtsHeading: 'Cape Town app ideas by area',
  districtsIntro:
    'Bookings for tourists and memberships for wine estates call for different first versions.',
  districts: [
    {
      name: 'The City Bowl, Woodstock and the start-up precinct',
      note: 'Founders and small teams in co-working spaces deciding what a first release should hold.',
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
  industriesHeading: 'Before you commit, by sector',
  industries: [
    {
      name: 'Tourism and experiences',
      body:
        'Visitors want to book, pay and find the place without installing anything. A mobile-first site or an installable web app often does this better than a native app, and costs less.',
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
  processHeading: 'Working with us from Cape Town',
  process: [
    {
      title: 'Video call about the idea',
      body: 'You explain the idea and who it is for. We say whether it calls for a site, a PWA or a native app, and why.',
    },
    {
      title: 'Fixed-fee discovery',
      body: 'Working sessions by video, then a specification with wireframes of every screen.',
    },
    {
      title: 'Build price and design',
      body: 'We price the build from the specification, then design the interface to milestones you approve.',
    },
    {
      title: 'Testing and release',
      body: 'Your team tests on its own phones in Cape Town. Once you sign off, we submit to both stores.',
    },
  ],
  faqs: [
    {
      q: 'What does each option cost?',
      a: `If the answer is a mobile-first website, it is ${rand('mobile-first-site')}, and a progressive web app is ${rand('pwa')}. Native apps begin with discovery at ${rand('app-discovery')}. After that, an iOS and Android MVP starts ${randInline('app-native-mvp')} and a version with a backend and user accounts ${randInline('app-native-full')}. Both native figures are FROM prices, confirmed only after discovery.`,
    },
    {
      q: 'Will tourists actually download our app?',
      a: 'Many will not for a single visit. That is why we often suggest a progressive web app or a mobile-first site for tourism businesses, so guests can book and find you from a link. Discovery helps you check whether a native app is worth it.',
    },
    {
      q: 'Can a wine estate app handle club memberships and tasting bookings?',
      a: 'Those are the usual first ideas from the Winelands. A native app with user accounts can carry them, but discovery comes first to decide which to build first and whether the app needs a backend.',
    },
    {
      q: 'Is the specification useful if we are raising money?',
      a: 'It can be. Discovery leaves you with wireframes and a written specification, a clear description of the product to show investors or other developers.',
    },
    {
      q: 'Do you meet Cape Town clients in person?',
      a: 'Cape Town projects run remotely from our Pretoria studio, by video call and email, and nobody on the team is based in the Western Cape.',
    },
  ],
  faqHeading: 'Cape Town app questions answered',
  closingHeading: 'Describe your app idea',
  closing:
    'A few sentences on the idea and the people who would use it are enough to start. We will book a video call and suggest a first step, which may be smaller than you expect.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/how-to-build-a-mobile-app-south-africa', label: 'How an app gets built' },
    { href: '/creative-industry-blog-pretoria/pwa-vs-native-app-which-to-build', label: 'When a PWA beats a native app' },
  ],
};

export default page;
