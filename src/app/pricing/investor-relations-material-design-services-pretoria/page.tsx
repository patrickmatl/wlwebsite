import Link from 'next/link';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import FaqSection from '@/components/FaqSection';
import {
  INVESTOR_RELATIONS_FAQS,
  INVESTOR_RELATIONS_PACKAGES,
} from '@/data/faqs/pricing-investor-relations';

/*
  Server component. The package cards read name, price and what is included from
  pricing.ts, and the FAQ section renders INVESTOR_RELATIONS_FAQS and builds the
  FAQPage JSON-LD from that one array. Nothing on this page is typed twice.

  Design only: no financial, legal or regulatory advice and no compliance claim.

  The package cards show the catalogue's "includes" lines, which mention a master
  file the client can reuse (owner decision D12). The copy on this page does not
  repeat that wording, because hard rule 7 allows no editable-file promise outside
  the cards. The FAQ comes last and is open (variant="list"), so every answer is
  readable without a click.
*/
const PROSE =
  'mx-auto max-w-4xl px-4 py-16 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white';

export default function InvestorRelationsMaterialDesignServicesPretoria() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
          Investor Relations Material Design Services Pretoria
        </h1>
        <p className="text-lg text-gray-300 mb-6">
          Design for investor decks, results presentations and shareholder reports. You supply the approved figures,
          and we design the layout, charts and tables around them.
        </p>
        <GetInTouchButton className="mx-auto" />
      </section>

      <section aria-labelledby="packages-heading" className="max-w-5xl mx-auto mb-16">
        <h2 id="packages-heading" className="text-2xl font-bold text-yellow-400 mb-8 text-center">
          Packages and prices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INVESTOR_RELATIONS_PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.id}
              name={pkg.name}
              price={pkg.price}
              features={pkg.features}
              service="Investor relations material"
            />
          ))}
        </div>
      </section>

      <section aria-label="Service Detail" className={PROSE}>
        <h2>How an investor relations project runs</h2>
        <ol>
          <li>Receive the approved content and figures from your finance team.</li>
          <li>Build a layout that gives key metrics and the strategy story clear priority.</li>
          <li>Design charts and tables so numbers are easy to compare.</li>
          <li>Revise against feedback from finance, legal or your company secretary, then deliver.</li>
        </ol>
        <h2>Choosing a package</h2>
        <p>
          The investor deck suits a single presentation. The investor relations pack suits a full results
          presentation. The premium shareholder report suits a printed or digital report to shareholders.
        </p>
        <h2>Other price lists</h2>
        <ul>
          <li><Link href="/pricing/annual-report-design-and-print-pretoria">Annual report design and print</Link></li>
          <li><Link href="/pricing/presentation-design-services-pretoria">Presentation design</Link></li>
          <li><Link href="/pricing/infographic-data-visualization-design-pretoria">Infographic and data visualisation</Link></li>
        </ul>
      </section>

      <FaqSection heading="Investor relations questions" faqs={INVESTOR_RELATIONS_FAQS} variant="list" />
    </div>
  );
}
