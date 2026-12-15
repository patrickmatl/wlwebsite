import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Mobile app development for Johannesburg, run REMOTELY from the Pretoria
 * studio by video call and email. Price rules match the Pretoria entry: all
 * figures through the catalogue helpers, paid discovery first, native builds
 * are FROM prices given only after discovery, enterprise scoped on a call, and
 * no app is ever priced from an email alone. No code-handover wording (D2,
 * OWNER-DECISIONS row 10). This copy belongs to Johannesburg only.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Mobile app development',
  coverage: 'remote',
  province: 'Gauteng',
  slug: 'mobile-app-development-johannesburg',
  placeName: 'Johannesburg',
  linkLabel: 'Mobile app development in Johannesburg',
  metaTitle: 'Mobile App Development Johannesburg | WL CreationX',
  metaDescription:
    `Mobile app development for Johannesburg businesses: client portals, field tools and start-ups. A paid discovery stage at ${rand('app-discovery')} comes before any native build.`,
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Mobile App Development for Johannesburg Businesses',
  lead:
    'WL CreationX designs and builds mobile apps for Johannesburg companies, from client portals in Sandton to depot tools on the East Rand and first products out of Braamfontein. We work from our Pretoria studio, so Johannesburg projects run by video call and email. A native app always begins with paid discovery, which ends in a written specification and puts a real price on the build.',
  ctaLabel: 'Set up a video call about your app',
  quickFacts: [
    { label: 'Where we work from', value: 'Pretoria, by video call' },
    { label: 'Discovery and specification', value: rand('app-discovery') },
    { label: 'PWA', value: rand('pwa') },
  ],
  introHeading: 'Johannesburg has plenty of app ideas. The skill is choosing the right first version.',
  intro: [
    'Johannesburg is home to start-ups, financial services firms, logistics operators and retailers, and any of them might have an app idea. Some ideas are customer-facing: booking, ordering, loyalty, payments. Others are internal: field service, inspections, stock, driver tracking. The usual problem is scope, because an app can be a single useful screen or a long build, and the two look identical in a one-line description.',
    'So we start with discovery, run over video calls with whoever in your team owns the problem. Together we settle what the app must do and for whom, map each user flow, wireframe the screens and write it all into a specification. The fee is fixed, and the build is priced from that document, never from a description in an email.',
    'Many Johannesburg ideas turn out not to need the app stores. A loyalty or ordering idea can often launch as a progressive web app installed from the browser, and a field team can start on a custom mobile-web tool. When the specification does call for native iOS and Android, we build it and handle the store submission.',
  ],
  servicesHeading: 'Where to start in Johannesburg',
  servicesIntro:
    'Catalogue prices. The native figure is a FROM price that only firms up after discovery.',
  services: [
    {
      title: 'Discovery by video call',
      priceId: 'app-discovery',
      body:
        'For a Sandton team weighing up a client portal, or a founder unsure what a first release should hold: fixed-fee working sessions that end in wireframes and a specification.',
      href: '/mobile-app-development-pretoria',
      linkLabel: 'App development from our Pretoria studio',
    },
    {
      title: 'PWA for customer apps',
      priceId: 'pwa',
      body:
        'Suits Randburg and Fourways retailers and service businesses whose customers visit now and then and will not download a full app. It opens from the browser and can still send push notifications.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'PWA price',
    },
    {
      title: 'Native iOS and Android MVP',
      priceId: 'app-native-mvp',
      body:
        'When a Johannesburg product has to sit in both app stores from the start. Its features come out of discovery, and the price shown is a FROM price that holds only once discovery is complete.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'MVP starting price',
    },
    {
      title: 'Field and depot tool',
      priceId: 'mobile-custom',
      body:
        'For East Rand and Midrand logistics or manufacturing teams replacing clipboards: a mobile-web tool built around the job, connected to the systems you already run, with an admin area and training at handover.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Custom mobile tool price',
    },
  ],
  districtsHeading: 'Johannesburg app briefs, area by area',
  districtsIntro:
    'A Sandton firm may want a client portal, and an East Rand depot a tool that replaces paper forms.',
  districts: [
    {
      name: 'Sandton and Rosebank',
      note: 'Financial services, professional firms and corporate teams looking at client portals and internal tools. Enterprise work gets scoped on a call first.',
    },
    {
      name: 'Braamfontein and the creative and tech precinct',
      note: 'Founders and agencies with an untried product who want to learn what the first release must include.',
    },
    {
      name: 'Randburg, Fourways and the northern suburbs',
      note: 'Service and retail businesses wanting booking, ordering and loyalty apps for customers.',
    },
    {
      name: 'The East Rand, Midrand and industrial areas',
      note: 'Logistics, manufacturing and field-service companies wanting to replace paper forms with a mobile tool.',
    },
  ],
  industriesHeading: 'What to think about first, by sector',
  industries: [
    {
      name: 'Start-ups',
      body:
        'Spend on proving the idea before spending on polish. Discovery sorts features into the first release and later ones, so the first build stays small.',
    },
    {
      name: 'Logistics and field service',
      body:
        'Pick the step that is worst on paper, such as inspections or proof of delivery, and replace that one first. Connectivity is patchy in the field, so plan for offline use.',
    },
    {
      name: 'Retail and hospitality',
      body:
        'Ask whether customers need an app or a good mobile site. Many do not install apps for businesses they use occasionally, so a progressive web app may reach more of them.',
    },
    {
      name: 'Financial and regulated services',
      body:
        'Security, privacy and audit needs shape every screen, so we talk them through on a call, against the systems you already run, before any figure is mentioned.',
    },
  ],
  localWork: [],
  processHeading: 'From first call to app store',
  process: [
    {
      title: 'Intro call',
      body: 'A short video call about the idea and its users. We tell you straight whether it needs to be native at all.',
    },
    {
      title: 'Discovery over video',
      body: 'Several working sessions with the people who know the process, then wireframes and a specification, for a fixed fee.',
    },
    {
      title: 'Quote against the spec',
      body: 'The build price comes from the specification. Design begins once you accept it and the milestones are agreed.',
    },
    {
      title: 'Build and store release',
      body: 'You test builds on your own phones as the work progresses, and the finished app goes to Apple and Google for review.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. Our only studio is in Pretoria, on Bancor Avenue, and Johannesburg app work runs by video call and email. If a workshop in person would help, we can arrange one, with travel costed and agreed with you beforehand.',
    },
    {
      q: 'What will an app cost us?',
      a: `Discovery is ${rand('app-discovery')}. After it, an iOS and Android MVP starts ${randInline('app-native-mvp')} and an app with user accounts and a backend starts ${randInline('app-native-full')}; both are FROM prices, confirmed only after discovery. A progressive web app is ${rand('pwa')}. Enterprise projects are priced only after a scoping call.`,
    },
    {
      q: 'We are a Sandton financial firm. Can you build us a client portal app?',
      a: 'We can scope one with you. Security and your existing systems shape the build, so it starts with a call and then discovery, and no price is given before that.',
    },
    {
      q: 'Our drivers lose signal on their routes. Can a field app still work?',
      a: 'It can if that is planned from the start. Discovery decides what the app must keep on the phone and what can wait for a connection. A progressive web app also works offline for content it has already loaded.',
    },
    {
      q: 'We already wrote a brief. Can you quote from that?',
      a: 'A written brief is a useful start for discovery, but it is not a specification. We price a native build only once discovery has produced one, because the same brief can describe very different amounts of work.',
    },
  ],
  faqHeading: 'Johannesburg app questions',
  closingHeading: 'Start with a video call',
  closing:
    'Tell us what the app should do and who will use it. We will book a video call and suggest the right first step, which may not be a native app.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/pwa-vs-native-app-which-to-build', label: 'PWA or native: which to build first' },
    { href: '/creative-industry-blog-pretoria/mobile-app-development-cost-south-africa', label: 'App development costs explained' },
  ],
};

export default page;
