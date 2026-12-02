import Link from 'next/link';
import type { Metadata } from 'next';
import { AREA_PAGES, ANNUAL_REPORT_AREAS, IN_PERSON_AREAS, REMOTE_AREAS, WEB_DESIGN_AREAS } from '@/data/area-pages';
import { BUSINESS } from '@/data/business';
import FaqSection from '@/components/FaqSection';
import { areaCardCopy, IN_PERSON_LABEL, REMOTE_LABEL, SERVICE_AREAS_FAQS } from '@/data/faqs/service-areas';

// 160 characters or fewer, so the search result does not cut it off.
const DESCRIPTION =
  'Graphic design, branding and web design from one Pretoria studio: in person in the Pretoria metro, and by video call and email across South Africa.';

export const metadata: Metadata = {
  title: 'Areas We Serve | Graphic Design South Africa',
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://wlcreationx.co.za/service-areas-pretoria',
  },
  openGraph: {
    title: 'Service Areas | Graphic Design Across South Africa | WL CreationX',
    description: DESCRIPTION,
    url: 'https://wlcreationx.co.za/service-areas-pretoria',
    siteName: 'WL CreationX',
    locale: 'en_ZA',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
};

// Coverage labels. "In person" means the Pretoria metro only (Centurion and
// Pretoria East count as Pretoria). Every other place is remote by default, and
// on-site work there is by arrangement with travel costed and agreed first, so no
// card says "on-site" for a place outside the metro. The labels live in
// src/data/faqs/service-areas.ts so the FAQ and the cards use the same words.
const inPerson = (province: string) => `${province} · ${IN_PERSON_LABEL}`;
const remote = (province: string) => `${province} · ${REMOTE_LABEL}`;

// href is the page that actually serves the area. Pretoria is the homepage,
// the Gauteng areas have their own landing pages (src/data/area-pages.ts).
// Remote cities and annual report pages are listed from the same data below.
const handWritten = [
  {
    id: 'pretoria',
    href: '/',
    name: 'Pretoria',
    badge: IN_PERSON_LABEL,
    description: `Our only studio, in ${BUSINESS.address.building}, ${BUSINESS.address.suburb}. Client meetings in person are held here.`,
    image: '/images/pretoria.jpg',
  },
  {
    id: 'pretoria-east',
    href: '/graphic-design-pretoria-east',
    name: 'Pretoria East & Menlyn',
    badge: IN_PERSON_LABEL,
    description: 'Lynnwood, Brooklyn, Garsfontein, Faerie Glen and Menlyn, close to the studio.',
    image: '/images/pretoria.jpg',
  },
  {
    id: 'centurion',
    href: '/graphic-design-centurion',
    name: 'Centurion',
    badge: IN_PERSON_LABEL,
    description:
      'Corporate identities, tender documents, vehicle branding and packaging for Centurion businesses, with meetings at the Pretoria studio.',
    image: '/images/pretoria.jpg',
  },
  {
    id: 'midrand',
    href: '/graphic-design-midrand',
    name: 'Midrand',
    badge: REMOTE_LABEL,
    description:
      'Exhibition and event branding for businesses near Gallagher and Kyalami, presentations and websites for head offices.',
    image: '/images/johannesburg.jpg',
  },
  {
    id: 'johannesburg',
    href: '/graphic-design-johannesburg',
    name: 'Johannesburg & Sandton',
    badge: REMOTE_LABEL,
    description:
      'Annual and ESG reports, investor presentations and brand identity for Sandton, Rosebank and the northern suburbs.',
    image: '/images/johannesburg.jpg',
  },
];

// An area that has a hand-written card above is not listed a second time further down.
const hasHandWrittenCard = (slug: string) => handWritten.some((h) => h.href === `/${slug}`);

// Any in-person area without a hand-written card above gets one from its page data.
// Card text for area pages goes through areaCardCopy, which swaps in wording that
// follows the coverage and ownership rules where an area page's own description
// does not (see src/data/faqs/service-areas.ts).
const serviceAreas = [
  ...handWritten,
  ...IN_PERSON_AREAS.filter((a) => !hasHandWrittenCard(a.slug)).map((a) => ({
    id: a.slug,
    href: `/${a.slug}`,
    name: a.placeName,
    badge: IN_PERSON_LABEL,
    description: areaCardCopy(a),
    image: '/images/johannesburg.jpg',
  })),
];

// Midrand and Johannesburg have a hand-written card above, so only the other remote cities are listed here.
const remoteCities = REMOTE_AREAS.filter((a) => !hasHandWrittenCard(a.slug));

