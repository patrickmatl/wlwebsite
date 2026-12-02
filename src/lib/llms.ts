/**
 * The text of /llms.txt, built from the route registry (src/lib/site-routes.ts).
 *
 * A pure function: it takes the routes and returns the file, so src/lib/__tests__/llms.test.ts can call it
 * with the real registry or with a few fixture routes. It reads no file and no clock. The route
 * (src/app/llms.txt/route.ts) only wraps the result in a Response.
 *
 * The layout follows llmstxt.org: an H1 with the name, a blockquote summary, then H2 sections whose items
 * are "- [Title](url): one-line description". Every route in the registry is printed exactly once, so the
 * URL set equals the sitemap's by construction:
 *
 *   About               the studio's facts, then the homepage, About, Contact, Service areas and the portfolio
 *   Web design          the web design page first, then the website, e-commerce, maintenance and development prices
 *   Services and prices every other price page and service page, each with its catalogue price
 *   Areas               one compact line per area page, marked in person or remote
 *   Optional            links a reader short of room may skip: the policy pages, then the guides
 *
 * The guides are filed inside Optional, under their own "### Guides" heading, with the library page first
 * and one "####" heading per cluster. The guides, each with its excerpt, are more than half of the file,
 * and llmstxt.org names Optional as the place for links a context-limited reader can skip. Everything
 * above Optional (the facts, the prices, the areas) stays under about 30 KB, which is what an assistant
 * needs to answer a question about the studio (llms.test.ts holds that line).
 *
 * Prices are never typed. A route with a `priceId` prints the catalogue item's name and its price, through
 * the same helpers the price pages use, so the file cannot disagree with src/data/pricing.ts and prints
 * the one format the site uses (R2,080, from R8,980, R1,500/month).
 *
 * No "last updated" line. Owner decision D3 keeps new dates out of visible copy, and this file is visible
 * copy. The honest dates live where a machine reads them: the sitemap `lastmod`, which comes from the same
 * registry, and the JSON-LD on each page. If the owner allows an ISO date here, it is one line: the newest
 * `updated` in the registry.
 *
 * What is stated here is also stated on the site: this file is a map, not a second channel for claims.
 * The facts come from src/data/business.ts and the catalogue's own wording. A guide's title and excerpt are
 * copied in word for word, so they follow the same rules as the guide (catalogue prices, no software brand
 * or native file format). Keep every new line within the owner's rules (src/lib/__tests__/llms.test.ts
 * checks the output against them).
 */
import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from '@/data/business';
import { CLUSTERS } from '@/data/guide-clusters';
import { priceItem, randInline, REVISIONS_SENTENCE } from '@/data/faqs/catalogue';
import { routeUrl, type LlmsSection, type SiteRoute } from '@/lib/site-routes';

/**
 * The H2 sections, in the order the file prints them. "Optional" is the llmstxt.org name for links a reader
 * may skip, and it comes last. The registry's "guides" section is not a heading: it is printed inside Optional.
 */
export const LLMS_SECTIONS: ReadonlyArray<{ id: LlmsSection; heading: string }> = [
  { id: 'about', heading: 'About' },
  { id: 'web', heading: 'Web design' },
  { id: 'services', heading: 'Services and prices' },
  { id: 'areas', heading: 'Areas' },
  { id: 'optional', heading: 'Optional' },
];

/** The heading, inside Optional, of the guides library and the guides. */
export const LLMS_GUIDES_HEADING = 'Guides';

const SUMMARY =
  `${BUSINESS.name} is a graphic design company in Pretoria, South Africa, founded in ${BUSINESS.foundedYear}. ` +
  'It does branding, logo design, web design, packaging design, print, videography, photography and digital marketing, ' +
  'in person in Pretoria and remotely across South Africa.';

const PRICE_NOTE =
  'Prices are in South African rand (ZAR) and come from the studio\'s published price list. A price marked "from" is a starting price.';

/** The places the studio meets clients in person, read from business.ts: "Pretoria, Centurion and Pretoria East". */
const METRO = (() => {
  const names: string[] = BUSINESS.areaServed.filter((area) => area['@type'] !== 'Country').map((area) => area.name);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names.join('');
})();

/**
 * The studio's facts, as plain lines. Coverage follows hard rule 4: in person at the Pretoria studio (the
 * Pretoria metro, so Centurion and Pretoria East count), remote everywhere else, on-site work elsewhere by
 * arrangement with travel costed and agreed first, and no travel figure. Meetings with clients are at the
 * studio (owner decision D14), so the on-site example is a shoot and never a meeting. The revision line is the
 * catalogue's own wording (D5).
 */
const ABOUT_FACTS: readonly string[] = [
  `Founded: ${BUSINESS.foundedYear}. One studio, in ${BUSINESS.address.suburb}, ${BUSINESS.address.city}. There are no branch offices.`,
  `Address: ${FULL_ADDRESS}, ${BUSINESS.address.countryName}`,
  `Contact: ${BUSINESS.phoneDisplay} · ${BUSINESS.email}`,
  `Hours: ${OPENING_HOURS_TEXT}, Sunday closed (SAST)`,
  `In person: at the Pretoria studio, for ${METRO}. Visits to the studio are by arrangement.`,
  'Remote: every other part of South Africa, by video call, email and courier. On-site work outside the Pretoria metro (a shoot, for example) is by arrangement, and travel is costed and agreed with the client first.',
  `Changes: ${REVISIONS_SENTENCE} That applies to design projects; individual packages list their own counts on their price pages.`,
];

