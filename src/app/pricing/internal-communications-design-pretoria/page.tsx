import Link from 'next/link';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import FaqSection from '@/components/FaqSection';
import { INTERNAL_COMMS_FAQS, INTERNAL_COMMS_PACKAGES } from '@/data/faqs/pricing-internal-comms';

/*
  Server component. The package cards read name, price and what is included from
  pricing.ts, and the FAQ section renders INTERNAL_COMMS_FAQS and builds the
  FAQPage JSON-LD from that one array. Nothing on this page is typed twice.

  The package cards show the catalogue's "includes" lines, which mention
  templates the client can edit (owner decision D12). The copy on this page does
  not repeat that wording, because hard rule 7 allows no editable-file promise
  outside the cards. The FAQ comes last and is open (variant="list"), so every
  answer is readable without a click.
*/
const PROSE =
  'mx-auto max-w-4xl px-4 py-16 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white';

export default function InternalCommunicationsDesignPretoria() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Internal Communications Design Pretoria</h1>
        <p className="text-lg text-gray-300 mb-6">
          Design for the memos, newsletters and campaigns you send to your own staff. Choose a single memo, a staff
          newsletter or a campaign pack.
        </p>
        <GetInTouchButton className="mx-auto" />
      </section>

      <section aria-labelledby="packages-heading" className="max-w-5xl mx-auto mb-16">
        <h2 id="packages-heading" className="text-2xl font-bold text-yellow-400 mb-8 text-center">
          Packages and prices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INTERNAL_COMMS_PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.id}
              name={pkg.name}
              price={pkg.price}
              features={pkg.features}
              service="Internal communications"
            />
          ))}
        </div>
      </section>

      <section aria-label="Service Detail" className={PROSE}>
        <h2>How an internal communications project runs</h2>
        <ol>
          <li>Review what you send today and where it gets ignored or misread.</li>
          <li>Agree a visual system for memos, newsletters and campaigns so every piece looks related.</li>
          <li>Design the first pieces and adjust after your review.</li>
          <li>Hand over the finished pieces.</li>
        </ol>
        <h2>Choosing a package</h2>
        <p>
          The internal memo suits a one-off official notice. The staff newsletter suits a recurring publication. The
          internal communications pack suits a single campaign aimed at staff, and the internal campaign pack suits a
          larger campaign that runs on several channels, such as a policy launch.
        </p>
        <h2>Other price lists</h2>
        <ul>
          <li><Link href="/pricing/event-branding-design-pretoria">Event branding design</Link></li>
          <li><Link href="/pricing/presentation-design-services-pretoria">Presentation design</Link></li>
          <li><Link href="/pricing/interactive-digital-publication-interactive-pdf-design-pretoria">Interactive PDF and digital publications</Link></li>
        </ul>
      </section>

      <FaqSection heading="Internal communications questions" faqs={INTERNAL_COMMS_FAQS} variant="list" />
    </div>
  );
}
