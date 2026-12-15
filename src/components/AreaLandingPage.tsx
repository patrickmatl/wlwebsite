import Link from 'next/link';
import type { Metadata } from 'next';
import { BUSINESS, FULL_ADDRESS } from '@/data/business';
import { findPriceItem, formatPrice, type PriceItem, type PriceUnit } from '@/data/pricing';
import { pageDates } from '@/data/page-meta';
import { GoogleRatingBadge } from '@/components/GoogleReviews';
import {
  AREA_PAGES,
  ANNUAL_REPORT_AREAS,
  IN_PERSON_AREAS,
  REMOTE_AREAS,
  WEB_DESIGN_AREAS,
  type AreaPage,
} from '@/data/area-pages';

/**
 * Landing page for one area the studio serves, in person or remotely.
 *
 * Read src/data/area-pages.ts before touching this. Almost every word on these
 * pages comes from that area's own entry. The component supplies layout, real
 * prices from pricing.ts and the studio's real address, nothing more. If you
 * add a sentence here that renders the same on every area page, you are
 * rebuilding the templated doorway pages this domain was penalised for.
 */

const SITE = BUSINESS.url;

// Kinds of page that print the catalogue's "two rounds of changes built into the quoted price" under
// the service cards: design projects (STANDARD_INCLUSIONS in pricing.ts). The web design area pages
// say it in their own process step, as the web price page and the pillar do, so this line is not
// printed twice there. Video, editing and app pages make no statement about rounds of changes.
const DESIGN_PROJECT_KINDS = new Set<AreaPage['kind']>(['graphic-design', 'annual-report', 'company-profile']);

// Page copy may contain [label](/path) links. The schema gets the plain text.
const MD_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const plainText = (t: string) => t.replace(MD_LINK, '$1');

export function areaMetadata(area: AreaPage): Metadata {
  const url = `${SITE}/${area.slug}`;
  return {
    title: { absolute: area.metaTitle },
    description: area.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: area.metaTitle,
      description: area.metaDescription,
      url,
      siteName: BUSINESS.name,
      locale: 'en_ZA',
      type: 'website',
      images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: area.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: area.metaTitle,
      description: area.metaDescription,
      images: ['/images/og-image.jpg'],
    },
  };
}

// What each price is "per", in markup. The card says "R650 per page" or "From R8,980", so the Offer
// says the same: a "from" price is a minimum (minPrice), never a flat price, and a per-unit price
// names its unit. Only a fixed price is a plain price.
const UNIT_TEXT: Partial<Record<PriceUnit, string>> = {
  'per-month': 'month',
  'per-page': 'page',
  'per-image': 'image',
  'per-word': 'word',
  'per-hour': 'hour',
  'per-minute': 'minute',
  'per-unit': 'item',
};

/** pricing.ts groups digits with a no-break space (en-ZA). Every other page writes R3,230, so this does too. */
const commaPrice = (p: PriceItem) => formatPrice(p).replace(/[\u00a0\u202f]/g, ',');

function offerFor(p: PriceItem) {
  const base = { '@type': 'Offer', name: p.name, priceCurrency: 'ZAR', url: `${SITE}${p.url}` };
  if (p.unit === 'from') {
    return { ...base, priceSpecification: { '@type': 'PriceSpecification', minPrice: p.amount, priceCurrency: 'ZAR' } };
  }
  const unitText = UNIT_TEXT[p.unit];
  if (unitText) {
    return {
      ...base,
      priceSpecification: { '@type': 'UnitPriceSpecification', price: p.amount, priceCurrency: 'ZAR', unitText },
    };
  }
  return { ...base, price: p.amount };
}

