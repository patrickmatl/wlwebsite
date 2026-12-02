import { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from '@/data/business';
import { REVISIONS_SENTENCE } from '@/data/faqs/catalogue';
import { STANDARD_INCLUSIONS } from '@/data/pricing';
import { pageDates } from '@/data/page-meta';
import VisitStudio from '@/components/VisitStudio';

const PAGE_URL = `${BUSINESS.url}/about-graphic-design-company-pretoria`;
const TITLE = `About WL CreationX | Design Studio in Pretoria Since ${BUSINESS.foundedYear}`;
// 2013 is the founding year. The registration year, 2016, appears in the page
// body only and never in a "founded" field or in the description.
const DESCRIPTION = `WL CreationX: design, web, video, photography and marketing from Waterkloof Glen, Pretoria, since ${BUSINESS.foundedYear}. In person in Pretoria, remote across South Africa.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
};

// The days come from the page registry (src/data/page-meta.ts), the same place the sitemap reads. The
// registry has no `published` day for this page (git cannot date it), so the node states dateModified alone.
const dates = pageDates('/about-graphic-design-company-pretoria');

const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About WL CreationX',
  url: PAGE_URL,
  ...(dates?.published ? { datePublished: dates.published } : {}),
  ...(dates ? { dateModified: dates.updated } : {}),
  mainEntity: { '@id': `${BUSINESS.url}/#business` },
};

// Underlined at rest: gold text next to light grey text is too close in tone for
// colour alone to mark a link.
const LINK = 'text-[#FFD700] underline underline-offset-4 hover:text-[#FFE55C]';

/*
  The standard inclusions are the studio's own published wording, read from the
  price list. The line about owning the artwork and about native working files
  is left out here: owner decision D2 allows it verbatim on price and service
  pages only, and this is neither.

  OWNERSHIP finds that line by what it says (who owns what, and the working
  files), not by a single word, so an unrelated new inclusion is never dropped
  by accident. The check below throws if the catalogue is ever reworded so that
  OWNERSHIP no longer finds exactly one line, which keeps the ownership wording
  from showing up here without anyone seeing it. If it throws, read the new
  wording and update OWNERSHIP. Build this route after any edit to
  STANDARD_INCLUSIONS.
*/
const OWNERSHIP = /\byou own\b|\bnative working files\b/i;
const DESIGN_STANDARDS = STANDARD_INCLUSIONS.filter((line) => !OWNERSHIP.test(line)).map(
  // The catalogue joins one line with a dash. A colon keeps the sentence and the page free of dashes.
  (line) => line.replace(/\s+—\s+/g, ': '),
);
if (DESIGN_STANDARDS.length !== STANDARD_INCLUSIONS.length - 1) {
  throw new Error(
    'about-graphic-design-company-pretoria: expected OWNERSHIP to leave exactly one line of STANDARD_INCLUSIONS out. Read the new wording in pricing.ts and update OWNERSHIP in page.tsx.',
  );
}

/*
  There is no milestones timeline. The only milestones the repo can back are 2013
  (founded) and 2016 (registered), and "Who We Are" already says both, so a timeline
  only repeated it. The earlier 2018 "Digital Expansion", 2020 "Remote Evolution" and
  2023 entries had no source. Add a timeline back only with real, dated milestones
  from the owner (owner decisions row 28).
*/

const processSteps = [
  {
    step: '01',
    title: 'The Brief',
    description:
      'We start with a conversation about your business, your audience and what the project must achieve. It happens at the studio in Waterkloof Glen by arrangement, or over a call.',
  },
  {
    step: '02',
    title: 'Written Quote',
    description:
      'You receive a written quote with a fixed price and a defined scope before any work begins. A 50% deposit books the job into our schedule.',
  },
  {
    step: '03',
    title: 'Concepts',
    description:
      'We present the first concepts, drafts or cuts for you to review. For a logo, the package you pick sets how many concepts you see first.',
  },
  {
    step: '04',
    title: 'Changes',
    description: `You send your feedback and we refine the chosen concept. ${REVISIONS_SENTENCE}`,
  },
  {
    step: '05',
    title: 'Handover',
    description: 'We hand over the final files. The balance of the quoted price is due on handover.',
  },
];

const expertise = [
  {
    title: 'Graphic Design',
    description: 'Logos, print and marketing material designed at the Pretoria studio, with published prices.',
    href: '/pricing/graphic-design-pretoria',
  },
  {
    title: 'Branding',
    description: 'Brand identity packages that bring the logo, colours, fonts and stationery together.',
    href: '/branding-solutions-pretoria',
  },
  {
    title: 'Web Design',
    description: 'Custom websites for businesses, with published prices by page count.',
    href: '/web-design-pretoria',
  },
  {
    title: 'Videography',
    description: 'Corporate video, event coverage and brand films, filmed in Pretoria and Centurion. Footage you already have can be edited and graded remotely.',
    href: '/videography-services-pretoria',
  },
  {
    title: 'Photography',
    description: 'Product, corporate team and event photography for businesses in Pretoria and Centurion.',
    href: '/photography-services-pretoria',
  },
  {
    title: 'Digital Marketing',
    description: 'SEO, Google Ads, email marketing and social media design, with published monthly prices.',
    href: '/digital-marketing-services-pretoria',
  },
];

