import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import FAQAccordion, { type FAQItem } from '@/components/FAQ/FAQAccordion';
import { BUSINESS } from '@/data/business';
import { priceItem, rand } from '@/data/faqs/catalogue';
import { CURRENCY } from '@/data/pricing';
import { generateFAQSchema } from '@/lib/schema';

/*
  Every price on this page, and every line about what a package includes, is
  read from pricing.ts rather than typed, so the page, the quote agent and the
  metadata cannot drift apart. priceItem and rand are the shared catalogue
  helpers: a missing id fails the build instead of printing "undefined" on a
  live page. A few notes this wording leans on (ad spend, the minimum term) are
  also checked, so the build stops if the catalogue stops saying them.

  The FAQ below is the only FAQ on the page. It is handed to the accordion and
  to generateFAQSchema, so the FAQPage JSON-LD cannot contain a question the
  reader cannot see.

  What this page no longer has, and why:
  - The ten "Get Started" links that tacked a query string onto the contact
    URL. The contact page never read it, so they only created ten crawlable
    duplicates. Every button now goes to the page that sells the service.
  - The design menu (brand identity, UI/UX, print, motion, photography and so
    on). Those services have their own pages and the tiles claimed things the
    catalogue does not list. One short block of links replaces them.
  - The tile that offered content creation and the tile that offered social
    media management. The owner's decisions word social media as design and
    rule out a content creation page, so the page lists neither.
  - The generic four-step process and the three value cards.
  - The hero and tile images: plain title cards with the words baked in, no
    alt text and nothing to index.
  - "Social media design from R3,500". The catalogue also sells social media
    graphics, design only, from a lower monthly price, so the three-package
    ladder is called what the catalogue calls it, "social media packages".
  - "priced separately" for the technical audit. Essential SEO lists a technical
    SEO audit and the catalogue also sells one on its own, so the page says the
    audit, local SEO and e-commerce SEO are sold on their own, nothing more.
  - The "How long does SEO take?" answer. It lives on the SEO page, which owns
    that question, so the two pages do not compete for it.
  The retainer cards show only the catalogue lines that do not describe running
  social accounts or writing content, and say so. The service bundles page has
  the full lists.
*/

/** The bare amount, for a sentence that adds its own words around it. */
const amount = (id: string) => rand(id).replace(/^From /, '').replace(/\/month$/, '');

/** Fails the build if a note this page's wording leans on has gone from pricing.ts. */
function requireNote(id: string, pattern: RegExp): void {
  if (!pattern.test(priceItem(id).notes ?? '')) {
    throw new Error(`digital-marketing-services-pretoria: "${id}" no longer carries ${pattern} in its note, so the wording that relies on it is out of date`);
  }
}

/** The catalogue line that matches, word for word. Fails the build if it has gone. */
function pick(id: string, pattern: RegExp): string {
  const line = priceItem(id).includes.find((entry) => pattern.test(entry));
  if (!line) {
    throw new Error(`digital-marketing-services-pretoria: "${id}" no longer lists ${pattern} in pricing.ts`);
  }
  return line;
}

// The patterns check the meaning, not the exact words, so a harmless reword in pricing.ts does not stop the build.
requireNote('google-ads-starter', /spend.*google/i);
requireNote('marketing-business-pro', /spend.*separate/i);
// The Google Ads note below says display management includes the banner design.
pick('google-ads-display', /banner/i);

/**
 * The one minimum term the catalogue states, in its own words ("3-month minimum"). The sentence under the
 * retainer cards says only Startup Growth's term is given, so the build stops if the catalogue stops giving it.
 */
requireNote('marketing-startup-growth', /minimum/i);
const STARTUP_MINIMUM = priceItem('marketing-startup-growth').notes ?? '';