function areaJsonLd(area: AreaPage) {
  const url = `${SITE}/${area.slug}`;
  // The days come from the page registry (src/data/page-meta.ts), the same place the sitemap reads.
  // `published` is optional there, and an undefined value is dropped when the node is written.
  const dates = pageDates(`/${area.slug}`);
  const offers = area.services
    .map((s) => (s.priceId ? findPriceItem(s.priceId) : undefined))
    .filter((p): p is NonNullable<typeof p> => Boolean(p && p.amount !== null))
    .map(offerFor);

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: area.metaTitle,
      description: area.metaDescription,
      inLanguage: 'en-ZA',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${url}#service` },
      ...(dates ? { datePublished: dates.published, dateModified: dates.updated } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: area.h1,
      serviceType:
        area.serviceType ??
        (area.kind === 'annual-report'
          ? 'Annual report design'
          : area.kind === 'web-design'
            ? 'Web design'
            : area.kind === 'company-profile'
              ? 'Company profile design'
              : area.kind === 'book-layout'
                ? 'Book layout and typesetting'
                : area.kind === 'editing'
                  ? 'Copy editing and proofreading'
                  : area.kind === 'video-editing'
                    ? 'Video editing and post production'
                    : 'Graphic design'),
      description: area.metaDescription,
      // The provider is the one real studio. There is no office in this area
      // and the schema must not imply one.
      provider: { '@id': `${SITE}/#business` },
      areaServed: {
        '@type': 'Place',
        name: area.placeName,
        containedInPlace: { '@type': 'AdministrativeArea', name: `${area.province}, South Africa` },
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `Design services for ${area.placeName}`,
        itemListElement: offers,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: area.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
      })),
    },
  ];
}

/**
 * Every service the studio sells, with the page that serves a city that has no page of its own for it.
 * The city hub group on each area page lists the city's own pages first, then these for the rest, so a
 * reader in any city can reach every service in one click. It is a list of links, not copy: the words
 * on each area page stay its own.
 */
const SERVICE_DIRECTORY: { kinds: string[]; slugPrefix?: string; href: string; label: string }[] = [
  { kinds: ['graphic-design'], href: '/pricing/graphic-design-pretoria', label: 'Graphic design' },
  { kinds: ['web-design'], href: '/web-design-pretoria', label: 'Web design' },
  { kinds: [], href: '/logo-design-pretoria', label: 'Logo design' },
  { kinds: [], href: '/branding-solutions-pretoria', label: 'Branding and brand identity' },
  { kinds: [], href: '/company-profile-design-pretoria', label: 'Company profile design' },
  { kinds: ['annual-report'], href: '/pricing/annual-report-design-and-print-pretoria', label: 'Annual report design' },
  { kinds: [], href: '/pricing/presentation-design-services-pretoria', label: 'Presentation design' },
  { kinds: [], href: '/pricing/print-design-pretoria', label: 'Print and marketing material design' },
  { kinds: [], href: '/pricing/packaging-design-pretoria', label: 'Packaging design' },
  { kinds: [], slugPrefix: 'signage-design-', href: '/signage-design-pretoria', label: 'Signage design' },
  { kinds: [], slugPrefix: 'wedding-', href: '/wedding-and-event-invitation-design-pretoria', label: 'Wedding and event invitations' },
  { kinds: [], href: '/pricing/ecommerce-pretoria', label: 'Online shops' },
  { kinds: [], slugPrefix: 'mobile-app-development-', href: '/mobile-app-development-pretoria', label: 'Mobile app development' },
  { kinds: [], href: '/digital-marketing-services-pretoria', label: 'Digital marketing' },
  { kinds: [], href: '/pricing/seo-pretoria', label: 'SEO' },
  { kinds: [], href: '/pricing/social-media-pretoria', label: 'Social media management' },
  { kinds: ['video-editing'], href: '/video-editing-services-pretoria', label: 'Video editing' },
  { kinds: [], href: '/videography-services-pretoria', label: 'Videography' },
  { kinds: [], href: '/photography-services-pretoria', label: 'Photography' },
  { kinds: ['book-layout'], href: '/book-layout-design-pretoria', label: 'Book layout' },
  { kinds: ['editing'], href: '/manuscript-editing-and-proofreading-pretoria', label: 'Manuscript editing and proofreading' },
];

