import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Mobile app design and development, Pretoria. Every price is read from the
 * catalogue through the rand helpers (app-discovery, pwa, mobile-first-site,
 * app-native-mvp, app-native-full, mobile-custom, app-icon), so none is typed
 * here. App discovery is the paid first step on any native app and is always
 * quoted BEFORE a build price; the two native prices are FROM prices and only
 * after discovery; enterprise apps are scoped on a call and never given a
 * number. Never quote an app from an email alone. Store submission is the only
 * handover wording on this page: the catalogue's code-handover line is not
 * shown (D2, OWNER-DECISIONS row 10). In person at the studio, remote
 * elsewhere. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Mobile app development',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'mobile-app-development-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'Mobile app development in Pretoria',
  metaTitle: 'Mobile App Development Pretoria | WL CreationX',
  metaDescription:
    `Mobile app development in Pretoria: app discovery at ${rand('app-discovery')}, progressive web apps at ${rand('pwa')}, and native iOS and Android apps after a written specification.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Mobile App Development in Pretoria',
  lead:
    'WL CreationX designs and builds mobile apps for businesses in Pretoria and across South Africa, from progressive web apps that install like an app to native iOS and Android apps. Every native app starts with a paid discovery stage, so that what gets built and what it costs are known before a line of code is written. The studio is in Waterkloof Glen, and you can arrange to talk it through in person.',
  ctaLabel: 'Talk to us about your app',
  quickFacts: [
    { label: 'Discovery stage', value: rand('app-discovery') },
    { label: 'Progressive web app', value: rand('pwa') },
    { label: 'Native app', value: 'Scoped after discovery' },
  ],
  introHeading: 'The expensive mistake is building before you know what to build',
  intro: [
    'Most failed apps do not fail because the code was bad. They fail because the idea was never pinned down: what the app must do on day one, who uses it, what they do in the first minute, and which features can wait. A price quoted from a one-line email is a guess, and a guess on an app tends to turn into a bigger bill later.',
    'That is why we start every native app with discovery. Over a series of structured sessions we pin down what the app must actually do, document the features and user flows, draw every screen as a wireframe, and write a specification that a developer can build and quote from. It is a paid, fixed-price step.',
    'After discovery you have a real basis for a build price, and the choice of what to build is yours. For many businesses the right answer is not a native app at all. A progressive web app installs to the home screen, works offline for content already loaded and needs no app-store submission, and a mobile-first website is a simpler first step. We tell you plainly which fits, even if it is the cheaper one.',
  ],
  servicesHeading: 'What we build',
  servicesIntro:
    'From the price list. Native app prices are FROM prices and are only confirmed after discovery.',
  services: [
    {
      title: 'App discovery and specification',
      priceId: 'app-discovery',
      body:
        'The paid first step on any native app: structured sessions, a documented feature list and user flows, screen-by-screen wireframes and a written specification a developer can build and quote from.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'App discovery price',
    },
    {
      title: 'Progressive web app (PWA)',
      priceId: 'pwa',
      body:
        'An app-like experience from the web: it installs to the home screen, works offline for content already loaded, supports push notifications and needs no app-store submission.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Progressive web app price',
    },
    {
      title: 'Native app: MVP build for iOS and Android',
      priceId: 'app-native-mvp',
      body:
        'A cross-platform build that runs on both iOS and Android, with the core feature set agreed at discovery, the interface designed and built, and submission to the Apple and Google stores. A from price only, and only after discovery.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Native app MVP price',
    },
    {
      title: 'Native app with backend and user accounts',
      priceId: 'app-native-full',
      body:
        'Everything in the MVP build, plus user registration, login and profiles, a server, database and admin dashboard, and third-party integrations such as payments, maps or messaging. A from price only, and only after discovery.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Native app with backend price',
    },
    {
      title: 'Custom mobile solution and mobile-first website',
      priceId: 'mobile-custom',
      body:
        'A custom mobile-web build around your workflow, with integration to your existing systems and an admin area. For a simpler start, our mobile-first website is designed for phone screens first.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Custom mobile solution and mobile-first website prices',
    },
    {
      title: 'App icon design',
      priceId: 'app-icon',
      body:
        'Two icon concepts and one final icon, with every iOS and Android store size supplied and an adaptive Android version.',
      href: '/logo-design-pretoria',
      linkLabel: 'Logo design',
    },
  ],
  districtsHeading: 'App needs across Pretoria',
  districtsIntro:
    'App ideas start from different problems: bookings, field work, internal tools or a first product.',
  districts: [
    {
      name: 'Hatfield and the university area',
      note: 'Student and campus ideas, booking and community apps from founders testing a concept.',
    },
    {
      name: 'Menlyn and Pretoria East',
      note: 'Service and retail businesses that want a customer app for bookings, loyalty or orders.',
    },
    {
      name: 'Centurion',
      note: 'Logistics, field-service and operations teams that need an internal app to replace paper and spreadsheets.',
    },
    {
      name: 'Arcadia and the government precinct',
      note: 'Public bodies and associations exploring citizen-facing and reporting tools, usually scoped on a call.',
    },
    {
      name: 'Brooklyn, Waterkloof and Lynnwood',
      note: 'Founders and professionals with a first product idea who need discovery before they commit.',
    },
  ],
  industriesHeading: 'Advice for different kinds of app',
  industries: [
    {
      name: 'A customer app for a service business',
      body:
        'Start with the single task customers do most often, such as booking, ordering or tracking. A progressive web app or a mobile-first site may do it well enough to test demand before you commit to a native build.',
    },
    {
      name: 'An internal operations app',
      body:
        'Map the paper or spreadsheet process first. The best internal apps replace one clumsy step completely. Discovery is where we find which step that is and what the app must connect to.',
    },
    {
      name: 'A start-up product',
      body:
        'Build the smallest version that tests your idea. Decide what must exist on day one and what can wait. That is exactly what an MVP and a discovery stage are for.',
    },
    {
      name: 'Enterprise and regulated settings',
      body:
        'These are scoped on a call, against your existing systems and security requirements. We do not put a number on them without that conversation.',
    },
  ],
  localWork: [],
  processHeading: 'How an app project runs',
  process: [
    {
      title: 'A first conversation',
      body: 'Tell us the idea, who uses it and why. We say honestly whether a website, a progressive web app or a native app fits.',
    },
    {
      title: 'Discovery and specification',
      body: 'Structured sessions, then documented features and user flows, wireframes and a written specification. A fixed price.',
    },
    {
      title: 'Build quote and design',
      body: 'With the specification, we quote the build, design the interface and agree the plan and milestones.',
    },
    {
      title: 'Build, test and launch',
      body: 'We build, test with you, and submit the app to the Apple and Google stores.',
    },
  ],
  faqs: [
    {
      q: 'How much does a mobile app cost?',
      a: `It depends on what the app does, which is why we start with discovery at ${rand('app-discovery')}, a fixed price that produces a written specification. A progressive web app is ${rand('pwa')} and a mobile-first website is ${rand('mobile-first-site')}. A native iOS and Android MVP starts ${randInline('app-native-mvp')} and a native app with a backend and user accounts ${randInline('app-native-full')}, both only after discovery. Enterprise apps are scoped on a call.`,
    },
    {
      q: 'Why can\'t you quote a native app from an email?',
      a: 'Because scope drives the price more than anything else, and the same sentence can describe a simple app or a complex one. Quoting before discovery would be a guess, and we would rather be accurate than quick.',
    },
    {
      q: 'What do I get from discovery?',
      a: 'Structured sessions to pin down what the app must do, a documented feature list and user flows, screen-by-screen wireframes and a written specification that a developer can build and quote from.',
    },
    {
      q: 'Should I build an app or a website?',
      a: 'It depends on what users need to do. A mobile-first website or a progressive web app is often enough, and cheaper. We tell you honestly which fits.',
    },
    {
      q: 'Do you submit the app to the app stores?',
      a: 'Yes, store submission is included in our native app builds. Store approval is decided by Apple and Google.',
    },
  ],
  closingHeading: 'Tell us about your app',
  closing:
    'Send the idea in a few sentences and who it is for. We will set up a call and tell you whether discovery, a progressive web app or a simpler site is the right first step.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/mobile-app-development-cost-south-africa', label: 'Mobile app development cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-build-a-mobile-app-south-africa', label: 'How to build a mobile app' },
    { href: '/creative-industry-blog-pretoria/pwa-vs-native-app-which-to-build', label: 'PWA vs native app' },
  ],
};

export default page;
