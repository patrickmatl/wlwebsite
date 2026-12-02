import Link from 'next/link';
import FAQAccordion from '@/components/FAQ/FAQAccordion';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import RelatedServices from '@/components/RelatedServices';
import { generateFAQSchema } from '@/lib/schema';
import { ADD_ONS, FAQS, INTRO, PACKAGES, RELATED_SERVICES } from './content';

/*
  A server component with no animation: every price, package line and answer is
  in the first HTML. Prices and lines come from pricing.ts through content.ts.
  The FAQPage JSON-LD and the visible accordion are built from the same FAQS
  array, and this is the only FAQ on the page.
*/
export default function EcommercePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: generateFAQSchema(FAQS) }} />

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">E-Commerce Website Prices in Pretoria</h1>
        <p className="text-xl text-neutral-300 max-w-3xl mx-auto">{INTRO}</p>
      </section>

      {/* Packages */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-[#FFD700] text-center mb-8">Online Shop Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.name} {...pkg} service="E-commerce" />
          ))}
        </div>
        <p className="mt-10 text-center text-neutral-300">
          Looking for a business website instead? See{' '}
          <Link href="/web-design-pretoria" className="text-[#FFD700] hover:underline">
            web design in Pretoria
          </Link>{' '}
          or the{' '}
          <Link href="/pricing/website-design-pretoria" className="text-[#FFD700] hover:underline">
            website design prices
          </Link>
          .
        </p>
      </section>

      {/* Additional Features */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-[#FFD700] text-center mb-8">Additional Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ADD_ONS.map((feature) => (
            <div key={feature.name} className="bg-zinc-900 rounded-lg p-6 border border-[#FFD700]/20">
              <h3 className="text-xl font-bold text-[#FFD700] mb-2">{feature.name}</h3>
              <p className="text-2xl font-bold mb-4">{feature.price}</p>
              <p className="text-neutral-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-[#FFD700] text-center mb-8">Frequently Asked Questions</h2>
        <FAQAccordion faqs={FAQS} />
      </section>

      {/* Related Services */}
      <RelatedServices currentService="E-commerce" services={RELATED_SERVICES} />

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Start an Online Shop</h2>
          <p className="text-xl text-neutral-300 mb-8">
            Tell us what you want to sell online and we will send you a quote.
          </p>
          <GetInTouchButton variant="primary" text="Start Your Project" className="text-lg" />
        </div>
      </section>
    </div>
  );
}
