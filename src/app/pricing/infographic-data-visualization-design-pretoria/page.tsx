import Link from 'next/link';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import FaqSection from '@/components/FaqSection';
import { INFOGRAPHIC_FAQS, INFOGRAPHIC_PACKAGES } from '@/data/faqs/pricing-infographic';

/*
  Server component. The package cards read name, price and what is included from
  pricing.ts, and the FAQ section renders INFOGRAPHIC_FAQS and builds the
  FAQPage JSON-LD from that one array. Nothing on this page is typed twice.

  Say each point once. The cards say what each package includes, the steps below
  say how a project runs, and the FAQ answers the rest, including the difference
  between an infographic and a data visualisation set and what to send. The FAQ
  comes last and is open (variant="list"), so every answer is readable without a
  click.
*/
const PROSE =
  'mx-auto max-w-4xl px-4 py-16 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white';

export default function InfographicDataVisualizationDesignPretoria() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
          Infographic and Data Visualisation Design Pretoria
        </h1>
        <p className="text-lg text-gray-300 mb-6">
          Infographics and data visualisation for reports, marketing material and screens. You send the figures and
          the point you need to make, and we design the graphic that makes it.
        </p>
        <GetInTouchButton className="mx-auto" />
      </section>

      <section aria-labelledby="packages-heading" className="max-w-5xl mx-auto mb-16">
        <h2 id="packages-heading" className="text-2xl font-bold text-yellow-400 mb-8 text-center">
          Packages and prices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INFOGRAPHIC_PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.id}
              name={pkg.name}
              price={pkg.price}
              features={pkg.features}
              service="Infographic and data visualisation"
            />
          ))}
        </div>
      </section>

      <section aria-label="Service Detail" className={PROSE}>
        <h2>How an infographic project runs</h2>
        <ol>
          <li>Agree the single message each graphic must deliver.</li>
          <li>Storyboard the layout and choose chart types that suit the data.</li>
          <li>Design a first draft and revise it with you.</li>
          <li>Finalise for the places it will appear: print, web, social or a report.</li>
        </ol>
        <h2>Choosing a package</h2>
        <p>
          A single custom infographic suits one explanatory graphic. The data visualisation set suits a group of
          related charts built from your figures. Comprehensive visual storytelling suits a full narrative built
          around the data.
        </p>
        <h2>Other price lists</h2>
        <ul>
          <li><Link href="/pricing/annual-report-design-and-print-pretoria">Annual report design and print</Link></li>
          <li><Link href="/pricing/investor-relations-material-design-services-pretoria">Investor relations material</Link></li>
          <li><Link href="/pricing/sustainability-esg-report-design-services-pretoria">Sustainability and ESG reports</Link></li>
        </ul>
      </section>

      <FaqSection heading="Infographic and data visualisation questions" faqs={INFOGRAPHIC_FAQS} variant="list" />
    </div>
  );
}
