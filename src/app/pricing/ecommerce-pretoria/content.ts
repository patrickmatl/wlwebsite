import type { FAQItem } from '@/components/FAQ/FAQAccordion';
import { BUSINESS } from '@/data/business';
import { priceItem, rand, randInline } from '@/data/faqs/catalogue';

/*
  Every price and every list of what a package includes on this page is read
  from pricing.ts rather than typed, so the page, the quote agent and the
  metadata cannot drift apart. A missing id fails the build instead of printing
  "undefined" on a live page.

  The FAQ below is the only FAQ on the page. page.tsx hands this same array to
  the accordion and to generateFAQSchema, so the FAQPage JSON-LD cannot contain
  a question the reader cannot see. Add a question here only if the answer is in
  pricing.ts or is wording the owner has already approved.

  Not stated here because pricing.ts does not say: product limits, support
  periods, delivery times, which shop platform or which payment providers the
  studio uses, and whether the store comes with training. The old page named
  platforms and payment providers and gave a timeline and support months. All of
  that was unverified and is out until the owner supplies it (owner decisions D5
  and D14, hard rules 5 and 7).
*/

/** The catalogue's own lines, as one list: first letters lowercased, "; " between them. */
const lines = (id: string) =>
  priceItem(id)
    .includes.map((line) => (/^[A-Z][a-z]/.test(line) ? line[0].toLowerCase() + line.slice(1) : line))
    .join('; ');

const BASIC = rand('ecommerce');
const ADVANCED = rand('ecommerce-advanced');
const PREMIUM = rand('ecommerce-premium');

export const PACKAGES = [
  { name: 'Basic E-Commerce Package', id: 'ecommerce' },
  { name: 'Advanced E-Commerce Package', id: 'ecommerce-advanced' },
  { name: 'Premium E-Commerce Package', id: 'ecommerce-premium' },
].map(({ name, id }) => ({
  name,
  price: rand(id),
  features: [...priceItem(id).includes],
}));

export const ADD_ONS = ['ecommerce-payment-gateway', 'ecommerce-inventory', 'ecommerce-custom-features'].map((id) => {
  const item = priceItem(id);
  return { name: item.name, price: rand(id), description: item.includes.join('. ') };
});

export const INTRO = `Online shops at set prices: Basic is ${BASIC}, Advanced is ${ADVANCED} and Premium is ${PREMIUM}. Extra features are priced separately.`;

export const META_DESCRIPTION = `E-commerce websites in Pretoria: Basic ${BASIC}, Advanced ${ADVANCED}, Premium ${PREMIUM}. Inventory and custom features are priced separately.`;

export const RELATED_SERVICES = [
  {
    href: '/pricing/website-maintenance-pretoria',
    anchor: 'Website Maintenance',
    title: 'Website Maintenance Services',
    description: 'Monthly software and plugin updates, security monitoring and backups for your website.',
  },
  {
    href: '/pricing/custom-development-pretoria',
    anchor: 'Custom Development',
    title: 'Custom Development Services',
    description: 'Custom web applications built around your workflow, with an admin area and user accounts.',
  },
  {
    href: '/pricing/seo-pretoria',
    anchor: 'SEO Services',
    title: 'SEO Services',
    description: 'Monthly SEO packages, priced on the SEO page.',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does an e-commerce website cost?',
    answer: `The Basic package is ${BASIC}, Advanced is ${ADVANCED} and Premium is ${PREMIUM}. A payment provider add-on is ${rand('ecommerce-payment-gateway')}, inventory management is ${rand('ecommerce-inventory')} and custom features are ${randInline('ecommerce-custom-features')}.`,
  },
  {
    question: 'What does each package include?',
    answer: `Basic: ${lines('ecommerce')}. Advanced: ${lines('ecommerce-advanced')}. Premium: ${lines('ecommerce-premium')}.`,
  },
  {
    question: 'Do you integrate payment gateways?',
    answer: `Every package includes payment gateway integration. The payment provider add-on under Additional Features, ${rand('ecommerce-payment-gateway')}, is for a payment provider that is connected, tested and live. Tell us which provider you use, and your quote confirms what your package covers.`,
  },
  {
    question: 'Can the shop track stock?',
    answer: `Yes, with the inventory management system at ${rand('ecommerce-inventory')}: ${lines('ecommerce-inventory')}.`,
  },
  {
    question: 'Can you build custom features?',
    answer: `Yes. Custom features are priced ${randInline('ecommerce-custom-features')} and built to your needs. The Premium package includes custom features built to the brief.`,
  },
  {
    question: 'Where do you work, and can we meet in person?',
    answer:
      'The studio is in Waterkloof Glen, Pretoria, and meetings are in person at the studio. We work with clients elsewhere remotely, by video call and email.',
  },
  {
    question: 'How do I get started?',
    answer: `Tell us what you want to sell online. Use the contact page or call ${BUSINESS.phoneDisplay}, and we will send you a quote.`,
  },
];
