/**
 * SINGLE SOURCE OF TRUTH for business identity data (NAP: Name, Address, Phone).
 *
 * Google cross-checks the name/address/phone published on the site against the
 * Google Business Profile and citation sites. Inconsistent NAP suppresses local
 * rankings. Before this file existed, the site published two different phone
 * numbers and two different street addresses.
 *
 * If any detail changes, change it HERE and only here. Do not hardcode contact
 * details anywhere else.
 */

export const BUSINESS = {
  name: 'WL CreationX',
  // The spelling Google shows for the business. It is the same name with
  // different capitals, so listing it as an alternate name ties the two together.
  alternateName: 'WL Creationx',
  legalName: 'WL CreationX',
  url: 'https://wlcreationx.co.za',
  logo: 'https://wlcreationx.co.za/images/brand/logo-512.png',
  ogImage: 'https://wlcreationx.co.za/images/og-image.jpg',
  email: 'info@wlcreationx.co.za',
  careersEmail: 'careers@wlcreationx.co.za',

  // Phone — matches the verified Google Business Profile, Facebook and
  // Bizcommunity listings. Confirmed 2026-08-25 against GBP.
  phoneDisplay: '+27 62 369 3769',
  phoneE164: '+27623693769',
  whatsappNumber: '27623693769',

  // Address — confirmed current office (2026-08).
  address: {
    building: 'Park Lane West Building',
    street: '194 Bancor Ave',
    suburb: 'Waterkloof Glen',
    city: 'Pretoria',
    region: 'Gauteng',
    postalCode: '0181',
    countryCode: 'ZA',
    countryName: 'South Africa',
  },

  // Exact pin of the verified Google Business Profile (Maps plus code 677J+CQ
  // Pretoria), taken from Google Maps on 2026-11-30. The previous value was
  // about 1 km away from where Google places the office.
  geo: {
    latitude: -25.7864982,
    longitude: 28.2819014,
  },

  // Google Place ID of the verified Business Profile. Decodes to the same CID
  // as the Maps link in sameAs (checked 2026-11-27). Powers /review.
  googlePlaceId: 'ChIJXVsSSdLHvx4R1BO6ynL82aE',

  foundedYear: 2013,
  registeredYear: 2016,

  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
    { days: ['Saturday'], opens: '08:00', closes: '15:00' },
  ],

  sameAs: [
    // Verified Google Business Profile (Maps) — strongest entity corroboration
    'https://maps.google.com/?cid=11662630280010273748',
    'https://www.facebook.com/wlcreationx',
    'https://www.instagram.com/wlcreationx',
    'https://www.linkedin.com/company/wlcreationx',
  ],

  // Where the studio works. Same rule as the coverage wording on every page:
  // in person only in the Pretoria metro (the owner confirmed on 2026-11-30 that
  // Centurion and Pretoria East count as Pretoria), and everywhere else in
  // South Africa remotely by default. On-site work outside the metro is by
  // arrangement, with travel costed and agreed first, so no other city, suburb
  // or province is listed here. Remote areas are described on their own pages.
  areaServed: [
    { '@type': 'City', name: 'Pretoria' },
    { '@type': 'City', name: 'Centurion' },
    { '@type': 'Place', name: 'Pretoria East' },
    { '@type': 'Country', name: 'South Africa' }, // remote work
  ],
} as const;

/** "Mon–Fri 08:00–17:00, Sat 08:00–15:00" — derived so the hours live once. */
export const OPENING_HOURS_TEXT = BUSINESS.openingHours
  .map((h) => {
    const first = h.days[0].slice(0, 3);
    const last = h.days[h.days.length - 1]!.slice(0, 3);
    return `${h.days.length > 1 ? `${first}–${last}` : first} ${h.opens}–${h.closes}`;
  })
  .join(', ');

/** "Park Lane West Building, 194 Bancor Ave, Waterkloof Glen, Pretoria, 0181" */
export const FULL_ADDRESS = `${BUSINESS.address.building}, ${BUSINESS.address.street}, ${BUSINESS.address.suburb}, ${BUSINESS.address.city}, ${BUSINESS.address.postalCode}`;

/** Schema.org PostalAddress object, ready to embed in any JSON-LD block. */
export const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: `${BUSINESS.address.building}, ${BUSINESS.address.street}`,
  addressLocality: BUSINESS.address.city,
  addressRegion: BUSINESS.address.region,
  postalCode: BUSINESS.address.postalCode,
  addressCountry: BUSINESS.address.countryCode,
} as const;

/** Schema.org GeoCoordinates object. */
export const GEO = {
  '@type': 'GeoCoordinates',
  latitude: BUSINESS.geo.latitude,
  longitude: BUSINESS.geo.longitude,
} as const;

/**
 * Map and directions links for the studio, built from the verified pin and
 * Place ID. New code that links to directions imports this object and builds
 * nothing of its own.
 *
 * FindUs.tsx imports it too, so the map block, the footer and any new directions link
 * read one copy.
 *
 * To use the listing's own embed URL from Google Maps ("Share, Embed a map"),
 * change `embed` only.
 */
export const MAP_LINKS = {
  /** Directions in Google Maps, tied to the verified Business Profile. */
  google: `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}&destination_place_id=${BUSINESS.googlePlaceId}`,
  /** Directions in Apple Maps. */
  apple: `https://maps.apple.com/?daddr=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}&q=${encodeURIComponent(BUSINESS.name)}`,
  /** Directions in Waze. */
  waze: `https://waze.com/ul?ll=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}&navigate=yes`,
  /** Source for the embedded map (an iframe), a pin at the studio. */
  embed: `https://www.google.com/maps?q=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}&z=16&output=embed`,
} as const;

/** Schema.org OpeningHoursSpecification array. */
export const OPENING_HOURS = BUSINESS.openingHours.map((h) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: h.days,
  opens: h.opens,
  closes: h.closes,
}));

/**
 * Canonical LocalBusiness JSON-LD node. Spread/extend for page-specific
 * variants; never re-declare NAP fields by hand.
 */
export const LOCAL_BUSINESS = {
  '@type': 'LocalBusiness',
  '@id': `${BUSINESS.url}/#business`,
  name: BUSINESS.name,
  alternateName: BUSINESS.alternateName,
  url: BUSINESS.url,
  image: BUSINESS.ogImage,
  telephone: BUSINESS.phoneDisplay,
  email: BUSINESS.email,
  address: POSTAL_ADDRESS,
  geo: GEO,
  openingHoursSpecification: OPENING_HOURS,
  // How to reach the studio. The number, email and hours are the same ones
  // published above; nothing here is a second set of contact details. The site
  // is in English, so English is the only language listed.
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: BUSINESS.phoneDisplay,
      email: BUSINESS.email,
      areaServed: BUSINESS.address.countryCode,
      availableLanguage: ['English'],
      hoursAvailable: OPENING_HOURS,
    },
  ],
  sameAs: BUSINESS.sameAs,
  areaServed: BUSINESS.areaServed,
  foundingDate: String(BUSINESS.foundedYear),
  logo: BUSINESS.logo,
  // The verified Business Profile on Google Maps (first entry of sameAs).
  hasMap: BUSINESS.sameAs[0],
  priceRange: '$$',
  knowsAbout: [
    'Graphic design',
    'Logo design',
    'Branding and corporate identity',
    'Web design and development',
    'E-commerce websites',
    'Packaging design',
    'Annual report design',
    'Photography',
    'Videography',
    'SEO and digital marketing',
  ],
} as const;
