import Link from 'next/link';
import { FaCheck } from 'react-icons/fa';
import CaseStudies from '@/components/CaseStudies';
import GetInTouchButton from '@/components/GetInTouchButton';
import GetStartedButton from '@/components/GetStartedButton';
import RelatedServices from '@/components/RelatedServices';
import VisitStudio from '@/components/VisitStudio';
import { generateFAQSchema } from '@/lib/schema';
import {
  ADD_ONS,
  FAQS,
  FIT,
  GUIDES,
  H1,
  INCLUDED_IN_PRICE,
  INTRO,
  LANDING_PAGE_LINK,
  LANDING_PAGE_NOTE,
  ON_THIS_PAGE,
  PACKAGES,
  PAID_SEPARATELY,
  PAYMENT_PARAGRAPH,
  PILLAR_DESIGN_OR_DEVELOPMENT,
  PILLAR_OWNERSHIP,
  PILLAR_PATH,
  PILLAR_PROCESS,
  PRICE_FACTORS,
  PRICING_HUB_PATH,
  RELATED_SERVICES,
  SUBLINE,
  serviceJsonLd,
  type PackageCard,
} from './content';

/*
  Server component. There is no client state here and no motion wrapper, so
  every word is in the first HTML and nothing starts at zero opacity. The only
  client pieces are the enquiry buttons and the related-services cards.

  The breadcrumb comes from the site layout; a second one here would duplicate it.
*/

const linkClass = 'text-[#FFD700] underline underline-offset-2 hover:no-underline';
const h2Class = 'font-syne text-3xl font-bold text-[#FFD700] scroll-mt-28';

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start text-gray-300">
          <FaCheck className="text-[#FFD700] mr-2 mt-1 flex-shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PackageCardView({ pkg }: { pkg: PackageCard }) {
  return (
    <div className="flex flex-col rounded-lg border border-[#FFD700]/20 bg-zinc-900 p-8 transition-all hover:border-[#FFD700]/40">
      <h3 className="text-2xl font-bold text-[#FFD700] mb-2">{pkg.name}</h3>
      <p className="text-3xl font-bold">{pkg.price}</p>
      {pkg.note && <p className="mt-2 text-sm text-neutral-400">{pkg.note}</p>}
      {pkg.link && (
        <p className="mt-1 text-sm">
          <Link href={pkg.link.href} className={linkClass}>
            {pkg.link.text}
          </Link>
        </p>
      )}
      <div className="my-6 flex-1">
        <FeatureList items={pkg.features} />
      </div>
      {/* The visible label is short. GetStartedButton adds the package name to the accessible name
          ("Get started: 3 Page Custom Website"), so five buttons on one page are told apart in a list of buttons. */}
      <GetStartedButton
        packageName={pkg.name}
        packagePrice={pkg.price}
        service="Website design"
        label="Get started"
        className="w-full text-center"
      />
    </div>
  );
}

