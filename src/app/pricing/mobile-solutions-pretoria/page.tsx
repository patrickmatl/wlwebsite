import Link from 'next/link';
import FaqSection from '@/components/FaqSection';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import RelatedServices from '@/components/RelatedServices';
import { FAQS, INTRO, NATIVE_APPS, PACKAGES, RELATED_SERVICES } from './content';

export default function MobileSolutionsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Mobile Solutions Prices in Pretoria</h1>
        <p className="text-xl text-neutral-300 max-w-3xl mx-auto">{INTRO}</p>
      </section>

      {/* Service Packages */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-[#FFD700] text-center mb-8">Development Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.name} {...pkg} service="Mobile solutions" />
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-[#FFD700] text-center mb-6">Native Apps</h2>
          <div className="space-y-4 text-lg text-neutral-300">
            {NATIVE_APPS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              Read how an app project runs on the{' '}
              <Link href="/mobile-app-development-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-white">
                mobile app development page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* FAQs: every answer is open. FaqSection writes the one FAQPage JSON-LD node from the same FAQS array. */}
      <FaqSection
        heading="Frequently Asked Questions"
        faqs={FAQS}
        variant="list"
        className="max-w-4xl mx-auto px-4 pb-16 [&>h2]:font-space-grotesk [&>h2]:text-2xl [&>h2]:text-center"
      />

      {/* Related Services */}
      <RelatedServices currentService="Mobile Solutions" services={RELATED_SERVICES} />

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Start a Mobile Project</h2>
          <p className="text-xl text-neutral-300 mb-8">
            Tell us what the site or app must do and who will use it.
          </p>
          <GetInTouchButton variant="primary" text="Start Your Project" className="text-lg" />
        </div>
      </section>
    </div>
  );
}
