import Link from 'next/link';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import FaqSection from '@/components/FaqSection';
import { ESG_REPORT_FAQS, ESG_REPORT_PACKAGES } from '@/data/faqs/pricing-esg-report';

/*
  Server component. The package cards read name, price and what is included from
  pricing.ts, and the FAQ section renders ESG_REPORT_FAQS and builds the FAQPage
  JSON-LD from that one array. Nothing on this page is typed twice.

  Design only: no claim that a report meets a reporting framework or a listing
  rule, and no assurance or verification service.

  Say each point once. The cards say what each report includes, the steps below
  say how a project runs, and the FAQ answers the rest, including what to have
  ready. The FAQ comes last and is open (variant="list"), so every answer is
  readable without a click.
*/
const PROSE =
  'mx-auto max-w-4xl px-4 py-16 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white';

export default function SustainabilityESGReportDesignServicesPretoria() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
          Sustainability &amp; ESG Report Design Services Pretoria
        </h1>
        <p className="text-lg text-gray-300 mb-6">
          Design for sustainability and ESG reports: layout, charts and infographics that make environmental, social
          and governance data easy to find and compare. You supply the content and figures, and we design them.
        </p>
        <GetInTouchButton className="mx-auto" />
      </section>

      <section aria-labelledby="packages-heading" className="max-w-5xl mx-auto mb-16">
        <h2 id="packages-heading" className="text-2xl font-bold text-yellow-400 mb-8 text-center">
          Packages and prices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ESG_REPORT_PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.id}
              name={pkg.name}
              price={pkg.price}
              features={pkg.features}
              service="Sustainability and ESG report design"
            />
          ))}
        </div>
      </section>

      <section aria-label="Service Detail" className={PROSE}>
        <h2>How an ESG report project runs</h2>
        <ol>
          <li>Review the structure of your content and the framework you report against.</li>
          <li>Plan the layout around data-heavy pages, case stories and an index table.</li>
          <li>Design charts and metric panels with consistent units and year-on-year comparison.</li>
          <li>Review with your sustainability and assurance teams, then finalise for print and digital.</li>
        </ol>
        <h2>Standalone or integrated</h2>
        <p>
          Basic ESG report design suits a concise standalone report. The sustainability or ESG report suits a fuller
          standalone publication. The integrated annual and ESG report combines financial and sustainability reporting
          in one document, which needs the most planning around structure.
        </p>
        <h2>Other price lists</h2>
        <ul>
          <li><Link href="/pricing/annual-report-design-and-print-pretoria">Annual report design and print</Link></li>
          <li><Link href="/pricing/investor-relations-material-design-services-pretoria">Investor relations material</Link></li>
          <li><Link href="/pricing/infographic-data-visualization-design-pretoria">Infographic and data visualisation</Link></li>
        </ul>
      </section>

      <FaqSection heading="Sustainability and ESG report questions" faqs={ESG_REPORT_FAQS} variant="list" />
    </div>
  );
}
