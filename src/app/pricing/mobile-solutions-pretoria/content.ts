import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import { BUSINESS } from '@/data/business';
import { findPriceItem, formatPrice, type PriceItem } from '@/data/pricing';

/*
  Every price and every list of what a package includes on this page is read
  from pricing.ts rather than typed, so the page, the quote agent and the
  metadata cannot drift apart. A missing id fails the build instead of printing
  "undefined" on a live page.

  The FAQ below is the only FAQ on the page. page.tsx hands this same array to
  FaqSection, which prints every answer open and builds the FAQPage JSON-LD, so
  the JSON-LD cannot hold a question the reader cannot see. Add a question here
  only if the answer is in pricing.ts or is wording the owner has already
  approved. The native app wording follows the mobile app development page
  (src/data/areas/mobile-app-development-pretoria.ts).

  One page per query: how a native project runs (the discovery sessions, how
  to choose between a website, a progressive web app and a native app, store
  submission) belongs to that page. This page carries the prices, one short
  native question and a link there, and does not retell the story.

  Not stated here because pricing.ts does not say: support periods after
  launch, delivery times, and which app frameworks the studio uses.
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`pricing/mobile-solutions-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

/** pricing.ts groups digits with a no-break space (en-ZA). These pages use commas. */
const rand = (id: string) => formatPrice(priceItem(id)).replace(/[\u00a0\u202f]/g, ',');

/** Mid-sentence form: a leading "From" becomes "from". */
const randInline = (id: string) => rand(id).replace(/^From /, 'from ');

const WEBSITE = rand('mobile-first-site');
const PWA = rand('pwa');
const CUSTOM = rand('mobile-custom');
const DISCOVERY = rand('app-discovery');
const MVP = randInline('app-native-mvp');
const FULL = randInline('app-native-full');

export const PACKAGES = [
  { name: 'Mobile-First Website', id: 'mobile-first-site' },
  { name: 'Progressive Web App (PWA)', id: 'pwa' },
  { name: 'Custom Mobile Solution', id: 'mobile-custom' },
].map(({ name, id }) => ({
  name,
  price: rand(id),
  features: [...priceItem(id).includes],
}));

export const INTRO =
  'Mobile-first websites, progressive web apps and custom mobile builds at set prices. Native iOS and Android apps start with a paid discovery stage.';

export const NATIVE_APPS = [
  `A native app starts with app discovery and specification at ${DISCOVERY}. It ends with a written specification that a developer can build and quote from.`,
  `After discovery, a native MVP build for iOS and Android is ${MVP}, and an app with a backend and user accounts is ${FULL}. Both are starting prices, confirmed only after discovery. Enterprise apps are scoped on a call.`,
];

export const RELATED_SERVICES = [
  {
    href: '/pricing/custom-development-pretoria',
    anchor: 'Custom Development',
    title: 'Custom Development Services',
    description: 'Custom web applications built around your workflow, with an admin area and user accounts.',
  },
  {
    href: '/pricing/website-maintenance-pretoria',
    anchor: 'Website Maintenance',
    title: 'Website Maintenance Services',
    description: 'Monthly software and plugin updates, security monitoring and backups for your website.',
  },
  {
    href: '/pricing/ecommerce-pretoria',
    anchor: 'E-commerce Solutions',
    title: 'E-commerce Development',
    description: 'Online stores with payment gateway integration and a product catalogue.',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does a mobile-ready website or app cost?',
    answer: `A mobile-first website is ${WEBSITE}, a progressive web app is ${PWA} and a custom mobile solution is ${CUSTOM}. A native app is priced in two steps: discovery and specification at ${DISCOVERY}, then a build ${MVP} for a native MVP or ${FULL} for an app with a backend and user accounts, confirmed only after discovery. Enterprise apps are scoped on a call.`,
  },
  {
    question: 'What is a progressive web app?',
    answer:
      'A progressive web app is a website that installs to the home screen like an app. It works offline for content already loaded and supports push notifications. It needs no app-store submission.',
  },
  {
    question: 'Do you build native iOS and Android apps?',
    answer:
      'Yes. Every native app starts with a paid discovery stage, and build prices are confirmed only after it.',
  },
  {
    question: 'Where do you work, and can we meet in person?',
    answer:
      'The studio is in Waterkloof Glen, Pretoria, and meetings are in person at the studio. We work with clients elsewhere remotely, by video call and email.',
  },
  {
    question: 'How do I get started?',
    answer: `Use the contact page or call ${BUSINESS.phoneDisplay} and tell us what you want to build.`,
  },
];

export const META_DESCRIPTION = `Mobile solutions in Pretoria: mobile-first website ${WEBSITE}, progressive web app ${PWA}, custom build ${CUSTOM}. Native apps start with discovery at ${DISCOVERY}.`;