// All nine provinces. `towns` are smaller places we work with remotely; they get
// no pages of their own (search demand is too small), so they are named here only.
const PROVINCES: { name: string; towns: string }[] = [
  { name: 'Gauteng', towns: 'Pretoria, Johannesburg, Sandton, Centurion, Midrand, Kempton Park, Boksburg, Benoni, Germiston, Vereeniging and Vanderbijlpark' },
  { name: 'Western Cape', towns: 'Cape Town, Stellenbosch, Paarl, George, Knysna and Worcester' },
  { name: 'KwaZulu-Natal', towns: 'Durban, Umhlanga, Ballito, Pietermaritzburg, Richards Bay and Newcastle' },
  { name: 'Eastern Cape', towns: 'Gqeberha (Port Elizabeth), East London, Mthatha and Jeffreys Bay' },
  { name: 'Free State', towns: 'Bloemfontein, Welkom and Bethlehem' },
  { name: 'Limpopo', towns: 'Polokwane, Tzaneen, Mokopane and Thohoyandou' },
  { name: 'Mpumalanga', towns: 'Mbombela (Nelspruit), eMalahleni (Witbank), Secunda and Middelburg' },
  { name: 'North West', towns: 'Rustenburg, Potchefstroom, Klerksdorp, Mahikeng and Brits' },
  { name: 'Northern Cape', towns: 'Kimberley and Upington' },
];

const cardCls =
  'block rounded-lg border border-[#FFD700]/20 bg-zinc-900/50 p-5 hover:border-[#FFD700]/60 transition-colors';

