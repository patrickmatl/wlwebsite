import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Mobile app design and development, Pretoria, in person at the Waterkloof
 * Glen studio. Prices come only from the catalogue helpers (app-discovery, pwa,
 * mobile-first-site, app-native-mvp, app-native-full, mobile-custom, app-icon).
 * Owner rules: discovery is the paid first step on any native app and is quoted
 * before any build figure; both native prices are FROM prices, given only after
 * discovery; enterprise work is scoped on a call with no number; an app is never
 * quoted from an email alone. Store submission is the only handover wording
 * here, and the code-handover line from the catalogue stays off the page (D2,
 * OWNER-DECISIONS row 10). Written for Pretoria alone: never reuse it.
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
    'WL CreationX plans, designs and builds mobile apps from its studio at 194 Bancor Avenue in Waterkloof Glen. Clients in Pretoria and Centurion can sit down with us there to work an idea through, whether it ends up as a progressive web app, a mobile-first site or a native iOS and Android app. Native apps always begin with paid discovery, so scope and cost are settled before anyone writes code.',
  ctaLabel: 'Book a first app conversation',
  quickFacts: [
    { label: 'Paid first step on a native app', value: rand('app-discovery') },
    { label: 'Installable web app', value: rand('pwa') },
    { label: 'Native build', value: 'Priced once discovery is done' },
  ],
  introHeading: 'The expensive mistake is building before you know what to build',
  intro: [
    'Most failed apps do not fail because the code was bad. They fail because the idea was never pinned down: what the app must do on day one, who uses it, what they do in the first minute, and which features can wait. A price quoted from a one-line email is a guess, and a guess on an app tends to turn into a bigger bill later.',
    'So every native app starts with discovery, and in Pretoria those sessions can happen around a table at the studio. We work out with you what the app must do, write down the features and the path each user takes through them, wireframe every screen and finish with a specification that the build is then priced against. Discovery has a fixed fee.',
    'Once it is done you have something solid to price a build against, and the next decision is yours. Plenty of Pretoria businesses find a native app is more than they need. An installable progressive web app, which keeps working offline for content already loaded and skips the app stores, or a mobile-first website may do the job, and we will say so even when it is the cheaper route.',
  ],
  servicesHeading: 'App work we take on in Pretoria',
  servicesIntro:
    'Each card shows its catalogue price. A native build price is a starting point only and is confirmed after discovery.',
  services: [
    {
      title: 'Discovery sessions at the studio',
      priceId: 'app-discovery',
      body:
        'Held in Waterkloof Glen or by video call. We agree the feature list and user flows, wireframe each screen and end with a written specification. Every native app on this page starts here.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'What discovery costs',
    },
    {
      title: 'Progressive web app (PWA)',
      priceId: 'pwa',
      body:
        'A good fit for a Menlyn retailer or a Hatfield booking idea: customers add it to the home screen straight from the browser, and there is no app-store listing to wait for.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'PWA pricing',
    },
    {
      title: 'Native MVP for iOS and Android',
      priceId: 'app-native-mvp',
      body:
        'For a Brooklyn or Lynnwood founder ready to go beyond a test: the core features agreed at discovery, built once to run on both platforms and sent to the Apple and Google stores. A FROM price, quoted only after discovery.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Native MVP starting price',
    },
    {
      title: 'Native app with accounts and a backend',
      priceId: 'app-native-full',
      body:
        'When users must log in, or the app needs its own database and admin dashboard, or a link to payments, maps or messaging. Also a FROM price, and also only after discovery.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Backend app starting price',
    },
    {
      title: 'Custom mobile tool and mobile-first website',
      priceId: 'mobile-custom',
      body:
        'Aimed at Centurion operations and field teams still on paper or spreadsheets: a mobile-web tool shaped around the job, linked to the systems already in use. If you only need a phone-friendly site, the mobile-first website is the lighter option.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Custom tool and mobile-first site prices',
    },
    {
      title: 'App icon design',
      priceId: 'app-icon',
      body:
        'Drawn in the same studio as our logos: two concepts narrowed to one icon, exported at the sizes both stores ask for.',
      href: '/logo-design-pretoria',
      linkLabel: 'Logo design',
    },
  ],
  districtsHeading: 'Where Pretoria app ideas start',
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
  processHeading: 'How an app project runs from the studio',
  process: [
    {
      title: 'A first meeting in Waterkloof Glen',
      body: 'Come to the studio, or join by video call, and walk us through the idea and the people it serves. You leave knowing whether a site, a progressive web app or a native app makes sense.',
    },
    {
      title: 'Discovery, face to face',
      body: 'The paid discovery sessions run at the studio where that suits you. They end in a written specification with wireframes for every screen.',
    },
    {
      title: 'A build price against the specification',
      body: 'Only now is the build quoted. Once you accept it, interface design starts and the milestones are set.',
    },
    {
      title: 'Testing together, then the stores',
      body: 'You try each build on your own phone, with us in the room if you like, before we submit the app to Apple and Google.',
    },
  ],
  faqs: [
    {
      q: 'How much does a mobile app cost?',
      a: `Discovery comes first at ${rand('app-discovery')}, a fixed fee that gives you a specification to price against. If a native app is not needed, a progressive web app is ${rand('pwa')} and a mobile-first website ${rand('mobile-first-site')}. An iOS and Android MVP starts ${randInline('app-native-mvp')}, and an app with a backend and user accounts ${randInline('app-native-full')}; neither is confirmed until discovery is done, and we do not quote a native app from an email. Enterprise apps are scoped on a call.`,
    },
    {
      q: 'Can the discovery sessions happen at your studio?',
      a: 'Yes. They can be held at 194 Bancor Avenue in Waterkloof Glen, which suits clients in Pretoria, Centurion and Pretoria East. Anyone who prefers can join by video call instead.',
    },
    {
      q: 'Our Centurion team still works on paper forms. Is that an app project?',
      a: 'It can be, but the first job is to map the process and find the one step worth replacing. Often a custom mobile-web tool linked to your existing systems handles it without a native app. Discovery is where that gets decided.',
    },
    {
      q: 'We are a public body in Arcadia. Can you give us a price for an app?',
      a: 'Not before a conversation. Government and enterprise apps depend on existing systems and security requirements, so we scope them on a call before any figure is discussed.',
    },
    {
      q: 'Is store submission part of the build?',
      a: 'Yes, each native build includes submission to the Apple and Google stores. Whether the app is accepted rests with Apple and Google.',
    },
  ],
  closingHeading: 'Bring your app idea to the studio',
  closing:
    'Write down the idea and who would use it, and send it through. We will invite you to Waterkloof Glen or set up a call, and recommend a first step: discovery for a native app, a PWA, or a plain mobile-first site.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/mobile-app-development-cost-south-africa', label: 'What an app costs in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-build-a-mobile-app-south-africa', label: 'Building an app, step by step' },
    { href: '/creative-industry-blog-pretoria/pwa-vs-native-app-which-to-build', label: 'Choosing between a PWA and a native app' },
  ],
};

export default page;
