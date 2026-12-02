import type { ReactNode } from 'react';
import { BUSINESS, FULL_ADDRESS, MAP_LINKS } from '@/data/business';
import MapOnDemand from './MapOnDemand';
import { HOURS_LINE } from './studio-hours';

/**
 * "Find us" block: the studio's details, one-tap directions for the three map
 * apps people use in South Africa, and a map. Every value comes from business.ts
 * (the single source of truth for name, address, hours and pin), so the map, the
 * visible address and the LocalBusiness schema can never disagree. The closed days
 * are worked out from the same opening hours (studio-hours.ts), not typed.
 *
 * Two ways to show the map, chosen with `mapLoad`:
 *  - "lazy" (the default) puts the map frame in the page and lets the browser load
 *    it when it nears the screen. The home page, the web design page and the
 *    contact page use this.
 *  - "click" shows a plain card instead and loads Google's frame only when the
 *    visitor presses "Show the map". Until then the page makes no request to
 *    Google, so the embed can never cost the page its load time. Use it on pages
 *    that sell something (see VisitStudio.tsx).
 *
 * Studio visits are by arrangement, so the block says so next to the hours.
 *
 * A server component. The one piece of client code is the button in MapOnDemand.tsx,
 * which receives the map frame from here and renders it after the press.
 *
 * Keep the map frame in THIS file. src/data/faqs/faq-integrity.test.ts fails when
 * any other file embeds a third-party frame, because the cookie policy names this
 * one and must be edited in the same change as any new embed.
 */

const linkCls =
  'inline-flex items-center rounded-md border border-[#FFD700]/40 px-4 py-2 text-sm font-semibold text-[#FFD700] transition-colors hover:border-[#FFD700] hover:bg-[#FFD700]/10';

const MAP_TITLE = `Map showing the ${BUSINESS.name} studio at ${FULL_ADDRESS}`;

export type FindUsProps = {
  /** The h2 above the block. The default is the heading the home page and the web design page already use. */
  heading?: string;
  /** "lazy": the map frame is in the page. "click": a card with a button that loads the map on demand. */
  mapLoad?: 'lazy' | 'click';
  /** Extra lines for the details column, after the directions links. */
  children?: ReactNode;
};

export default function FindUs({
  heading = 'Find Our Studio in Waterkloof Glen, Pretoria',
  mapLoad = 'lazy',
  children,
}: FindUsProps) {
  const mapFrame = (
    <iframe
      title={MAP_TITLE}
      src={MAP_LINKS.embed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className="h-72 w-full border-0 md:h-full md:min-h-72"
    />
  );

  return (
    <section aria-labelledby="find-us-heading" className="border-t border-zinc-800 pt-8">
      <h2 id="find-us-heading" className="text-2xl font-bold text-[#FFD700] mb-3">
        {heading}
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 text-gray-300 text-sm">
          <p>
            <span className="block font-semibold text-white">{BUSINESS.name}</span>
            <span className="block">{FULL_ADDRESS}</span>
            <span className="block">{BUSINESS.address.countryName}</span>
          </p>
          <p>
            <span className="block font-semibold text-white">Opening hours</span>
            <span className="block">{HOURS_LINE}</span>
          </p>
          <p>
            <span className="block font-semibold text-white">Studio visits</span>
            <span className="block">By arrangement. Please arrange a time first.</span>
          </p>
          <p>
            <span className="block font-semibold text-white">Phone and WhatsApp</span>
            <span className="block">
              <a href={`tel:${BUSINESS.phoneE164}`} className="hover:text-[#FFD700] transition-colors">
                {BUSINESS.phoneDisplay}
              </a>
            </span>
            <span className="block">
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFD700] transition-colors"
              >
                Message us on WhatsApp
              </a>
            </span>
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a href={MAP_LINKS.google} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Directions in Google Maps
            </a>
            <a href={MAP_LINKS.apple} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Apple Maps
            </a>
            <a href={MAP_LINKS.waze} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Waze
            </a>
          </div>
          {children}
        </div>
        <div className="overflow-hidden rounded-lg border border-zinc-800">
          {mapLoad === 'click' ? (
            <MapOnDemand label={MAP_TITLE} buttonClassName={linkCls}>
              {mapFrame}
            </MapOnDemand>
          ) : (
            mapFrame
          )}
        </div>
      </div>
    </section>
  );
}