export default function ServiceAreasPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold font-syne mb-4 text-[#FFD700]">
          Areas We Serve
        </h1>
        <p className="text-gray-300 max-w-3xl mb-10">
          WL CreationX operates from a single studio in Waterkloof Glen, Pretoria. We meet
          clients in person in the Pretoria metro, which includes Centurion and Pretoria East,
          and deliver graphic design, branding, web design and marketing projects remotely to
          businesses everywhere else in South Africa.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {serviceAreas.map((area) => (
            <Link
              href={area.href}
              key={area.id}
              className="group block rounded-lg border border-[#FFD700]/20 bg-zinc-900/50 p-6 hover:border-[#FFD700]/60 transition-colors"
            >
              {/* The old card laid this text over a title-card photo that already had the place name
                  printed on it, so the two collided. Text only reads cleanly and needs no image. */}
              <span className="inline-block text-xs uppercase tracking-wider text-[#FFD700] mb-2">
                {area.badge}
              </span>
              <h2 className="text-2xl font-bold font-syne mb-2">{area.name}</h2>
              <p className="text-gray-200 text-sm">{area.description}</p>
            </Link>
          ))}
        </div>
        <section className="mt-16">
          <h2 className="text-3xl font-bold font-syne text-[#FFD700] mb-3">
            Major cities we serve remotely
          </h2>
          <p className="text-gray-300 max-w-3xl mb-8">
            We have no offices outside Pretoria. Clients in these cities work with us by video
            call and email, and printed work is couriered or sent to a printer near you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {remoteCities.map((a) => (
              <Link key={a.slug} href={`/${a.slug}`} className={cardCls}>
                <span className="text-xs uppercase tracking-wider text-[#FFD700]">{remote(a.province)}</span>
                <h3 className="text-xl font-bold font-syne mt-1 mb-2">{a.placeName}</h3>
                <p className="text-gray-300 text-sm">{areaCardCopy(a)}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold font-syne text-[#FFD700] mb-3">
            Web design by city
          </h2>
          <p className="text-gray-300 max-w-3xl mb-8">
            Business websites, catalogue sites and online shops at published page-count prices,
            built from our Pretoria studio. Meet us at the studio by arrangement, or work with us
            by video call.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Link href="/web-design-pretoria" className={cardCls}>
              <span className="text-xs uppercase tracking-wider text-[#FFD700]">{inPerson('Gauteng')}</span>
              <h3 className="text-xl font-bold font-syne mt-1 mb-2">Web design in Pretoria</h3>
              <p className="text-gray-300 text-sm">How we design and build websites from the Waterkloof Glen studio.</p>
            </Link>
            <Link href="/pricing/website-design-pretoria" className={cardCls}>
              <span className="text-xs uppercase tracking-wider text-[#FFD700]">{inPerson('Gauteng')}</span>
              <h3 className="text-xl font-bold font-syne mt-1 mb-2">Website design prices</h3>
              <p className="text-gray-300 text-sm">Website design packages with published prices.</p>
            </Link>
            {WEB_DESIGN_AREAS.map((a) => (
              <Link key={a.slug} href={`/${a.slug}`} className={cardCls}>
                <span className="text-xs uppercase tracking-wider text-[#FFD700]">
                  {a.coverage === 'in-person' ? inPerson(a.province) : remote(a.province)}
                </span>
                <h3 className="text-xl font-bold font-syne mt-1 mb-2">{a.placeName}</h3>
                <p className="text-gray-300 text-sm">{areaCardCopy(a)}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold font-syne text-[#FFD700] mb-3">
            Annual report design by city
          </h2>
          <p className="text-gray-300 max-w-3xl mb-8">
            Annual, integrated and ESG reports for listed companies, public entities and
            non-profits, typeset and print-managed from our Pretoria studio.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Link href="/pricing/annual-report-design-and-print-pretoria" className={cardCls}>
              <span className="text-xs uppercase tracking-wider text-[#FFD700]">{inPerson('Gauteng')}</span>
              <h3 className="text-xl font-bold font-syne mt-1 mb-2">Pretoria</h3>
              <p className="text-gray-300 text-sm">Annual report design and print, with published prices.</p>
            </Link>
            {ANNUAL_REPORT_AREAS.map((a) => (
              <Link key={a.slug} href={`/${a.slug}`} className={cardCls}>
                <span className="text-xs uppercase tracking-wider text-[#FFD700]">
                  {a.coverage === 'in-person' ? inPerson(a.province) : remote(a.province)}
                </span>
                <h3 className="text-xl font-bold font-syne mt-1 mb-2">{a.placeName}</h3>
                <p className="text-gray-300 text-sm">{areaCardCopy(a)}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold font-syne text-[#FFD700] mb-3">
            All nine provinces
          </h2>
          <p className="text-gray-300 max-w-3xl mb-8">
            We serve every province from our Pretoria studio. You can meet us in person at the
            studio by arrangement; everywhere else we work by video call and email. Larger cities
            have their own pages below, and the smaller towns listed are served the same way.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROVINCES.map((prov) => {
              const pages = AREA_PAGES.filter((a) => a.province === prov.name);
              return (
                <div key={prov.name} className={cardCls}>
                  <h3 className="text-xl font-bold font-syne mb-2">{prov.name}</h3>
                  <p className="text-gray-300 text-sm mb-3">{prov.towns}.</p>
                  <ul className="space-y-1 text-sm">
                    {pages.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/${a.slug}`} className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">
                          {a.linkLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-12 rounded-lg border border-[#FFD700]/20 bg-zinc-900/50 p-6 max-w-3xl">
          <h2 className="text-xl font-bold font-syne text-[#FFD700] mb-2">
            One Studio, Remote Everywhere Else
          </h2>
          <p className="text-gray-300 text-sm">
            We do not have offices in other cities. Every project is run from our Pretoria
            studio: in person in the Pretoria metro, and remotely everywhere else.{' '}
            <Link href="/get-in-touch-pretoria" className="text-[#FFD700] underline underline-offset-4">
              Get in touch
            </Link>{' '}
            to discuss how we can work with your team.
          </p>
        </div>

        <div className="mt-12 max-w-3xl space-y-8 text-gray-300">
          <section>
            <h2 className="text-2xl font-bold font-syne text-[#FFD700] mb-3">
              Meeting us in person in Pretoria
            </h2>
            <p className="text-sm leading-relaxed mb-3">
              Anything that benefits from being in the room can happen at our studio in
              Waterkloof Glen: the first briefing on a brand or a report, and the sign-off
              meeting where a printed proof gets looked at under proper light rather than on a
              screen. Everything in between runs over email and shared files.
            </p>
            <p className="text-sm leading-relaxed">
              In person means the Pretoria metro: Pretoria and the eastern suburbs, such as
              Waterkloof, Lynnwood, Menlyn, Brooklyn, Hatfield, Silver Lakes and Arcadia, and
              Centurion. Clients elsewhere in Gauteng, including Midrand, Sandton and
              Johannesburg, work with us the same way as clients in other provinces: by video
              call and email. They can also meet us at the studio by arrangement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-syne text-[#FFD700] mb-3">
              How remote projects actually run
            </h2>
            <p className="text-sm leading-relaxed mb-3">
              For clients outside Pretoria, the work stays the same and only the meetings
              change. We take the brief on a video call, concepts arrive as PDFs you can
              comment on directly, and the two rounds of changes built into the quoted price
              happen the same way. One designer stays on your project from the brief through to
              handover, so you are never re-explaining it to someone new.
            </p>
            <p className="text-sm leading-relaxed">
              Print is the one part worth planning for. We buy printing in from trade printers
              rather than running presses ourselves, so a job for a Cape Town or Durban client
              can either be produced in Gauteng and couriered, or the print-ready files can go
              to a printer local to you. Whichever suits the job, printing is quoted
              separately, and we say so up front rather than quietly adding freight to the
              quote.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-syne text-[#FFD700] mb-3">
              Where our studio is
            </h2>
            <p className="text-sm leading-relaxed">
              We have one studio, in Waterkloof Glen, and it is the address on every quote and
              invoice we issue. We do not have an office or a phone number in another city. If
              a job needs someone on site in another province, we tell you up front: on-site
              work outside the Pretoria metro is by arrangement, and travel is costed and
              agreed with you first.
            </p>
          </section>
        </div>

        {/* variant="list": the answers sit open in the page, not collapsed (this domain has a hidden-text history). */}
        <FaqSection
          heading="Questions about where we work"
          faqs={SERVICE_AREAS_FAQS}
          variant="list"
          className="mt-16 max-w-3xl"
        />
      </div>
    </div>
  );
}
