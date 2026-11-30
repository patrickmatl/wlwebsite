import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from '@/data/business';

/**
 * "Find us" block: an embedded map of the studio plus one-tap directions for
 * the three map apps people use in South Africa. Every value comes from
 * business.ts (the single source of truth for name, address and pin), so the
 * map, the visible address and the LocalBusiness schema can never disagree.
 */
const { latitude, longitude } = BUSINESS.geo;

const GOOGLE_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&destination_place_id=${BUSINESS.googlePlaceId}`;
const APPLE_DIRECTIONS = `https://maps.apple.com/?daddr=${latitude},${longitude}&q=${encodeURIComponent(BUSINESS.name)}`;
const WAZE_DIRECTIONS = `https://waze.com/ul?ll=${latitude},${longitude}&navigate=yes`;
const MAP_EMBED = `https://www.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;

const linkCls =
  'inline-flex items-center rounded-md border border-[#FFD700]/40 px-4 py-2 text-sm font-semibold text-[#FFD700] transition-colors hover:border-[#FFD700] hover:bg-[#FFD700]/10';

export default function FindUs() {
  return (
    <section aria-labelledby="find-us-heading" className="border-t border-zinc-800 pt-8">
      <h2 id="find-us-heading" className="text-2xl font-bold text-[#FFD700] mb-3">
        Find Our Studio in Waterkloof Glen, Pretoria
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 text-gray-300 text-sm">
          <p>
            <span className="block font-semibold text-white">{BUSINESS.name}</span>
            <span className="block">{FULL_ADDRESS}</span>
            <span className="block">South Africa</span>
          </p>
          <p>
            <span className="block font-semibold text-white">Opening hours</span>
            <span className="block">{OPENING_HOURS_TEXT}. Closed on Sundays.</span>
          </p>
          <p>
            <span className="block font-semibold text-white">Phone and WhatsApp</span>
            <a href={`tel:${BUSINESS.phoneE164}`} className="hover:text-[#FFD700] transition-colors">
              {BUSINESS.phoneDisplay}
            </a>
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a href={GOOGLE_DIRECTIONS} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Directions in Google Maps
            </a>
            <a href={APPLE_DIRECTIONS} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Apple Maps
            </a>
            <a href={WAZE_DIRECTIONS} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Waze
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-zinc-800">
          <iframe
            title={`Map showing the ${BUSINESS.name} studio at ${FULL_ADDRESS}`}
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-72 w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
