import PackageCard from '@/components/PackageCard';
import Link from 'next/link';
import RelatedServices from '@/components/RelatedServices';
import { BUSINESS } from '@/data/business';
import { ADD_ONS, FAQS, PACKAGES, RELATED_SERVICES } from './content';

/*
  Prices, inclusions and the FAQ come from ./content, which reads them from
  pricing.ts. Nothing on this page types an amount.
*/
export default function CorporateVideoPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-4 text-center">
        <h1 className="font-syne text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#FFC000] to-[#FFB000]">Corporate Video Production Pretoria</h1>
        <p className="text-lg text-neutral-300 max-w-3xl mx-auto">Corporate video in three packages with published prices: a 1-minute film, a 60–90 second brand film or a 2–3 minute main film. WL CreationX was founded in {BUSINESS.foundedYear} and works from {BUSINESS.address.street}, {BUSINESS.address.suburb}, {BUSINESS.address.city}.</p>
      </section>
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-[#FFD700] mb-8">Corporate Video Packages &amp; Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.name} {...pkg} service="Corporate video" />
          ))}
        </div>
        <h2 className="text-3xl font-bold text-[#FFD700] mb-4">What Is Sold Separately</h2>
        <p className="text-neutral-300 mb-6">These are priced separately from the three packages. The Premium package already includes scripting and interview direction.</p>
        <ul className="divide-y divide-white/10 border-y border-white/10 text-lg">
          {ADD_ONS.map((addOn) => (
            <li key={addOn.label} className="flex items-baseline justify-between gap-4 py-3">
              <span className="text-neutral-200">{addOn.label}</span>
              <span className="font-semibold text-[#FFD700] whitespace-nowrap">{addOn.price}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <Link href="/get-in-touch-pretoria" className="px-8 py-3 bg-[#FFD700] text-black rounded-full font-bold text-lg hover:bg-[#FFA500] transition">Get a Quote</Link>
        </div>
      </section>
      <RelatedServices currentService="Corporate Video Services" services={RELATED_SERVICES} />
      {/* Single FAQPage structured data node, built from the same array the FAQ section below renders */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      })}} />
      {/* Homepage link with a brand anchor: the homepage owns the graphic design company wording */}
      <div className="max-w-4xl mx-auto px-4 text-center mt-6">
        <p className="text-neutral-400 text-sm">
          Learn more about <Link href="/" className="text-[#FFD700] underline underline-offset-2 hover:text-white">WL CreationX</Link> on the homepage.
        </p>
      </div>
      <div className="max-w-4xl mx-auto px-4 text-center mt-6">
        <p className="text-neutral-400 text-sm">
          Browse <Link href="/videography-services-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-white">all our videography services in Pretoria</Link>.
        </p>
      </div>

      <section className="mx-auto max-w-4xl px-4 py-12 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white">
        <h2>Frequently Asked Questions about Corporate Video Pretoria</h2>
        {FAQS.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
