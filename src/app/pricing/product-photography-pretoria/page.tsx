import Link from 'next/link';
import PackageCard from '@/components/PackageCard';
import FaqSection from '@/components/FaqSection';
import RelatedServices from '@/components/RelatedServices';
import { FAQS, INTRO, PACKAGE_NOTES, PACKAGES, RELATED_SERVICES } from './content';

export default function ProductPhotographyPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-4 text-center">
        <h1 className="font-syne text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#FFC000] to-[#FFB000]">Product Photography Pretoria</h1>
        <p className="text-lg text-neutral-300 max-w-3xl mx-auto">{INTRO}</p>
      </section>
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-[#FFD700] mb-8">Product Photography Packages & Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.name} {...pkg} service="Product photography" />
          ))}
        </div>
        <div className="space-y-4 text-lg text-neutral-300">
          {PACKAGE_NOTES.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <Link href="/get-in-touch-pretoria" className="px-8 py-3 bg-[#FFD700] text-black rounded-full font-bold text-lg hover:bg-[#FFA500] transition">Book a Shoot</Link>
        </div>
      </section>
      {/* Every answer is open. FaqSection writes the one FAQPage JSON-LD node from the same FAQS array. */}
      <FaqSection heading="Product Photography Questions" faqs={FAQS} variant="list" className="max-w-4xl mx-auto px-4 pb-16 [&>h2]:font-space-grotesk" />
      <RelatedServices currentService="Product Photography" services={RELATED_SERVICES} />
      <div className="max-w-4xl mx-auto px-4 pb-12 text-center mt-6 space-y-2">
        <p className="text-neutral-400 text-sm">
          See everything WL CreationX does on the <Link href="/" className="text-[#FFD700] underline underline-offset-2 hover:text-white">homepage</Link>.
        </p>
        <p className="text-neutral-400 text-sm">
          Browse <Link href="/photography-services-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-white">all our photography services in Pretoria</Link>.
        </p>
      </div>
    </div>
  );
}