const AREAS_INTRO =
  'The studio works in person in the Pretoria metro. A page marked Remote is for an area where the work is done from the Pretoria studio by video call, email and courier; on-site work there is by arrangement, with travel costed and agreed first.';

/** How the area pages are grouped, by what each page is about. A service not listed lands in "More areas". */
const AREA_GROUPS: ReadonlyArray<{ heading: string; services: readonly string[] }> = [
  { heading: 'Graphic design', services: ['graphic-design'] },
  { heading: 'Annual report design', services: ['annual-report'] },
  { heading: 'Web design', services: ['web-design'] },
  { heading: 'Book layout, editing and video editing', services: ['book-layout', 'editing', 'video-editing'] },
  { heading: 'Signage, invitations and mobile apps', services: ['design-service', 'company-profile'] },
];

/** The heading for guides that are in no cluster. They are listed all the same. */
const OTHER_GUIDES = 'More guides';
const OTHER_AREAS = 'More areas';

const clean = (value: string): string => value.replace(/\s+/g, ' ').trim();

/** Brackets would end the link text early. */
const linkText = (value: string): string => clean(value).replace(/\[/g, '(').replace(/\]/g, ')');

/**
 * A catalogue item name as it reads in a sentence. The catalogue joins a name and its tier with an em dash,
 * an en dash or a plain hyphen ("Logo design — 2 concepts", "Email marketing - Essential"); each becomes a
 * comma, so the file has one separator. A range such as "A6–A4" has no spaces round its dash and is kept.
 */
export const itemName = (name: string): string => name.replace(/\s+[—–-]\s+/g, ', ');

/** The catalogue price of a route's headline item: "Business website design: from R8,980." */
function priceClause(route: SiteRoute): string {
  if (!route.priceId) return '';
  const item = priceItem(route.priceId);
  return `${itemName(item.name)}: ${randInline(route.priceId)}.`;
}

/** One list item, on one line: link, description, then the price when the route has one. */
function entry(route: SiteRoute): string {
  const description = clean(route.description);
  const price = priceClause(route);
  // Two sentences read as two sentences: close the description before the price follows it.
  const lead = price && description && !/[.!?]$/.test(description) ? `${description}.` : description;
  const note = [lead, price].filter(Boolean).join(' ');
  return `- [${linkText(route.title)}](${routeUrl(route.path)})${note ? `: ${note}` : ''}`;
}

/** Guides under their cluster's label (`heading` is the marker, "####"), in cluster order; guides in no cluster last. */
function guideLines(routes: readonly SiteRoute[], heading: string): string[] {
  const lines: string[] = [];
  const guides = routes.filter((route) => route.kind === 'guide');
  const known = new Set(CLUSTERS.map((cluster) => cluster.id));
  for (const cluster of CLUSTERS) {
    const inCluster = guides.filter((route) => route.cluster === cluster.id);
    if (inCluster.length === 0) continue;
    lines.push(`${heading} ${cluster.label}`, '', ...inCluster.map(entry), '');
  }
  const rest = guides.filter((route) => !route.cluster || !known.has(route.cluster));
  if (rest.length > 0) lines.push(`${heading} ${OTHER_GUIDES}`, '', ...rest.map(entry), '');
  return lines;
}

/** Area pages by service, compact, each marked in person or remote by its own description. */
function areaLines(routes: readonly SiteRoute[]): string[] {
  const lines: string[] = [];
  const listed = new Set<SiteRoute>();
  for (const group of AREA_GROUPS) {
    const inGroup = routes.filter((route) => route.service !== undefined && group.services.includes(route.service));
    if (inGroup.length === 0) continue;
    inGroup.forEach((route) => listed.add(route));
    lines.push(`### ${group.heading}`, '', ...inGroup.map(entry), '');
  }
  const rest = routes.filter((route) => !listed.has(route));
  if (rest.length > 0) lines.push(`### ${OTHER_AREAS}`, '', ...rest.map(entry), '');
  return lines;
}

/**
 * The whole file. Every route appears once: a route whose section is not a known one goes under
 * Optional, so nothing is ever dropped from llms.txt while it is in the sitemap.
 */
export function buildLlmsTxt(routes: readonly SiteRoute[]): string {
  const h2Ids = new Set<string>(LLMS_SECTIONS.map((section) => section.id));
  // The guides section has no heading of its own: it is printed inside Optional.
  const sectionOf = (route: SiteRoute): LlmsSection =>
    route.section === 'guides' || h2Ids.has(route.section) ? route.section : 'optional';

  const out: string[] = [`# ${BUSINESS.name}`, '', `> ${SUMMARY}`, '', PRICE_NOTE, ''];

  for (const { id, heading } of LLMS_SECTIONS) {
    const inSection = routes.filter((route) => sectionOf(route) === id);
    const guides = id === 'optional' ? routes.filter((route) => sectionOf(route) === 'guides') : [];
    if (inSection.length === 0 && guides.length === 0 && id !== 'about') continue;
    out.push(`## ${heading}`, '');

    if (id === 'about') {
      out.push(...ABOUT_FACTS, '');
      out.push(...inSection.map(entry), '');
    } else if (id === 'areas') {
      out.push(AREAS_INTRO, '');
      out.push(...areaLines(inSection));
    } else {
      out.push(...inSection.map(entry), '');
      if (id === 'optional' && guides.length > 0) {
        // The policy pages come first, then the guides: the library page, then each cluster.
        out.push(`### ${LLMS_GUIDES_HEADING}`, '');
        out.push(...guides.filter((route) => route.kind !== 'guide').map(entry), '');
        out.push(...guideLines(guides, '####'));
      }
    }
  }

  // One blank line between blocks, and a single newline at the end.
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
