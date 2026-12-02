import Link from 'next/link';
import PackageCard from '@/components/PackageCard';
import FAQAccordion from '@/components/FAQ/FAQAccordion';
import RelatedServices from '@/components/RelatedServices';
import GetInTouchButton from '@/components/GetInTouchButton';
import { generateFAQSchema } from '@/lib/schema';
import { BUSINESS } from '@/data/business';
import { ADD_ONS, FAQS, PACKAGES, PROCESS, RELATED_SERVICES, SERVICES, SERVICE_JSON_LD } from './content';

// Underlined at rest: gold text next to light grey text is too close in tone for
// colour alone to mark a link.
const LINK = 'text-[#FFD700] underline underline-offset-4 hover:text-[#FFE55C]';

/*
  A server component on purpose. Everything on the page, the FAQ answers and
  every card included, is in the HTML the server sends. There is no entrance
  animation that starts at zero opacity, so no text is hidden on first paint.
*/
export default function PhotographyServicesPretoria() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* The FAQPage JSON-LD and the visible accordion are built from the same FAQS array. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: generateFAQSchema(FAQS) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }} />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        <h1 className="font-syne text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#FFC000] to-[#FFB000]">
          Photography in Pretoria
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-neutral-300 leading-relaxed mb-4">
          WL CreationX shoots product, corporate team, event and property photography for businesses
          in Pretoria and Centurion. The same studio designs the{' '}
          <Link href="/branding-solutions-pretoria" className={LINK}>
            brand identities
          </Link>
          ,{' '}
          <Link href="/web-design-pretoria" className={LINK}>
            websites
          </Link>{' '}
          and{' '}
          <Link href="/pricing/packaging-design-pretoria" className={LINK}>
            packaging
          </Link>{' '}
          the photographs end up in.
        </p>
        <p className="max-w-3xl mx-auto text-base text-neutral-400 leading-relaxed mb-8">
          Prices for product, team and event shoots are published below.
        </p>
        <div className="flex justify-center">
          <GetInTouchButton text="Get a Photography Quote" />
        </div>
      </section>

      {/* What we shoot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-syne text-3xl font-bold text-[#FFD700] text-center mb-12">
          Photography Services We Offer in Pretoria
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-all"
            >
              <h3 className="font-syne text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-sm text-neutral-300 leading-relaxed">{s.body}</p>
              {s.href && s.linkLabel && (
                <Link href={s.href} className={`inline-block mt-4 text-sm ${LINK}`}>
                  {s.linkLabel} &rarr;
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-syne text-3xl font-bold text-[#FFD700] text-center mb-4">
          Photography Packages &amp; Pricing
        </h2>
        <p className="max-w-3xl mx-auto text-center text-neutral-400 mb-12">
          Published prices in South African rand.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.name} {...pkg} service="Photography" />
          ))}
        </div>
        <p className="text-center text-neutral-400 mt-10">
          For what drives the price of a shoot, read our guide to{' '}
          <Link href="/creative-industry-blog-pretoria/business-photography-cost-pretoria" className={LINK}>
            what a commercial photographer costs in Pretoria
          </Link>
          .
        </p>
      </section>

      {/* Add-ons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-syne text-3xl font-bold text-[#FFD700] text-center mb-12">
          Add-Ons &amp; Additional Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ADD_ONS.map((a) => (
            <div
              key={a.name}
              className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-colors"
            >
              <h3 className="font-syne text-lg font-bold text-white mb-1">{a.name}</h3>
              <p className="text-[#FFD700] font-bold mb-2">{a.price}</p>
              <p className="text-sm text-neutral-400">{a.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-syne text-3xl font-bold text-[#FFD700] text-center mb-12">
          How a Photo Shoot Runs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS.map((p) => (
            <div key={p.step} className="bg-zinc-900/50 rounded-xl p-6 border border-[#FFD700]/20">
              <span className="font-syne text-3xl font-bold text-[#FFD700]/40">{p.step}</span>
              <h3 className="font-syne text-lg font-bold text-white mt-2 mb-2">{p.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Areas served */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-syne text-3xl font-bold text-[#FFD700] text-center mb-6">
          Where We Shoot
        </h2>
        <p className="text-neutral-300 leading-relaxed mb-4">
          Our studio is at {BUSINESS.address.street} in {BUSINESS.address.suburb}, Pretoria. We shoot
          on location in Pretoria and Centurion with no extra travel charge.
        </p>
        <p className="text-neutral-300 leading-relaxed">
          Elsewhere in South Africa an on-site shoot is by arrangement. We cost and agree the travel
          with you before anything is booked. If you are not in Pretoria, we can retouch photographs
          you already have, remotely.
        </p>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-syne text-3xl font-bold text-[#FFD700] text-center mb-12">
          Photography Questions
        </h2>
        <FAQAccordion faqs={FAQS} />
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="font-syne text-3xl font-bold text-[#FFD700] mb-4">
          Ready to Book a Shoot?
        </h2>
        <p className="text-neutral-300 mb-8">
          Tell us what you need photographed and where the images will be used, and we will send a
          quote.
        </p>
        <div className="flex justify-center">
          <GetInTouchButton text="Get a Photography Quote" />
        </div>
      </section>

      <RelatedServices currentService="Photography" services={RELATED_SERVICES} />
    </div>
  );
}