const facts = [
  { label: 'In business since', value: String(BUSINESS.foundedYear) },
  { label: 'Studio', value: FULL_ADDRESS },
  { label: 'Hours', value: `${OPENING_HOURS_TEXT}, Sunday closed` },
  { label: 'Studio visits', value: 'By arrangement' },
  { label: 'Phone', value: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phoneE164}` },
  { label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />

      {/* Hero Section. No photograph yet: the studio has not supplied one. */}
      <section className="relative py-28 md:py-36 flex items-center justify-center bg-gradient-to-b from-zinc-900 via-black to-black">
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#FFD700]">About WL CreationX</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            A design studio in Waterkloof Glen, Pretoria, in business since {BUSINESS.foundedYear}
          </p>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center text-[#FFD700]">Who We Are</h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                WL CreationX started in {BUSINESS.foundedYear} as a small creative venture serving local
                businesses and was formally registered in {BUSINESS.registeredYear}. Today the studio
                works from {BUSINESS.address.building} in {BUSINESS.address.suburb}, Pretoria.
              </p>
              <p className="text-lg leading-relaxed">
                That is our only office. Meetings at the studio are by arrangement. Call or send a
                message to book a time. If you are elsewhere in South Africa, you can work with us remotely. If a
                job needs us on site outside Pretoria, we arrange it with you first and agree the
                travel cost before anything is booked.
              </p>
              <p className="text-lg leading-relaxed">
                Design, web, video, photography and digital marketing are all offered by the one studio,
                and each service has its own published prices.
              </p>
            </div>
            <div className="p-6 bg-zinc-900/50 border border-[#FFD700]/20 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-[#FFD700]">The Studio at a Glance</h3>
              <dl className="space-y-4">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-sm uppercase tracking-wide text-gray-400">{fact.label}</dt>
                    <dd className="text-lg">
                      {fact.href ? (
                        <a href={fact.href} className={LINK}>
                          {fact.value}
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href={BUSINESS.sameAs[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 text-[#FFD700] font-bold underline underline-offset-4 hover:text-[#FFE55C]"
              >
                See the studio on Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 bg-zinc-900">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-4xl font-bold mb-4 text-center text-[#FFD700]">How We Work</h2>
          <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-12">
            This is how a design project runs. Video and photography packages list what they include on
            their own pages.
          </p>
          <div className="space-y-6">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="flex flex-col md:flex-row gap-6 items-start p-6 bg-zinc-900/50 border border-[#FFD700]/20 rounded-lg"
              >
                <div className="md:w-20 shrink-0">
                  <span className="text-3xl font-bold text-[#FFD700]">{step.step}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-300">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-4 text-center text-[#FFD700]">What We Do</h2>
          <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-12">
            One studio, with prices published for each service. The full list of services and prices
            is on the{' '}
            <Link href="/pricing" className={LINK}>
              pricing page
            </Link>
            .
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {expertise.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="block p-6 bg-zinc-900/50 border border-[#FFD700]/20 rounded-lg hover:border-[#FFD700]/60 transition-colors"
              >
                <h3 className="text-2xl font-bold mb-4 text-[#FFD700]">{service.title}</h3>
                <p className="text-gray-300 mb-4">{service.description}</p>
                <span className="text-[#FFD700] font-bold">Learn more &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What every design project includes */}
      <section className="py-20 bg-zinc-900">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="text-4xl font-bold mb-4 text-center text-[#FFD700]">What Every Design Project Includes</h2>
          <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-10">
            This is how we work on every design project.
          </p>
          <ul className="space-y-4">
            {DESIGN_STANDARDS.map((standard) => (
              <li
                key={standard}
                className="p-5 bg-zinc-900/50 border border-[#FFD700]/20 rounded-lg text-gray-200"
              >
                {standard}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Where the studio is. The map is a card until the visitor asks for it, so Google's frame never
          costs this page its load time. */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <VisitStudio variant="compact" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-[#FFD700]">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8">
            Tell us what you need and we will reply with a quote. Book a time at the studio in
            Waterkloof Glen, or work with us remotely from anywhere in South Africa.
          </p>
          <Link
            href="/get-in-touch-pretoria"
            className="inline-block bg-[#FFD700] text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#FFE55C] transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
