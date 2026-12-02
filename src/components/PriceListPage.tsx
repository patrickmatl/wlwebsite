import FAQAccordion, { type FAQItem } from '@/components/FAQ/FAQAccordion';
import GetInTouchButton from '@/components/GetInTouchButton';
import PackageCard from '@/components/PackageCard';
import RelatedServices from '@/components/RelatedServices';
import { generateFAQSchema } from '@/lib/schema';

/**
 * One layout for the plain price pages: a heading, groups of package cards, a
 * few notes, the FAQ and a closing call to action.
 *
 * A server component with no animation, so every price, line and answer is in
 * the first HTML. The page's content.ts holds everything it says. Prices and
 * "includes" lines come from pricing.ts there, so a card cannot promise more
 * than the quote tool knows. The FAQPage JSON-LD and the visible accordion are
 * built from the same `faqs` array here, so the schema cannot contain a question
 * the reader cannot see. Pages that need their own layout (the photography,
 * videography and web design pages) do not use this component.
 */
export type PriceListCard = { name: string; price: string; features: string[] };

export type PriceListSection = {
  heading: string;
  /** One short paragraph under the heading. */
  intro?: string;
  cards: PriceListCard[];
};

export type PriceListPageProps = {
  /** The service name the enquiry form carries through to the quote, for example "Google Ads". */
  service: string;
  h1: string;
  intro: string;
  sections: PriceListSection[];
  /** Plain paragraphs under the cards: terms the catalogue states, such as "management fee only". */
  notes?: string[];
  faqs: FAQItem[];
  /** Name of this page's entry in the related services list, so it is not listed against itself. */
  relatedCurrent: string;
  related: { href: string; anchor: string; title: string; description: string }[];
  cta: { heading: string; text: string };
};

/** One card is centred, two sit side by side, three or more fill the row and wrap. Full class names so Tailwind keeps them. */
const GRID: Record<number, string> = {
  0: '',
  1: 'max-w-md mx-auto',
  2: 'md:grid-cols-2 max-w-4xl mx-auto',
  3: 'md:grid-cols-2 lg:grid-cols-3',
};

export default function PriceListPage({
  service,
  h1,
  intro,
  sections,
  notes = [],
  faqs,
  relatedCurrent,
  related,
  cta,
}: PriceListPageProps) {
  return (
    <div className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: generateFAQSchema(faqs) }} />

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">{h1}</h1>
        <p className="text-xl text-neutral-300 max-w-3xl mx-auto">{intro}</p>
      </section>

      {/* Packages */}
      {sections.map((section, i) => (
        <section key={section.heading} className={`max-w-7xl mx-auto px-4 ${i === 0 ? 'py-16' : 'pb-16'}`}>
          <h2 className="text-2xl font-bold text-[#FFD700] text-center mb-4">{section.heading}</h2>
          {section.intro && <p className="text-neutral-300 text-center max-w-3xl mx-auto mb-8">{section.intro}</p>}
          <div className={`grid grid-cols-1 gap-8 ${GRID[Math.min(section.cards.length, 3)]} ${section.intro ? '' : 'mt-8'}`}>
            {section.cards.map((card) => (
              <PackageCard key={card.name} {...card} service={service} />
            ))}
          </div>
        </section>
      ))}

      {notes.length > 0 && (
        <section className="max-w-3xl mx-auto px-4 pb-16 space-y-4 text-lg text-neutral-300">
          {notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </section>
      )}

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-[#FFD700] text-center mb-8">Frequently Asked Questions</h2>
        <FAQAccordion faqs={faqs} />
      </section>

      {/* Related Services */}
      <RelatedServices currentService={relatedCurrent} services={related} />

      {/* CTA */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{cta.heading}</h2>
          <p className="text-xl text-neutral-300 mb-8">{cta.text}</p>
          <GetInTouchButton variant="primary" text="Start Your Project" className="text-lg" />
        </div>
      </section>
    </div>
  );
}