/** The "everything we do for this city" links: the city's own pages, then the studio page for every other service. */
export function cityHubLinks(area: AreaPage): { href: string; label: string }[] {
  const own = AREA_PAGES.filter((a) => a.placeName === area.placeName && a.slug !== area.slug);
  const covered = (d: (typeof SERVICE_DIRECTORY)[number]) =>
    [area, ...own].some((a) => d.kinds.includes(a.kind) || (d.slugPrefix !== undefined && a.slug.startsWith(d.slugPrefix)));
  return [
    ...own.map((a) => ({ href: `/${a.slug}`, label: a.linkLabel })),
    ...SERVICE_DIRECTORY.filter((d) => !covered(d)).map((d) => ({ href: d.href, label: d.label })),
  ];
}

const linkCls = 'text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]';

/** Renders text, turning [label](/path) into links. */
function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  MD_LINK.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = MD_LINK.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    parts.push(
      href.startsWith('/') ? (
        <Link key={m.index} href={href} className={linkCls}>{m[1]}</Link>
      ) : (
        <a key={m.index} href={href} className={linkCls}>{m[1]}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export default function AreaLandingPage({ area }: { area: AreaPage }) {
  const notThis = (a: AreaPage) => a.slug !== area.slug;
  // The matching page for the same city in the other service, if one exists.
  const sibling = (area.kind === 'annual-report' ? [...IN_PERSON_AREAS, ...REMOTE_AREAS] : ANNUAL_REPORT_AREAS).find(
    (a) => a.placeName === area.placeName,
  );
  // The graphic design page and the web design page for the same city, if any.
  const graphicSibling = [...IN_PERSON_AREAS, ...REMOTE_AREAS].find((a) => a.placeName === area.placeName);
  const webSibling = WEB_DESIGN_AREAS.find((a) => a.placeName === area.placeName);
  // A page sits under "Areas we cover in person" only when the studio really works there in person (rule 4), and under the
  // remote heading otherwise. The web design page for the same city goes in whichever list its own coverage says, never both.
  const publishing = AREA_PAGES.filter((a) => a.kind === 'book-layout' || a.kind === 'editing');
  const videoEditing = AREA_PAGES.filter((a) => a.kind === 'video-editing');
  const designServices = AREA_PAGES.filter((a) => a.kind === 'design-service');
  const linkGroups: { heading: string; links: { href: string; label: string }[] }[] =
    area.kind === 'design-service'
      ? [
          {
            heading: 'More design and app services',
            links: [
              ...designServices.filter(notThis).map((a) => ({ href: `/${a.slug}`, label: a.linkLabel })),
              { href: '/pricing/graphic-design-pretoria', label: 'Graphic design prices' },
              { href: '/pricing/mobile-solutions-pretoria', label: 'Mobile solutions pricing' },
              { href: '/service-areas-pretoria', label: 'All service areas' },
            ],
          },
        ]
      : area.kind === 'video-editing'
      ? [
          {
            heading: 'Video editing in other cities',
            links: [
              ...videoEditing.filter(notThis).map((a) => ({ href: `/${a.slug}`, label: a.linkLabel })),
              { href: '/videography-services-pretoria', label: 'Videography services' },
              { href: '/pricing/corporate-video-pretoria', label: 'Corporate video prices' },
              { href: '/pricing/social-media-pretoria', label: 'Social media prices' },
              { href: '/service-areas-pretoria', label: 'All service areas' },
            ],
          },
        ]
      : area.kind === 'book-layout' || area.kind === 'editing'
      ? [
          {
            heading: 'Book layout and editing',
            links: [
              ...publishing.filter(notThis).map((a) => ({ href: `/${a.slug}`, label: a.linkLabel })),
              { href: '/pricing/copy-editing-services-pretoria-johannesburg', label: 'Copy editing prices' },
              { href: '/pricing/print-design-pretoria', label: 'Print design prices' },
              { href: '/service-areas-pretoria', label: 'All service areas' },
            ],
          },
        ]
      : area.kind === 'company-profile'
      ? [
          {
            heading: 'More design services',
            links: [
              { href: '/pricing/graphic-design-pretoria', label: 'Graphic design prices in Pretoria' },
              { href: '/branding-solutions-pretoria', label: 'Brand identity packages' },
              { href: '/web-design-pretoria', label: 'Web design in Pretoria' },
              { href: '/service-areas-pretoria', label: 'All service areas' },
            ],
          },
        ]
      : area.kind === 'web-design'
      ? [
          {
            heading: 'Web design in other cities',
            links: [
              { href: '/web-design-pretoria', label: 'Web design in Pretoria' },
              { href: '/pricing/website-design-pretoria', label: 'Website design prices' },
              ...WEB_DESIGN_AREAS.filter(notThis).map((a) => ({ href: `/${a.slug}`, label: a.linkLabel })),
              ...(graphicSibling ? [{ href: `/${graphicSibling.slug}`, label: graphicSibling.linkLabel }] : []),
              { href: '/service-areas-pretoria', label: 'All service areas' },
            ],
          },
        ]
      : area.kind === 'annual-report'
      ? [
          {
            heading: 'Annual report design in other cities',
            links: [
              { href: '/pricing/annual-report-design-and-print-pretoria', label: 'Annual report design in Pretoria' },
              ...ANNUAL_REPORT_AREAS.filter(notThis).map((a) => ({ href: `/${a.slug}`, label: a.linkLabel })),
              ...(sibling ? [{ href: `/${sibling.slug}`, label: sibling.linkLabel }] : []),
            ],
          },
        ]
      : [
          {
            heading: 'Areas we cover in person',
            links: [
              { href: '/', label: 'Graphic design company in Pretoria' },
              ...IN_PERSON_AREAS.filter(notThis).map((a) => ({ href: `/${a.slug}`, label: a.linkLabel })),
              ...(webSibling?.coverage === 'in-person' ? [{ href: `/${webSibling.slug}`, label: webSibling.linkLabel }] : []),
            ],
          },
          {
            heading: 'Cities we serve remotely',
            links: [
              ...REMOTE_AREAS.filter(notThis).map((a) => ({ href: `/${a.slug}`, label: a.linkLabel })),
              ...(sibling ? [{ href: `/${sibling.slug}`, label: sibling.linkLabel }] : []),
              ...(webSibling && webSibling.coverage !== 'in-person' ? [{ href: `/${webSibling.slug}`, label: webSibling.linkLabel }] : []),
              { href: '/service-areas-pretoria', label: 'All service areas' },
            ],
          },
        ];
  // Every area page outside Pretoria doubles as its city's hub: all services, one click away.
  if (area.placeName !== 'Pretoria') {
    const hub = cityHubLinks(area);
    const inHub = new Set(hub.map((l) => l.href));
    for (const g of linkGroups) g.links = g.links.filter((l) => !inHub.has(l.href));
    linkGroups.unshift({ heading: `Everything we do for ${area.placeName} clients`, links: hub });
    for (let i = linkGroups.length - 1; i > 0; i--) if (linkGroups[i].links.length === 0) linkGroups.splice(i, 1);
  }
  const reading =
    area.kind === 'design-service'
      ? [
          { href: '/creative-industry-blog-pretoria/how-to-brief-a-graphic-designer', label: 'How to brief a graphic designer' },
          { href: '/creative-industry-blog-pretoria/graphic-design-services-south-africa-what-they-include', label: 'Graphic design services: what you can buy' },
        ]
      : area.kind === 'video-editing'
      ? [
          { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing cost in South Africa' },
          { href: '/creative-industry-blog-pretoria/social-media-video-editing-guide-south-africa', label: 'Social media video editing guide' },
        ]
      : area.kind === 'book-layout' || area.kind === 'editing'
      ? [
          { href: '/creative-industry-blog-pretoria/self-publishing-in-south-africa-guide', label: 'Self-publishing in South Africa' },
          { href: '/creative-industry-blog-pretoria/book-layout-cost-south-africa', label: 'Book layout cost in South Africa' },
        ]
      : area.kind === 'company-profile'
      ? [
          { href: '/creative-industry-blog-pretoria/what-to-include-in-a-company-profile-south-africa', label: 'What to include in a company profile' },
          { href: '/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026', label: 'What graphic design costs in 2027' },
        ]
      : area.kind === 'web-design'
      ? [
          { href: '/creative-industry-blog-pretoria/website-design-cost-pretoria-2026', label: 'How much a website costs in 2027' },
          { href: '/creative-industry-blog-pretoria/website-project-checklist-south-africa', label: 'What to prepare before a website build' },
        ]
      : area.kind === 'annual-report'
      ? [
          { href: '/pricing/sustainability-esg-report-design-services-pretoria', label: 'Sustainability and ESG report design' },
          { href: '/pricing/investor-relations-material-design-services-pretoria', label: 'Investor relations material' },
        ]
      : [
          { href: '/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026', label: 'What graphic design costs in 2027' },
          {
            href: '/creative-industry-blog-pretoria/how-to-choose-graphic-design-company-pretoria',
            label: 'How to choose a graphic design company',
          },
        ];

  return (
    <div className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areaJsonLd(area)) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#141000] via-black to-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-36 md:pb-24">
          <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700] font-semibold mb-5">
            {area.eyebrow}
          </p>
          <h1 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl leading-tight max-w-4xl">
            {area.h1}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-neutral-300 max-w-3xl leading-relaxed">
            {area.lead}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/get-in-touch-pretoria"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#FFD700] text-black rounded-full font-semibold hover:bg-[#FFE44D] transition-colors"
            >
              {area.ctaLabel}
            </Link>
            <Link
              href="/project-showcase-pretoria"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-white/25 text-white hover:border-[#FFD700] hover:text-[#FFD700] transition-colors"
            >
              See our work
            </Link>
          </div>
          <div className="mt-8">
            <GoogleRatingBadge />
          </div>

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            {area.quickFacts.map((f) => (
              <div key={f.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <dt className="text-xs uppercase tracking-wider text-neutral-400">{f.label}</dt>
                <dd className="mt-1 text-lg font-semibold text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <h2 className="font-syne text-3xl md:text-4xl font-bold mb-6">{area.introHeading}</h2>
        <div className="space-y-5 text-neutral-300 text-lg leading-relaxed">
          {area.intro.map((p, i) => (
            <p key={i}><Inline text={p} /></p>
          ))}
        </div>
      </section>

      {/* Services with real prices */}
      <section className="bg-zinc-950 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="font-syne text-3xl md:text-4xl font-bold mb-3">{area.servicesHeading}</h2>
          <p className="text-neutral-300 max-w-3xl mb-10"><Inline text={area.servicesIntro} /></p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {area.services.map((s) => {
              const price = s.priceId ? findPriceItem(s.priceId) : undefined;
              return (
                <article key={s.title} className="rounded-2xl border border-white/10 bg-black p-6 flex flex-col">
                  <h3 className="font-syne text-xl font-bold mb-2">{s.title}</h3>
                  {price && (
                    <p className="text-[#FFD700] font-semibold mb-3">
                      {commaPrice(price)}
                      <span className="text-neutral-400 font-normal"> · {price.name}</span>
                    </p>
                  )}
                  <p className="text-neutral-300 leading-relaxed flex-1"><Inline text={s.body} /></p>
                  {s.href && (
                    <Link href={s.href} className={`${linkCls} mt-4 text-sm font-medium`}>
                      {s.linkLabel}
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
          <p className="mt-8 text-sm text-neutral-400">
            Prices are our published rates in rand.
            {/* The rounds of changes are in the catalogue's standard terms for design projects, so
                they are stated only on those pages. Never add an ownership or file promise here:
                this line renders on every area page. */}
            {DESIGN_PROJECT_KINDS.has(area.kind) ? ' Two rounds of changes are built into the quoted price.' : ''}
            {' '}The full list is on our{' '}
            <Link href="/pricing" className={linkCls}>pricing page</Link>.
          </p>
        </div>
      </section>

      {/* Districts */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <h2 className="font-syne text-3xl md:text-4xl font-bold mb-3">{area.districtsHeading}</h2>
        <p className="text-neutral-300 max-w-3xl mb-10"><Inline text={area.districtsIntro} /></p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {area.districts.map((d) => (
            <div key={d.name} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="font-syne text-lg font-bold text-[#FFD700] mb-1">{d.name}</h3>
              {d.note && <p className="text-neutral-300 text-sm leading-relaxed"><Inline text={d.note} /></p>}
            </div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="bg-zinc-950 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="font-syne text-3xl md:text-4xl font-bold mb-10">{area.industriesHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {area.industries.map((ind) => (
              <div key={ind.name}>
                <h3 className="font-syne text-xl font-bold mb-2">{ind.name}</h3>
                <p className="text-neutral-300 leading-relaxed"><Inline text={ind.body} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra hand-written sections, when an entry has them */}
      {area.extraSections?.map((sec) => (
        <section key={sec.heading} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="font-syne text-3xl md:text-4xl font-bold mb-6">{sec.heading}</h2>
          <div className="space-y-5 text-neutral-300 text-lg leading-relaxed">
            {sec.body.map((para, i) => (
              <p key={i}><Inline text={para} /></p>
            ))}
          </div>
          {sec.bullets && sec.bullets.length > 0 && (
            <ul className="mt-6 list-disc space-y-3 pl-6 text-neutral-300 leading-relaxed">
              {sec.bullets.map((b) => (
                <li key={b}><Inline text={b} /></li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {/* Local work: rendered only when the studio has supplied real projects */}
      {area.localWork.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="font-syne text-3xl md:text-4xl font-bold mb-10">
            Recent work for {area.placeName} clients
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {area.localWork.map((w) => (
              <article key={w.client} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="font-syne text-xl font-bold">{w.client}</h3>
                <p className="text-sm text-[#FFD700] mb-3">{w.what}</p>
                <p className="text-neutral-300 leading-relaxed">{w.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Working together */}
      {area.process.length > 0 && (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <h2 className="font-syne text-3xl md:text-4xl font-bold mb-8">{area.processHeading}</h2>
        <ol className="space-y-6">
          {area.process.map((step, i) => (
            <li key={step.title} className="flex gap-5">
              <span className="flex-none w-10 h-10 rounded-full bg-[#FFD700] text-black font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <h3 className="font-syne text-lg font-bold mb-1">{step.title}</h3>
                <p className="text-neutral-300 leading-relaxed"><Inline text={step.body} /></p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      )}

      {/* FAQ: visible text, matching the FAQPage schema exactly */}
      <section className="bg-zinc-950 border-y border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="font-syne text-3xl md:text-4xl font-bold mb-8">
            {area.faqHeading ?? 'Frequently asked questions'}
          </h2>
          <div className="space-y-6">
            {area.faqs.map((f) => (
              <div key={f.q} className="border-b border-white/10 pb-6">
                <h3 className="font-syne text-lg font-bold mb-2">{f.q}</h3>
                <p className="text-neutral-300 leading-relaxed"><Inline text={f.a} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact + internal links */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="rounded-2xl border border-[#FFD700]/30 bg-[#FFD700]/[0.04] p-8">
          <h2 className="font-syne text-2xl md:text-3xl font-bold mb-4">{area.closingHeading}</h2>
          <p className="text-neutral-300 leading-relaxed mb-6"><Inline text={area.closing} /></p>
          <ul className="space-y-2 text-neutral-200">
            <li>
              Phone / WhatsApp:{' '}
              <a href={`tel:${BUSINESS.phoneE164}`} className={linkCls}>{BUSINESS.phoneDisplay}</a>
            </li>
            <li>
              Email: <a href={`mailto:${BUSINESS.email}`} className={linkCls}>{BUSINESS.email}</a>
            </li>
            <li>Studio: {FULL_ADDRESS}</li>
          </ul>
          <Link
            href="/get-in-touch-pretoria"
            className="mt-6 inline-flex items-center justify-center px-8 py-3.5 bg-[#FFD700] text-black rounded-full font-semibold hover:bg-[#FFE44D] transition-colors"
          >
            {area.ctaLabel}
          </Link>
          {area.relatedLinks && area.relatedLinks.length > 0 && (
            <div className="mt-8">
              <h3 className="font-syne text-lg font-bold mb-3">Related</h3>
              <ul className="space-y-2">
                {area.relatedLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div>
          {linkGroups.map((g) => (
            <div key={g.heading} className="mb-8">
              <h2 className="font-syne text-2xl font-bold mb-4">{g.heading}</h2>
              <ul className="space-y-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <h2 className="font-syne text-2xl font-bold mb-4">Useful reading</h2>
          <ul className="space-y-2">
            {reading.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
