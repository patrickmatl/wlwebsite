import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Mobile app development, Johannesburg. REMOTE from the Pretoria studio.
 * Same price rules as the Pretoria page: every price is read from the
 * catalogue, discovery comes first, native app prices are FROM prices and only
 * after discovery, enterprise is scoped on a call, never quote an app from an
 * email alone. The catalogue's code-handover line is not shown (D2,
 * OWNER-DECISIONS row 10). Do not copy this entry for another city.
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
    'WL CreationX designs and builds mobile apps for businesses in Johannesburg, Sandton and the surrounding metro: customer apps, internal operations tools and start-up products. Every native app starts with a paid discovery stage that produces a written specification, so the price and the scope are known before building starts. The studio is in Pretoria, and Johannesburg projects run remotely by video call.',
  ctaLabel: 'Talk to us about your app',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'Discovery stage', value: rand('app-discovery') },
    { label: 'Progressive web app', value: rand('pwa') },
  ],
  introHeading: 'Johannesburg has plenty of app ideas. The skill is choosing the right first version.',
  intro: [
    'Johannesburg is home to start-ups, financial services firms, logistics operators and retailers, and any of them might have an app idea. Some ideas are customer-facing: booking, ordering, loyalty, payments. Others are internal: field service, inspections, stock, driver tracking. The usual problem is scope, because an app can be a single useful screen or a long build, and the two look identical in a one-line description.',
    'That is why we begin with discovery. In a series of video sessions we pin down what the app must do, who uses it and what they do first. We document the features and user flows, draw every screen and write a specification that a developer can build and quote from. It is a fixed-price step.',
    'With the specification in hand, the choice is clearer. A progressive web app, which installs to the home screen and works offline for content already loaded, or a mobile-first website can cover a first release at a lower cost. When a native iOS and Android app is the right answer, we build one and submit it to the stores.',
  ],
  servicesHeading: 'App services for Johannesburg businesses',
  servicesIntro:
    'From the price list. The native app price is a starting figure, and the real one is confirmed after discovery.',
  services: [
    {
      title: 'App discovery and specification',
      priceId: 'app-discovery',
      body:
        'The paid first step on any native app: structured sessions, features and user flows, screen-by-screen wireframes and a written specification a developer can build and quote from.',
      href: '/mobile-app-development-pretoria',
      linkLabel: 'Mobile app development',
    },
    {
      title: 'Progressive web app',
      priceId: 'pwa',
      body:
        'An app-like experience that installs to the home screen, works offline for content already loaded, supports push notifications and needs no app-store submission.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Progressive web app price',
    },
    {
      title: 'Native app for iOS and Android',
      priceId: 'app-native-mvp',
      body:
        'A cross-platform MVP build with the core features agreed at discovery, submitted to the Apple and Google stores. A from price, only after discovery.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Native app MVP price',
    },
    {
      title: 'Custom mobile solution for operations',
      priceId: 'mobile-custom',
      body:
        'A custom mobile-web build around your workflow, with integration to your existing systems, an admin area and training on handover.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Custom mobile solution price',
    },
  ],
  districtsHeading: 'Where Johannesburg\'s app ideas come from',
  districtsIntro:
    'A Sandton firm may want a client portal, and an East Rand depot a tool that replaces paper forms.',
  districts: [
    {
      name: 'Sandton and Rosebank',
      note: 'Financial services, professional firms and corporate teams exploring client portals and internal tools. Enterprise needs are scoped on a call.',
    },
    {
      name: 'Braamfontein and the creative and tech precinct',
      note: 'Start-up founders and agencies testing a product idea and needing the smallest first version.',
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
  industriesHeading: 'Advice for Johannesburg app projects',
  industries: [
    {
      name: 'Start-ups',
      body:
        'Build the smallest thing that tests your idea. Discovery helps you decide what must be in the first release and what can wait, before you spend on a full build.',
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
        'Security, privacy and audit requirements shape the whole build. These projects are scoped on a call against your existing systems.',
    },
  ],
  localWork: [],
  processHeading: 'How a Johannesburg app project runs',
  process: [
    {
      title: 'A first video call',
      body: 'Tell us the idea and who it is for. We say honestly whether a website, a progressive web app or a native app fits.',
    },
    {
      title: 'Discovery and specification',
      body: 'Structured sessions by video call, then a written specification with wireframes. Fixed price.',
    },
    {
      title: 'Build quote and design',
      body: 'We quote the build against the specification, design the interface and agree milestones.',
    },
    {
      title: 'Build, test and launch',
      body: 'We build, test with you and submit to the stores.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. App projects run remotely, by video call and email. If an in-person workshop would help, it can be arranged by agreement, with travel costed and agreed with you first.',
    },
    {
      q: 'How much does a mobile app cost?',
      a: `Discovery is ${rand('app-discovery')} and produces a written specification. A progressive web app is ${rand('pwa')}. A native iOS and Android MVP starts ${randInline('app-native-mvp')} and a native app with a backend and user accounts ${randInline('app-native-full')}, both only after discovery. Enterprise apps are scoped on a call.`,
    },
    {
      q: 'Can you quote my app from a short description?',
      a: 'No. A native app quote without discovery would be a guess, because scope drives the price. We would rather be accurate than quick.',
    },
    {
      q: 'Do you handle app-store submission?',
      a: 'Yes, in our native builds. Approval is decided by Apple and Google.',
    },
  ],
  faqHeading: 'Questions about app development for Johannesburg businesses',
  closingHeading: 'Tell us about your app',
  closing:
    'Send the idea in a few sentences and who it is for. We will set up a video call and tell you what the right first step is.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/mobile-app-development-cost-south-africa', label: 'Mobile app development cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/pwa-vs-native-app-which-to-build', label: 'PWA vs native app' },
  ],
};

export default page;