const PAGE_URL = `${BUSINESS.url}/digital-marketing-services-pretoria`;
const TITLE = 'Digital Marketing Agency Pretoria';
// "Social media packages", not "social media": the catalogue also sells design-only social items from a lower
// monthly price, so R3,500 is where the three-package ladder starts. 157 characters, under the 160 a result shows.
const DESCRIPTION = `Monthly digital marketing in Pretoria: SEO from ${amount('seo-essential')}, Google Ads management from ${amount('google-ads-starter')}, email marketing from ${amount('email-essential')} and social media packages from ${amount('social-essential')}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: `${TITLE} | WL CreationX`,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
};

const BLOG = '/creative-industry-blog-pretoria';
const LINK = 'text-[#FFD700] underline underline-offset-2 hover:text-white';
const BUTTON =
  'inline-flex items-center justify-center px-6 py-3 rounded font-semibold bg-[#FFD700] text-black hover:bg-[#FFE44D] transition-all duration-300';

function GuideLink({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link href={`${BLOG}/${slug}`} className={LINK}>
      {children}
    </Link>
  );
}

type Tier = { label: string; id: string };

type ServiceBlock = {
  heading: string;
  intro: string;
  tiers: Tier[];
  note: ReactNode;
  href: string;
  button: string;
};

const SERVICES: ServiceBlock[] = [
  {
    heading: 'SEO',
    intro: 'Search engine optimisation, billed monthly.',
    tiers: [
      { label: 'Essential', id: 'seo-essential' },
      { label: 'Professional', id: 'seo-professional' },
      { label: 'Enterprise', id: 'seo-enterprise' },
    ],
    note: (
      <>
        The SEO page also lists a technical audit, local SEO setup and e-commerce SEO, each sold on its own. To try the basics
        yourself first, read our <GuideLink slug="seo-tips-for-small-businesses-south-africa">SEO tips for small businesses</GuideLink>.
      </>
    ),
    href: '/pricing/seo-pretoria',
    button: 'See SEO packages',
  },
  {
    heading: 'Google Ads management',
    intro: 'We build and manage your campaigns. The prices are our management fee. The ad spend is separate and goes to Google directly.',
    tiers: [
      { label: 'Starter', id: 'google-ads-starter' },
      { label: 'Growth', id: 'google-ads-growth' },
      { label: 'Enterprise', id: 'google-ads-enterprise' },
    ],
    note: (
      <>
        A landing page built for one campaign starts at {amount('ads-landing-page')}. Display advertising management is also sold on
        its own, from {amount('google-ads-display')} a month, and includes the banner design. Our guide to{' '}
        <GuideLink slug="types-of-google-ads-explained">the types of Google Ads</GuideLink> explains what each one does.
      </>
    ),
    href: '/pricing/google-ads-pretoria',
    button: 'See Google Ads packages',
  },
  {
    heading: 'Email marketing',
    intro: 'Campaigns designed and sent for you.',
    tiers: [
      { label: 'Essential', id: 'email-essential' },
      { label: 'Professional', id: 'email-professional' },
      { label: 'Enterprise', id: 'email-enterprise' },
    ],
    note: <>A one-time campaign starts at {amount('email-campaign-once')}.</>,
    href: '/pricing/email-marketing-pretoria',
    button: 'See email marketing packages',
  },
  {
    heading: 'Social media packages',
    intro: 'Monthly design for your social media channels.',
    tiers: [
      { label: 'Essential', id: 'social-essential' },
      { label: 'Professional', id: 'social-professional' },
      { label: 'Premium', id: 'social-premium' },
    ],
    note: (
      <>
        One-off profile setup is priced on the social media page. Our guide to{' '}
        <GuideLink slug="social-media-design-for-business-south-africa">social media design for business</GuideLink> covers
        templates, profile setup and a simple content plan.
      </>
    ),
    href: '/pricing/social-media-pretoria',
    button: 'See social media packages',
  },
  {
    heading: 'Content creation and content marketing',
    intro: 'Content creation for Pretoria businesses at set monthly prices.',
    tiers: [
      { label: 'Essential', id: 'content-essential' },
      { label: 'Professional', id: 'content-professional' },
      { label: 'Enterprise', id: 'content-enterprise' },
    ],
    note: <>A content audit starts at {amount('content-audit')}. Copywriting is priced on its own.</>,
    href: '/pricing/content-marketing-pretoria',
    button: 'See content creation packages',
  },
];

/*
  The cards show some of each retainer's catalogue lines, and say so. They
  leave out the lines about running social media accounts and writing content
  (the owner words social media as design, and the catalogue still says
  "management"), and the catch-all "full-service" line that contains them. One
  rule, applied the same way to all three cards. The service bundles page
  prints every line.
*/
const LEFT_TO_BUNDLES_PAGE = /social media|content|full-service/i;
const retainerLines = (id: string) => priceItem(id).includes.filter((line) => !LEFT_TO_BUNDLES_PAGE.test(line));

const RETAINERS = [
  { id: 'marketing-startup-growth', name: 'Startup Growth', note: STARTUP_MINIMUM },
  { id: 'marketing-business-pro', name: 'Business Pro', note: 'Advertising spend is separate and paid by you.' },
  { id: 'marketing-enterprise-growth', name: 'Enterprise Growth', note: null },
].map((retainer) => ({ ...retainer, lines: retainerLines(retainer.id) }));

const DESIGN_LINKS = [
  { href: '/web-design-pretoria', label: 'Web design' },
  { href: '/pricing/website-design-pretoria', label: 'Website design prices' },
  { href: '/logo-design-pretoria', label: 'Logo design' },
  { href: '/branding-solutions-pretoria', label: 'Brand identity' },
  { href: '/photography-services-pretoria', label: 'Photography' },
  { href: '/videography-services-pretoria', label: 'Video production' },
];

const FAQS: FAQItem[] = [
  {
    question: 'How much does digital marketing cost in Pretoria?',
    answer: `Each monthly package has a set price. SEO starts at ${amount('seo-essential')} a month (Essential), Google Ads management at ${amount('google-ads-starter')} (Starter), email marketing at ${amount('email-essential')} (Essential) and the social media packages at ${amount('social-essential')} (Essential). The three retainers are ${amount('marketing-startup-growth')}, ${amount('marketing-business-pro')} and ${amount('marketing-enterprise-growth')} a month.`,
  },
  {
    question: 'Is my Google Ads spend included in your fee?',
    answer: `No. Our fee is ${amount('google-ads-starter')}, ${amount('google-ads-growth')} or ${amount('google-ads-enterprise')} a month for managing the campaigns, depending on the package. The ad spend is paid to Google directly. Advertising spend in the Business Pro retainer is also separate and paid by you.`,
  },
  {
    question: 'Should I start with SEO or Google Ads?',
    answer: `They do different jobs. Google Ads management is ${amount('google-ads-starter')} a month for Starter, and the ad spend is paid to Google on top. SEO is ${amount('seo-essential')} a month for Essential and has no cost per click, but it builds over months. If you need visitors soon, start with Google Ads. If you can wait, SEO is the one to build.`,
  },
  {
    question: 'Can I buy more than one service?',
    answer:
      'Yes. Each service has its own monthly price. The three retainers (Startup Growth, Business Pro and Enterprise Growth) put several services into one monthly fee. The service bundles page lists what each one includes.',
  },
  {
    question: 'Do you work with businesses outside Pretoria?',
    answer:
      'Yes. If you are elsewhere in South Africa, we work with you by video call. In Pretoria, Centurion and Pretoria East you can also meet us at the studio in Waterkloof Glen. Anything on site elsewhere is by arrangement, with the travel costed and agreed first.',
  },
  {
    question: 'Do I need a website before I start?',
    answer: `For SEO, Google Ads and email marketing, yes. They send people to a page on your own website, so that page has to exist. Business website design starts at ${amount('website')}, and a landing page built for one campaign starts at ${amount('ads-landing-page')}.`,
  },
];

/*
  Service node for the hub. It points at the one LocalBusiness node the root
  layout publishes (by @id) instead of carrying a copy of it, and takes
  areaServed from business.ts so the coverage wording lives in one place.
  Offers are the monthly packages, with prices read from the catalogue.
*/
function offerCatalog(name: string, ids: string[]) {
  return {
    '@type': 'OfferCatalog',
    name,
    itemListElement: ids.map((id) => {
      const item = priceItem(id);
      if (item.unit !== 'per-month' || item.amount === null) {
        throw new Error(`digital-marketing-services-pretoria: "${id}" is no longer a monthly package with an amount`);
      }
      return {
        '@type': 'Offer',
        name: item.name,
        url: `${BUSINESS.url}${item.url}`,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: item.amount,
          priceCurrency: CURRENCY,
          unitCode: 'MON',
          unitText: 'month',
        },
      };
    }),
  };
}

function serviceSchema(): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}#service`,
    name: 'Digital marketing',
    serviceType: 'Digital marketing',
    description:
      'Digital marketing packages from WL CreationX: SEO, Google Ads management, email marketing and social media packages, billed monthly, plus three monthly retainers.',
    url: PAGE_URL,
    provider: { '@id': `${BUSINESS.url}/#business` },
    areaServed: BUSINESS.areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital marketing packages',
      itemListElement: [
        ...SERVICES.map((service) =>
          offerCatalog(
            service.heading,
            service.tiers.map((tier) => tier.id),
          ),
        ),
        offerCatalog(
          'Monthly retainers',
          RETAINERS.map((retainer) => retainer.id),
        ),
      ],
    },
  });
}

