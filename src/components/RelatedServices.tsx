import Link from 'next/link';

interface RelatedService {
  title: string;
  description: string;
  href: string;
  anchor: string;
}

interface RelatedServicesProps {
  /** This page's own entry, by title. A card with this title is left out. */
  currentService: string;
  services: RelatedService[];
  /**
   * This page's own path, for example "/pricing/seo-pretoria". When it is given,
   * a card that links here is left out as well, even if its title differs from
   * currentService by a word. Matching on the title alone lists a page against
   * itself whenever the two spellings drift apart.
   */
  currentHref?: string;
}

/*
  A server component: nothing here has state or animates, so it ships no
  framer-motion. The old motion wrapper rendered and ended in the same state
  (initial={false}), so its transition and delay props did nothing. Every card
  is plain markup in the first HTML.

  When every card is filtered out the component renders nothing, so a page never
  shows a heading over an empty grid.
*/
const RelatedServices = ({ currentService, services, currentHref }: RelatedServicesProps) => {
  const cards = services.filter(
    (service) => service.title !== currentService && service.href !== currentHref,
  );
  if (cards.length === 0) return null;

  return (
    <section className="py-16 bg-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Not "Related services": the site layout's RelatedGuides block already uses that heading, and one page
            should not carry two identical H2s. */}
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Other services you may need
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((service) => (
            <div
              key={service.title}
              className="bg-neutral-900 rounded-lg p-6 hover:bg-neutral-700 transition-colors duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-neutral-400 mb-4">
                {service.description}
              </p>
              {/* The site's gold. tailwind.config.ts has no "gold" palette, so text-gold-500 produced no colour. */}
              <Link
                href={service.href}
                className="text-[#FFD700] hover:underline font-semibold inline-flex items-center"
              >
                {service.anchor} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedServices;
