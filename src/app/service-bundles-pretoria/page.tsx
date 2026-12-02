import Link from 'next/link';
import PackageCard from '@/components/PackageCard';
import FAQAccordion from '@/components/FAQ/FAQAccordion';
import { generateFAQSchema } from '@/lib/schema';
import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from '@/data/business';
import { BRAND_PACKAGES, FAQS, RETAINERS, SINGLE_PARTS } from './content';

// Underlined at rest: gold text next to light grey text is too close in tone for
// colour alone to mark a link.
const LINK = 'text-[#FFD700] underline underline-offset-4 hover:text-[#FFE55C]';

/*
  A server component on purpose. Every price and every list on the page is read
  from the catalogue in pricing.ts, and everything is in the HTML the server
  sends. There is no entrance animation that starts at zero opacity, so no text
  is hidden on first paint.

  The page holds the brand packages and the monthly marketing plans, which
  pricing.ts names it for. Logo, website and maintenance prices live on their
  own pages and are linked, not repeated.
*/
export default function ServiceBundlesPage() {
  // The first FAQ is the answer-first section for startups. It is shown as its
  // own block below the hero, and the rest go to the accordion. The FAQPage
  // JSON-LD is built from all of FAQS, so it holds only what a reader can see.
  const [startupFaq, ...otherFaqs] = FAQS;

  return (
    <div className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: generateFAQSchema(FAQS) }} />

      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFD700]/10 to-transparent opacity-20"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] to-[#FFA500]">
            Brand Packages and Bundles in Pretoria
          </h1>
          <p className="text-xl md:text-2xl mb-6 text-[#FFD700]">Packages and prices for 2027</p>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Brand packages that bring a logo, a website and marketing pieces together at one price,
            plus monthly digital marketing plans. Every price on this page comes from our published
            price list.
          </p>
        </div>
      </section>

      {/* Startup brand package: the question first, the answer straight after it */}
      <section id="startup-brand-package" className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-zinc-900 to-black p-8 rounded-lg border border-[#FFD700]/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#FFD700]">{startupFaq.question}</h2>
          <p className="text-lg text-gray-200 mb-6">{startupFaq.answer}</p>
          <p className="text-gray-300 mb-8">
            The Professional and Enterprise packages are compared in the{' '}
            <a href="#brand-packages" className={LINK}>
              brand packages
            </a>{' '}
            below. If you only need a logo, see{' '}
            <Link href="/logo-design-pretoria" className={LINK}>
              logo design
            </Link>
            , and for a fuller identity see our{' '}
            <Link href="/branding-solutions-pretoria" className={LINK}>
              brand identity packages
            </Link>
            . Not sure what a brand identity should cover? Our guide explains{' '}
            <Link href="/creative-industry-blog-pretoria/what-a-brand-identity-includes" className={LINK}>
              what a brand identity includes
            </Link>
            . Starting a business? Read{' '}
            <Link href="/creative-industry-blog-pretoria/startup-brand-identity-south-africa" className={LINK}>
              what a startup should buy first
            </Link>
            .
          </p>
          <Link
            href="/get-in-touch-pretoria"
            className="inline-block px-8 py-3 bg-[#FFD700] text-black font-bold rounded-lg hover:bg-[#FFA500] transition-colors duration-300"
          >
            Ask About the Startup Brand Package
          </Link>
        </div>
      </section>

      {/* Complete Brand Packages */}
      <section id="brand-packages" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#FFD700]">Brand Packages</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Printing is quoted separately, because its price moves with quantity, size, stock and
              finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {BRAND_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.name} {...pkg} service="Service bundle" />
            ))}
          </div>
        </div>
      </section>

      {/* Digital marketing retainers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#FFD700]">Monthly Digital Marketing Plans</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Each plan lists the work it covers. The{' '}
              <Link href="/digital-marketing-services-pretoria" className={LINK}>
                digital marketing page
              </Link>{' '}
              has the separate SEO, advertising, email and social media design prices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {RETAINERS.map((pkg) => (
              <PackageCard key={pkg.name} {...pkg} service="Service bundle" />
            ))}
          </div>
        </div>
      </section>

      {/* One part of the work: each has its own page and price list */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#FFD700]">Need Only One Part of the Work?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              You can buy one part on its own. These three have their own pages and published prices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SINGLE_PARTS.map((part) => (
              <div
                key={part.href}
                className="bg-zinc-900/50 rounded-xl p-8 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-colors"
              >
                <h3 className="text-2xl font-bold mb-3 text-white">{part.title}</h3>
                <p className="text-gray-300 mb-6">{part.body}</p>
                <Link href={part.href} className={LINK}>
                  {part.linkLabel} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFD700] text-center">
            Questions About Our Packages
          </h2>
          <FAQAccordion faqs={otherFaqs} />
        </div>
      </section>

      {/* The studio */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-zinc-900 to-black p-8 rounded-lg border border-[#FFD700]/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#FFD700] text-center">
            A Graphic Design Studio in Waterkloof Glen, Pretoria
          </h2>
          <p className="text-gray-300 mb-6 text-center">
            We are at {FULL_ADDRESS}, open {OPENING_HOURS_TEXT} and closed on Sundays. Meetings at the
            studio are by arrangement. Call or send a message to book a time. We work with clients
            elsewhere in South Africa remotely.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-[#FFD700] mb-2">{BUSINESS.foundedYear}</p>
              <p className="text-sm text-gray-300">In Business Since</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#FFD700] mb-2">Pretoria</p>
              <p className="text-sm text-gray-300">One Studio, in Waterkloof Glen</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#FFD700] mb-2">Remote</p>
              <p className="text-sm text-gray-300">For Clients Elsewhere in South Africa</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-zinc-900 to-black p-12 rounded-lg border border-[#FFD700]/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#FFD700]">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-8 text-lg">Tell us what you need and we will send a quote.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-in-touch-pretoria"
              className="inline-block px-8 py-3 bg-[#FFD700] text-black font-bold rounded-lg hover:bg-[#FFA500] transition-colors"
            >
              Get a Quote
            </Link>
            <Link
              href="/project-showcase-pretoria"
              className="inline-block px-8 py-3 border-2 border-[#FFD700] text-[#FFD700] font-bold rounded-lg hover:bg-[#FFD700] hover:text-black transition-colors"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Terms */}
      <div className="max-w-3xl mx-auto px-4 pb-16 text-center text-sm text-gray-400">
        <p>
          Prices are in South African rand and come from our published price list. Your written quote
          confirms the scope and price for your project.
        </p>
      </div>
    </div>
  );
}