export default function DigitalMarketingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-4 md:p-24">
      {/* The FAQPage JSON-LD and the visible accordion are built from the same FAQS array. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: generateFAQSchema(FAQS) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serviceSchema() }} />
      <div className="z-10 w-full max-w-5xl items-center justify-between text-sm">
        {/* The breadcrumb comes from the site layout; a second one here would duplicate it. */}
        <h1 className="text-4xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#FFC000] to-[#FFB000] mt-8 mb-4">
          Digital Marketing Agency in Pretoria
        </h1>

        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <p className="text-xl text-white/80">
            WL CreationX is a design studio in Waterkloof Glen, Pretoria, founded in {BUSINESS.foundedYear}. We also sell digital
            marketing from a published price list, as monthly packages: SEO from {amount('seo-essential')} a month, Google Ads
            management from {amount('google-ads-starter')}, email marketing from {amount('email-essential')} and social media
            packages from {amount('social-essential')}.
          </p>
          <p className="text-lg text-white/70">
            If you are new to this, our guide to{' '}
            <GuideLink slug="what-is-digital-marketing-south-africa">what digital marketing is</GuideLink> covers the main types and
            where a small business should start.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">Digital marketing services and prices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.heading}
                className="flex flex-col bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-colors"
              >
                <h3 className="text-2xl font-bold text-white mb-2">{service.heading}</h3>
                <p className="text-base text-white/70 mb-4">{service.intro}</p>
                <dl className="mb-4 divide-y divide-white/10 text-base">
                  {service.tiers.map((tier) => (
                    <div key={tier.id} className="flex justify-between gap-4 py-2">
                      <dt className="text-white/80">{tier.label}</dt>
                      <dd className="font-bold text-[#FFD700]">{rand(tier.id)}</dd>
                    </div>
                  ))}
                </dl>
                <p className="font-semibold text-white mb-2">{service.tiers[0].label} includes</p>
                <ul className="list-disc list-inside space-y-1 text-base text-white/70 mb-4">
                  {priceItem(service.tiers[0].id).includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p className="text-base text-white/70 mb-6">{service.note}</p>
                <Link href={service.href} className={`${BUTTON} mt-auto`}>
                  {service.button}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-4 text-[#FFD700]">Monthly retainers</h2>
          <p className="max-w-3xl mx-auto text-center text-lg text-white/80 mb-8">
            A retainer combines services into one monthly fee. There are three.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RETAINERS.map((retainer) => (
              <div
                key={retainer.id}
                className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-colors"
              >
                <h3 className="text-xl font-bold text-white mb-2">{retainer.name}</h3>
                <p className="text-2xl font-bold text-[#FFD700] mb-4">{rand(retainer.id)}</p>
                <p className="font-semibold text-white mb-2">Some of what is included</p>
                <ul className="list-disc list-inside space-y-1 text-base text-white/70">
                  {retainer.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                {retainer.note && <p className="mt-4 text-base text-white/70">{retainer.note}</p>}
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="max-w-3xl mx-auto text-base text-white/70 mb-4">
              The full list for each retainer is on the service bundles page. Ask us about the terms on Business Pro and Enterprise
              Growth.
            </p>
            <Link href="/service-bundles-pretoria" className={BUTTON}>
              See the retainers
            </Link>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-4 text-[#FFD700]">Design work that goes with your marketing</h2>
          <p className="max-w-3xl mx-auto text-center text-lg text-white/80 mb-8">
            Ads and emails need somewhere to send people. The studio designs that part too.
          </p>
          <ul className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 text-lg">
            {DESIGN_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">Questions about digital marketing in Pretoria</h2>
          <FAQAccordion faqs={FAQS} />
        </section>

        <section className="mb-16 text-center">
          <h2 className="text-3xl font-bold mb-4 text-[#FFD700]">Which package fits?</h2>
          <p className="max-w-3xl mx-auto text-lg text-white/80 mb-8">
            Tell us what you sell and who you want to reach, and we will point you to the right one.
          </p>
          <Link href="/get-in-touch-pretoria" className={BUTTON}>
            Get in touch
          </Link>
        </section>
      </div>
    </div>
  );
}