export default function WebsiteDesignPricePage() {
  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Structured data: one FAQPage built from the visible FAQ below, and one Service. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: generateFAQSchema(FAQS) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd()) }} />

      {/* Header */}
      <header className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] to-[#FFA500]">
          {H1}
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">{SUBLINE}</p>
        <div className="max-w-3xl mx-auto mt-6 space-y-4 text-left sm:text-center text-neutral-300 leading-relaxed">
          <p>{INTRO}</p>
          <p>
            Our{' '}
            <Link href={PILLAR_PATH} className={linkClass}>
              web design in Pretoria
            </Link>{' '}
            page explains how a project runs and who holds the domain and the logins.
          </p>
        </div>
        <nav aria-label="On this page" className="max-w-3xl mx-auto mt-8">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {ON_THIS_PAGE.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={linkClass}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Packages */}
      <section className="max-w-7xl mx-auto mb-16" aria-labelledby="packages-heading">
        <h2 id="packages-heading" className={`${h2Class} text-center mb-3`}>
          Website packages and prices
        </h2>
        <p className="text-neutral-300 text-center max-w-3xl mx-auto mb-10">
          Each button sends us an enquiry about the package on its card.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <PackageCardView key={pkg.name} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* Add-ons and other web services */}
      <section className="max-w-7xl mx-auto" aria-labelledby="addons-heading">
        <h2 id="addons-heading" className="font-syne text-2xl font-bold text-[#FFD700] text-center mb-8 scroll-mt-28">
          Add-ons and other web services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ADD_ONS.map((addOn) => (
            <div key={addOn.name} className="flex flex-col rounded-lg border border-[#FFD700]/20 bg-zinc-900 p-6">
              <h3 className="text-xl font-bold text-[#FFD700] mb-2">{addOn.name}</h3>
              <p className="text-2xl font-bold">{addOn.price}</p>
              {addOn.note && <p className="mt-2 text-sm text-neutral-400">{addOn.note}</p>}
              <div className="mt-4 flex-1">
                <FeatureList items={addOn.features} />
              </div>
              {addOn.link && (
                <p className="mt-4 text-sm">
                  <Link href={addOn.link.href} className={linkClass}>
                    {addOn.link.text}
                  </Link>
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* What is in the price and what is not. The id is kept for links from the web design page. */}
      <section className="max-w-5xl mx-auto py-16" aria-labelledby="included-heading">
        <h2 id="included-heading" className={`${h2Class} mb-4`}>
          What is in every quoted price
        </h2>
        <p className="text-neutral-300 leading-relaxed mb-8 max-w-3xl">
          The first list applies to every website we quote. The second list is what the price leaves out, with a price
          where we publish one.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-[#FFD700]/20 bg-zinc-900 p-6">
            <h3 className="font-syne text-xl font-bold text-white mb-4">In the quoted price</h3>
            <FeatureList items={INCLUDED_IN_PRICE} />
          </div>
          <div className="rounded-lg border border-white/10 bg-zinc-900 p-6">
            <h3 className="font-syne text-xl font-bold text-white mb-4">Paid separately</h3>
            <ul className="list-disc pl-5 space-y-3 text-gray-300">
              {PAID_SEPARATELY.map(({ text, link }) => (
                <li key={text}>
                  {text}
                  {link && (
                    <span className="mt-1 block text-sm">
                      <Link href={link.href} className={linkClass}>
                        {link.text}
                      </Link>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-neutral-300 leading-relaxed">
          Our web design page explains{' '}
          <Link href={PILLAR_OWNERSHIP} className={linkClass}>
            who holds the domain, hosting and logins
          </Link>{' '}
          once the site is live.
        </p>
      </section>

      {/* What changes the price */}
      <section className="max-w-5xl mx-auto py-12 text-neutral-300 leading-relaxed" aria-labelledby="price-factors-heading">
        <h2 id="price-factors-heading" className={`${h2Class} mb-4`}>
          What changes the price
        </h2>
        <ul className="list-disc pl-6 space-y-3">
          {PRICE_FACTORS.map((factor) => (
            <li key={factor}>{factor}</li>
          ))}
        </ul>
      </section>

      {/* Which package suits which business */}
      <section className="max-w-5xl mx-auto py-12" aria-labelledby="fit-heading">
        <h2 id="fit-heading" className={`${h2Class} mb-6`}>
          Which package suits which business
        </h2>
        <div className="overflow-x-auto">
          <table aria-labelledby="fit-heading" className="w-full min-w-[36rem] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#FFD700]/30">
                <th scope="col" className="py-3 pr-6 font-syne text-white">
                  Your business
                </th>
                <th scope="col" className="py-3 pr-6 font-syne text-white">
                  Look at
                </th>
                <th scope="col" className="py-3 font-syne text-white">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {FIT.map((row) => (
                <tr key={row.business} className="border-b border-white/10 align-top">
                  <td className="py-3 pr-6 text-neutral-300">{row.business}</td>
                  <td className="py-3 pr-6 text-white">{row.look}</td>
                  <td className="py-3 text-white">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-neutral-300 leading-relaxed">
          {LANDING_PAGE_NOTE} See the{' '}
          <Link href={LANDING_PAGE_LINK.href} className={linkClass}>
            {LANDING_PAGE_LINK.text}
          </Link>{' '}
          for what it includes. If you are unsure which of these your project needs, our web design page explains the
          difference between{' '}
          <Link href={PILLAR_DESIGN_OR_DEVELOPMENT} className={linkClass}>
            web design and web development
          </Link>
          .
        </p>
      </section>

      {/* How a project starts and how payment works */}
      <section className="max-w-5xl mx-auto py-12 text-neutral-300 leading-relaxed" aria-labelledby="payment-heading">
        <h2 id="payment-heading" className={`${h2Class} mb-4`}>
          How a project starts and how you pay
        </h2>
        <p className="mb-4">
          Every project starts with a brief and a sitemap, which is the list of pages and how they link together. The
          sitemap fixes the package and the price before any design work begins. The rest of the process is on our web
          design page:{' '}
          <Link href={PILLAR_PROCESS} className={linkClass}>
            how a website project runs
          </Link>
          .
        </p>
        <p>{PAYMENT_PARAGRAPH}</p>
      </section>

      {/* Case studies: renders nothing until real projects are added to src/data/case-studies.ts */}
      <CaseStudies service="web" heading="Recent website projects" />

      {/* FAQ: the visible questions and the FAQPage JSON-LD above come from the same array. */}
      <section className="py-20 bg-neutral-800" aria-labelledby="faq-heading">
        <div className="max-w-4xl mx-auto px-4">
          <h2 id="faq-heading" className="font-syne text-3xl font-bold text-white text-center mb-12 scroll-mt-28">
            Questions about website prices
          </h2>
          <div className="space-y-6">
            {FAQS.map((faq) => (
              <div key={faq.question} className="bg-neutral-900 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-neutral-300 leading-relaxed">{faq.answer}</p>
                {faq.link && (
                  <p className="mt-3">
                    <Link href={faq.link.href} className={linkClass}>
                      {faq.link.text}
                    </Link>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Further reading */}
      <section className="max-w-5xl mx-auto py-16" aria-labelledby="reading-heading">
        <h2 id="reading-heading" className="font-syne text-2xl font-bold text-[#FFD700] mb-4">
          Further reading
        </h2>
        <ul className="space-y-3 text-neutral-300">
          <li>
            <Link href={PILLAR_PATH} className={linkClass}>
              Web design in Pretoria
            </Link>
            : how the studio works, from brief to handover.
          </li>
          <li>
            <Link href={PRICING_HUB_PATH} className={linkClass}>
              All WL CreationX price lists
            </Link>
          </li>
          {GUIDES.map((guide) => (
            <li key={guide.href}>
              <Link href={guide.href} className={linkClass}>
                {guide.text}
              </Link>
            </li>
          ))}
          <li>
            Need a logo or a full brand identity before the website? See our{' '}
            <Link href="/logo-design-pretoria" className={linkClass}>
              logo design service in Pretoria
            </Link>{' '}
            or our{' '}
            <Link href="/branding-solutions-pretoria" className={linkClass}>
              branding solutions
            </Link>
            .
          </li>
        </ul>
      </section>

      {/* Related Services */}
      <RelatedServices currentService="Website Design" services={RELATED_SERVICES} />

      {/* Where the studio is. The map is a card until the visitor asks for it, so Google's frame never
          costs this page its load time. */}
      <section className="max-w-4xl mx-auto py-12">
        <VisitStudio variant="compact" />
      </section>

      {/* Closing call to action */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Get a fixed quote for your website</h2>
          <p className="text-xl text-neutral-300 mb-8">
            Tell us how many pages you need and what the site has to do. We send you a quote, and once you accept it the
            price is fixed for the work described.
          </p>
          <GetInTouchButton variant="primary" text="Get a fixed quote" className="text-lg" />
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-4 text-center mt-6">
        <p className="text-neutral-400 text-sm">
          See our{' '}
          <Link href={PILLAR_PATH} className={linkClass}>
            web design studio in Waterkloof Glen
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
