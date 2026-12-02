import Image from 'next/image';
import Link from 'next/link';
import GetInTouchButton from '@/components/GetInTouchButton';
import GetStartedButton from '@/components/GetStartedButton';
import PackageCard from '@/components/PackageCard';
import RelatedServices from '@/components/RelatedServices';
import { generateFAQSchema } from '@/lib/schema';
import {
  CLOSING_LEAD,
  EXTRA_ROWS,
  FAQS,
  IDENTITY_LEAD,
  IDENTITY_ROWS,
  INCLUDED_IN_EVERY_PROJECT,
  INTRO,
  INTRO_NOTE,
  LOGO_LEAD,
  LOGO_ROWS,
  PACKAGES,
  PACKAGES_LEAD,
  PORTFOLIO_LOGOS,
  PRINT_LEAD,
  PRINT_ROWS,
  RELATED_SERVICES,
  SERVICE_SCHEMA,
  STATIONERY_LEAD,
  STATIONERY_ROWS,
  STUDIO_LINE,
  SYSTEM_ROWS,
  type PriceRow,
} from './content';

const SERVICE = 'Graphic design';

const linkClass = 'text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]';
const h2Class = 'text-3xl font-bold text-center text-[#FFD700]';
const leadClass = 'text-center text-neutral-300 max-w-3xl mx-auto mb-10';

const JUMP_LINKS: [string, string][] = [
  ['#design-packages', 'Design packages'],
  ['#logo-design', 'Logo design'],
  ['#corporate-identity-packs', 'Corporate identity packs'],
  ['#business-stationery', 'Business stationery'],
  ['#print-and-digital', 'Print and digital'],
  ['#extras-and-printing', 'Extras and printing'],
  ['#included-in-every-project', 'What is included'],
  ['#price-questions', 'Questions'],
];

