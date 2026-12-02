import Link from 'next/link';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import FaqSection from '@/components/FaqSection';
import { EVENT_BRANDING_FAQS, EVENT_BRANDING_PACKAGES } from '@/data/faqs/pricing-event-branding';

/*
  Server component. The package cards read name, price and what is included from
  pricing.ts, and the FAQ section renders EVENT_BRANDING_FAQS and builds the
  FAQPage JSON-LD from that one array. Nothing on this page is typed twice.

  Say each point once. The cards say what each pack includes, the steps below say
  how a project runs, and the FAQ answers what neither does. The FAQ comes last
  and is open (variant="list"), so every answer is readable without a click.
*/
const PROSE =
  'mx-auto max-w-4xl px-4 py-16 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white';

export default function EventBrandingDesignPretoria() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Event Branding Design Pretoria</h1>
        <p className="text-lg text-gray-300 mb-6">
          Branding for conferences, launches and activations: the event identity, the signage and the programme or
          invitation.
        </p>
        <GetInTouchButton className="mx-auto" />
      </section>

      <section aria-labelledby="packages-heading" className="max-w-5xl mx-auto mb-16">
        <h2 id="packages-heading" className="text-2xl font-bold text-yellow-400 mb-8 text-center">
          Packages and prices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EVENT_BRANDING_PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} name={pkg.name} price={pkg.price} features={pkg.features} service="Event branding" />
          ))}
        </div>
      </section>

      <section aria-label="Service Detail" className={PROSE}>
        <h2>How an event branding project runs</h2>
        <ol>
          <li>Brief: event name, date, venue, audience and any corporate identity the event must sit inside.</li>
          <li>Identity: an event identity and key visual, built on your brand or as a standalone look for the event.</li>
          <li>Roll-out: the identity applied to the backdrop, banners, signage and name badges, and to the programme or invitation.</li>
          <li>Handover: print-ready files, with sizes and specs the printer or venue will ask for.</li>
        </ol>
        <h2>What to have ready before the brief</h2>
        <ul>
          <li>The venue floor plan or a list of signage positions</li>
          <li>Sponsor logos and any placement rules they impose</li>
          <li>Your brand guidelines, if the event must follow them</li>
          <li>Print deadlines or your preferred printer</li>
          <li>One person who can approve copy and proofs</li>
        </ul>
        <h2>Choosing a package</h2>
        <p>
          Start with the event branding pack if the event needs an identity and the core pieces. The full event
          branding pack is for larger venues that need stage and wayfinding artwork. The premium event experience is
          for events where the whole venue is branded.
        </p>
        <h2>Other price lists</h2>
        <ul>
          <li><Link href="/pricing/print-design-pretoria">Print design pricing</Link></li>
          <li><Link href="/pricing/presentation-design-services-pretoria">Presentation design</Link></li>
          <li><Link href="/pricing/internal-communications-design-pretoria">Internal communications design</Link></li>
        </ul>
      </section>

      <FaqSection heading="Event branding questions" faqs={EVENT_BRANDING_FAQS} variant="list" />
    </div>
  );
}
