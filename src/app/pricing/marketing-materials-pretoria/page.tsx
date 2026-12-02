import Link from 'next/link';
import FaqSection from '@/components/FaqSection';
import GetInTouchButton from '@/components/GetInTouchButton';
import GetStartedButton from '@/components/GetStartedButton';
import PackageCard from '@/components/PackageCard';
import RelatedServices from '@/components/RelatedServices';
import {
  ADDITIONAL_SERVICES,
  FAQS,
  INCLUDED_IN_EVERY_PROJECT,
  INTRO,
  PACKAGES,
  PRINT_DESIGN_URL,
  RELATED_SERVICES,
} from './content';

export default function MarketingMaterialsPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-4 md:p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between text-sm">
        {/* The breadcrumb comes from the site layout; a second one here would duplicate it. */}
        <h1 className="text-4xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#FFC000] to-[#FFB000] mt-8 mb-4">
          Marketing Materials Prices in Pretoria
        </h1>

        <p className="text-center text-xl mb-12 text-white/80">{INTRO}</p>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">Marketing Materials Packages & Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.name} {...pkg} service="Marketing materials" />
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">Single Items and Printing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ADDITIONAL_SERVICES.map((service) => (
              <div
                key={service.name}
                className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-colors"
              >
                <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                <p className="text-[#FFD700] font-bold mb-2">{service.price}</p>
                <ul className="list-disc list-inside space-y-1 text-white/60">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <GetStartedButton
                  packageName={service.enquiryName}
                  packagePrice={service.price}
                  service="Marketing materials"
                  label="Enquire"
                  className="mt-4 w-full"
                />
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-white/60">
            More single print items are on the{' '}
            <Link href={PRINT_DESIGN_URL} className="text-[#FFD700] underline underline-offset-2 hover:text-white">
              print design price page
            </Link>
            .
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#FFD700]">Included in Every Design Project</h2>
          <div className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 md:p-8">
            <ul className="list-disc list-inside space-y-3 text-white/80">
              {INCLUDED_IN_EVERY_PROJECT.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Every answer is open. FaqSection writes the one FAQPage JSON-LD node from the same FAQS array. */}
        <FaqSection
          heading="Marketing Materials Questions"
          faqs={FAQS}
          variant="list"
          className="mb-16 [&>h2]:font-space-grotesk [&>h2]:text-center"
        />

        <RelatedServices currentService="Marketing Materials" services={RELATED_SERVICES} />

        <div className="text-center mt-12">
          <GetInTouchButton />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center mt-6">
          <p className="text-neutral-400 text-sm">
            See everything WL CreationX does on the <Link href="/" className="text-[#FFD700] underline underline-offset-2 hover:text-white">homepage</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
