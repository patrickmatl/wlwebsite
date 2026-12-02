import Link from 'next/link';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import FaqSection from '@/components/FaqSection';
import { INTERACTIVE_PDF_FAQS, INTERACTIVE_PDF_PACKAGES } from '@/data/faqs/pricing-interactive-pdf';

/*
  Server component. The package cards read name, price and what is included from
  pricing.ts, and the FAQ section renders INTERACTIVE_PDF_FAQS and builds the
  FAQPage JSON-LD from that one array. Nothing on this page is typed twice.

  Say each point once. The cards and the FAQ carry the page counts and what each
  package includes, so the copy below does not repeat them. The FAQ comes last and
  is open (variant="list"), so every answer is readable without a click.
*/
const PROSE =
  'mx-auto max-w-4xl px-4 py-16 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white';

export default function InteractiveDigitalPublicationInteractivePdfDesignPretoria() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
          Interactive Digital Publication &amp; Interactive PDF Design Pretoria
        </h1>
        <p className="text-lg text-gray-300 mb-6">
          Interactive PDFs and digital publications with working navigation, internal links and a clickable contents
          page, so readers can jump to what they need instead of scrolling through a flat file.
        </p>
        <GetInTouchButton className="mx-auto" />
      </section>

      <section aria-labelledby="packages-heading" className="max-w-5xl mx-auto mb-16">
        <h2 id="packages-heading" className="text-2xl font-bold text-yellow-400 mb-8 text-center">
          Packages and prices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INTERACTIVE_PDF_PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.id}
              name={pkg.name}
              price={pkg.price}
              features={pkg.features}
              service="Interactive digital publication"
            />
          ))}
        </div>
      </section>

      <section aria-label="Service Detail" className={PROSE}>
        <h2>How an interactive PDF project runs</h2>
        <ol>
          <li>Review the source document and decide what readers should be able to click.</li>
          <li>Design the layout with navigation and tap targets built in from the start.</li>
          <li>Add links, contents and any embedded elements, then test them.</li>
          <li>Check file size and how it opens on desktop and mobile before delivery.</li>
        </ol>
        <h2>Choosing a package</h2>
        <p>
          The starter suits a brochure or a short report. The interactive digital publication suits a longer document
          with a clickable contents page. The enterprise publication is for the longest documents, and for any that
          go beyond links and navigation.
        </p>
        <h2>Other price lists</h2>
        <ul>
          <li><Link href="/pricing/annual-report-design-and-print-pretoria">Annual report design and print</Link></li>
          <li><Link href="/pricing/presentation-design-services-pretoria">Presentation design</Link></li>
          <li><Link href="/pricing/internal-communications-design-pretoria">Internal communications design</Link></li>
        </ul>
      </section>

      <FaqSection heading="Interactive PDF questions" faqs={INTERACTIVE_PDF_FAQS} variant="list" />
    </div>
  );
}
