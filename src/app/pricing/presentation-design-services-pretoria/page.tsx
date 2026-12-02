import Link from 'next/link';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import FaqSection from '@/components/FaqSection';
import { PRESENTATION_FAQS, PRESENTATION_PACKAGES } from '@/data/faqs/pricing-presentation';

/*
  Server component. The package cards read name, price and what is included from
  pricing.ts, and the FAQ section renders PRESENTATION_FAQS and builds the
  FAQPage JSON-LD from that one array. Nothing on this page is typed twice.

  The service-detail copy below replaces the old keyword-filled text. Every
  claim in it that was not in the catalogue or the terms was dropped, and the
  steps below describe only what the packages list.

  The package cards show the catalogue's "includes" lines, which name the file
  types a client receives (owner decision D12). The copy on this page does not
  repeat them, because hard rule 7 and D2 allow no editable-file promise and no
  file or software names outside the cards. The slide counts are on the cards and
  in the FAQ, so they are not repeated here. The FAQ comes last and is open
  (variant="list"), so every answer is readable without a click.
*/
const PROSE =
  'mx-auto max-w-4xl px-4 py-16 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white';

export default function PresentationDesignServicesPretoria() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Presentation Design Services Pretoria</h1>
        <p className="text-lg text-gray-300 mb-6">
          Presentation design for pitches, board meetings, tenders and conferences. Choose a branded slide
          template for your team, or a full deck designed slide by slide around your content.
        </p>
        <GetInTouchButton className="mx-auto" />
      </section>

      <section aria-labelledby="packages-heading" className="max-w-5xl mx-auto mb-16">
        <h2 id="packages-heading" className="text-2xl font-bold text-yellow-400 mb-8 text-center">
          Packages and prices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRESENTATION_PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.id}
              name={pkg.name}
              price={pkg.price}
              features={pkg.features}
              service="Presentation design"
            />
          ))}
        </div>
      </section>

      <section aria-label="Service Detail" className={PROSE}>
        <h2>How a presentation project runs</h2>
        <p>
          A concept pack gives your team a template to build in. A full deck is designed around one presentation,
          starting from your outline or your existing slides.
        </p>
        <ol>
          <li>Send your outline or existing slides, with your logo, brand colours and fonts.</li>
          <li>We design the template and layouts, or lay your content out slide by slide for a full deck.</li>
          <li>You review in rounds and we make the changes.</li>
          <li>We deliver the final files in the formats your package lists.</li>
        </ol>
        <h2>Choosing a package</h2>
        <p>
          The concept pack suits a team that presents often and builds its own slides. The professional deck
          suits one important presentation, and the executive presentation suits a larger one that needs premium
          design.
        </p>
        <h2>Other price lists</h2>
        <ul>
          <li><Link href="/pricing/investor-relations-material-design-services-pretoria">Investor relations material</Link></li>
          <li><Link href="/pricing/infographic-data-visualization-design-pretoria">Infographic and data visualisation</Link></li>
          <li><Link href="/pricing/interactive-digital-publication-interactive-pdf-design-pretoria">Interactive PDF and digital publications</Link></li>
        </ul>
      </section>

      <FaqSection heading="Presentation design questions" faqs={PRESENTATION_FAQS} variant="list" />
    </div>
  );
}