/** One bordered list of priced items. Every row's price and includes come from pricing.ts. */
function PriceList({ rows }: { rows: PriceRow[] }) {
  return (
    <ul className="divide-y divide-[#FFD700]/10 overflow-hidden rounded-lg border border-[#FFD700]/20 bg-zinc-900/50">
      {rows.map((item) => (
        <li key={item.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold text-white">{item.name}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-400 marker:text-[#FFD700]/70 sm:columns-2 sm:gap-x-8">
              {item.includes.map((line) => (
                <li key={line} className="break-inside-avoid">
                  {line}
                </li>
              ))}
            </ul>
            {item.note ? <p className="mt-2 text-sm text-neutral-400">{item.note}</p> : null}
          </div>
          <div className="flex items-center justify-between gap-4 sm:shrink-0 sm:flex-col sm:items-end sm:gap-2">
            <p className="whitespace-nowrap text-xl font-bold text-[#FFD700]">{item.price}</p>
            {item.enquire === false ? null : (
              <GetStartedButton
                packageName={item.name}
                packagePrice={item.price}
                service={SERVICE}
                label="Enquire"
                variant="outline"
                className="!px-4 !py-2 text-sm"
              />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function GraphicDesignPricesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Both JSON-LD blocks are built from the same data the page renders: FAQS feeds the visible
          FAQ and the FAQPage node, and the Service offers come from the catalogue ids behind the price rows. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: generateFAQSchema(FAQS) }} />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* The breadcrumb comes from the site layout; a second one here would duplicate it. */}
        <header className="mx-auto mb-16 mt-12 max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Graphic Design Prices in Pretoria</h1>
          <p className="mb-4 text-xl text-white/90">{INTRO}</p>
          <p className="text-neutral-400">{INTRO_NOTE}</p>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {JUMP_LINKS.map(([href, label]) => (
              <a key={href} href={href} className={linkClass}>
                {label}
              </a>
            ))}
          </nav>
        </header>

        <section id="design-packages" aria-labelledby="design-packages-heading" className="mb-20 scroll-mt-24">
          <h2 id="design-packages-heading" className={`${h2Class} mb-4`}>
            Design packages
          </h2>
          <p className={leadClass}>{PACKAGES_LEAD}</p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} name={pkg.name} price={pkg.price} features={pkg.features} service={SERVICE} />
            ))}
          </div>
        </section>

        <section id="logo-design" aria-labelledby="logo-design-heading" className="mx-auto mb-20 max-w-4xl scroll-mt-24">
          <h2 id="logo-design-heading" className={`${h2Class} mb-4`}>
            Logo design
          </h2>
          <p className={leadClass}>{LOGO_LEAD}</p>
          <PriceList rows={LOGO_ROWS} />
          <p className="mt-6 text-center text-neutral-300">
            How a logo project runs, and what you receive, is on the{' '}
            <Link href="/logo-design-pretoria" className={linkClass}>
              logo design page
            </Link>
            .
          </p>
        </section>

        {/* Switched off: PORTFOLIO_LOGOS is empty until the owner confirms the work and the permission
            to show it (D6, D7). With an empty list nothing below renders. */}
        {PORTFOLIO_LOGOS.length > 0 ? (
          <section id="logo-portfolio" aria-labelledby="logo-portfolio-heading" className="mb-20 scroll-mt-24">
            <h2 id="logo-portfolio-heading" className={`${h2Class} mb-4`}>
              Logo examples
            </h2>
            <p className={leadClass}>
              The{' '}
              <Link href="/logo-design-pretoria" className={linkClass}>
                logo design page
              </Link>{' '}
              has more, and the{' '}
              <Link href="/project-showcase-pretoria" className={linkClass}>
                project showcase
              </Link>{' '}
              covers packaging as well.
            </p>
            <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {PORTFOLIO_LOGOS.map((logo) => (
                <figure key={logo.src} className="overflow-hidden rounded-lg bg-zinc-900">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    className="h-auto w-full"
                  />
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <section id="corporate-identity-packs" aria-labelledby="corporate-identity-heading" className="mx-auto mb-20 max-w-4xl scroll-mt-24">
          <h2 id="corporate-identity-heading" className={`${h2Class} mb-4`}>
            Corporate identity packs
          </h2>
          <p className={leadClass}>{IDENTITY_LEAD}</p>
          <PriceList rows={IDENTITY_ROWS} />
        </section>

        <section id="business-stationery" aria-labelledby="business-stationery-heading" className="mx-auto mb-20 max-w-4xl scroll-mt-24">
          <h2 id="business-stationery-heading" className={`${h2Class} mb-4`}>
            Business stationery
          </h2>
          <p className={leadClass}>{STATIONERY_LEAD}</p>
          <PriceList rows={STATIONERY_ROWS} />
        </section>

        <section id="print-and-digital" aria-labelledby="print-and-digital-heading" className="mx-auto mb-20 max-w-4xl scroll-mt-24">
          <h2 id="print-and-digital-heading" className={`${h2Class} mb-4`}>
            Print and digital design
          </h2>
          <p className={leadClass}>{PRINT_LEAD}</p>
          <PriceList rows={PRINT_ROWS} />
        </section>

        <section id="brand-guidelines-and-social" aria-labelledby="brand-guidelines-heading" className="mx-auto mb-20 max-w-4xl scroll-mt-24">
          <h2 id="brand-guidelines-heading" className={`${h2Class} mb-10`}>
            Brand guidelines and social media graphics
          </h2>
          <PriceList rows={SYSTEM_ROWS} />
        </section>

        <section id="extras-and-printing" aria-labelledby="extras-heading" className="mx-auto mb-20 max-w-4xl scroll-mt-24">
          <h2 id="extras-heading" className={`${h2Class} mb-10`}>
            Extra rounds and printing
          </h2>
          <PriceList rows={EXTRA_ROWS} />
        </section>

        <section id="included-in-every-project" aria-labelledby="included-heading" className="mx-auto mb-20 max-w-4xl scroll-mt-24">
          <h2 id="included-heading" className={`${h2Class} mb-8`}>
            Included in every design project
          </h2>
          <div className="rounded-xl bg-zinc-900/50 p-6 md:p-8">
            <ul className="list-inside list-disc space-y-3 text-white/80">
              {INCLUDED_IN_EVERY_PROJECT.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="price-questions" aria-labelledby="price-questions-heading" className="mx-auto mb-20 max-w-4xl scroll-mt-24">
          <h2 id="price-questions-heading" className={`${h2Class} mb-8`}>
            Graphic design price questions
          </h2>
          {/* Every answer is printed in full. A closed accordion would add nothing for a few short
              answers, and this domain has had a hidden-text manual action. */}
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.question} className="rounded-lg border border-[#FFD700]/20 bg-zinc-900/50 p-5 sm:p-6">
                <h3 className="text-xl font-semibold text-[#FFD700]">{faq.question}</h3>
                <p className="mt-2 text-neutral-300">{faq.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-neutral-300">
            What moves the price of a job is covered in our{' '}
            <Link href="/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026" className={linkClass}>
              graphic design cost guide
            </Link>
            .
          </p>
        </section>

        <RelatedServices currentService="Graphic Design" services={RELATED_SERVICES} />

        <section aria-labelledby="quote-heading" className="mx-auto mt-20 max-w-3xl text-center">
          <h2 id="quote-heading" className={`${h2Class} mb-4`}>
            Ask for a quote
          </h2>
          <p className="mb-4 text-neutral-300">{CLOSING_LEAD}</p>
          <p className="mb-8 text-neutral-400">{STUDIO_LINE}</p>
          <div className="flex justify-center">
            <GetInTouchButton text="Ask for a quote" />
          </div>
          <p className="mt-8 text-sm text-neutral-400">
            See everything WL CreationX does on the{' '}
            <Link href="/" className={linkClass}>
              homepage
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
