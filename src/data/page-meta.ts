/**
 * Real dates for every public page that is not an MDX guide.
 *
 * HUMAN-MAINTAINED. These are facts somebody decides. They are never computed by the build, never
 * `new Date()`, never a file's modification time. A guide takes its dates from its front matter
 * (`date` and `updated`) and has no entry here. The History article is a standalone route, not an MDX
 * file, so it has one.
 *
 *   published  REPOSITORY DATES, NOT CONFIRMED GO-LIVE DAYS. The owner has not confirmed any of these days.
 *              It is the first day the page's page.tsx (the file that makes the URL exist) appears in this
 *              repository's git history. A page that was renamed with its content kept (git follows it) keeps
 *              its first day; a page copied from another does not borrow that page's day; a route renamed AND
 *              rewritten starts again at the new URL: /pricing/ecommerce became /pricing/ecommerce-pretoria on
 *              2025-04-24 with about a third of its content kept, so 2024-12-23 belongs to the old URL's page.
 *              It is left OUT where git cannot say: a page whose page.tsx is already in the repository's first
 *              commit (2024-12-17) has no `published`. That day is where the history starts, not when the page
 *              went up (the terms page in that commit already said "Last Updated: 13 December 2023"). Its
 *              WebPage node then carries `dateModified` alone. When the owner confirms the real go-live day,
 *              add `published` to its line. Only the pages listed in NO_PUBLISHED_DAY in page-meta.test.ts may
 *              lack it, so a day is never dropped by accident.
 *   updated    the last day a reader would see a difference: words, a price, an FAQ answer, a fact. A
 *              typo fix does not count. A change to the navigation, the footer or the root layout does not
 *              count either, because it is not this page's content.
 *   own        the page, or the component that renders it, already writes its own page-level JSON-LD node
 *              (the area pages, the About page, the web design page, the guides hub and the History
 *              article, which writes an Article node). Then PageMetaJsonLd stays silent, so a URL never
 *              carries two page nodes.
 *
 * Nothing here is shown to readers. Owner decision D3 keeps new dates out of the visible page, so these
 * dates feed two machine-readable places only:
 *
 *   1. the WebPage JSON-LD node that PageMetaJsonLd adds to a page with no node of its own, and
 *   2. the sitemap's `lastmod`, through lastModifiedFor().
 *
 * A page with no entry gets no WebPage node and no `lastmod`. A page with no `published` gets no
 * `datePublished`. Leaving a date out is honest; guessing one is not.
 *
 * To update:
 *
 *   1. Run `node scripts/seed-page-meta.mjs --diff` (read-only). It lists the pages whose files changed
 *      after their `updated` date, pages with no entry, and entries with no page.
 *   2. Look at the commit behind each date you doubt, then edit the line by hand.
 *   3. Set `updated` to the day you change a page's content. Do not move it for a refactor.
 *   `npm test` (page-meta.test.ts) checks that every sitemap page has an entry, that the dates are real,
 *   not in the future and in order, and that the web design page agrees with PILLAR_PUBLISHED and
 *   PILLAR_UPDATED in src/data/web-design-pillar.ts.
 *
 * Keep one entry per line, in this exact shape (`published` may be left out, as above): the seed script
 * reads it back for --diff.
 *
 *   '/path': { published: 'YYYY-MM-DD', updated: 'YYYY-MM-DD', own: true },
 *
 * This module is imported by a client component (PageMetaJsonLd, mounted in the root layout), so it
 * ships to the browser once, with the layout. Keep it small and import nothing heavy: the business facts
 * and the one app-area helper in src/lib/schema.ts, which the layout's breadcrumb code ships anyway.
 */
import { BUSINESS } from '@/data/business';
import { showsBreadcrumb } from '@/lib/schema';

/** A calendar day, YYYY-MM-DD. page-meta.test.ts checks it is a real day. */
export type IsoDate = `${number}-${number}-${number}`;

export type PageMeta = {
  /** The first day this page appears in git, or absent when git cannot say (see the header). */
  published?: IsoDate;
  updated: IsoDate;
  /** True when the page writes its own page-level JSON-LD node (a WebPage-family node, or an Article). */
  own?: true;
};

export const PAGE_META: Record<string, PageMeta> = {
  // Core pages
  '/': { updated: '2026-12-01' },
  '/about-graphic-design-company-pretoria': { updated: '2026-12-01', own: true },
  '/branding-solutions-pretoria': { updated: '2026-12-01' },
  '/creative-industry-blog-pretoria': { updated: '2026-12-01', own: true },
  '/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa': { published: '2024-12-25', updated: '2026-12-01', own: true },
  '/data-protection-policy-pretoria': { updated: '2026-12-01' },
  '/digital-marketing-services-pretoria': { updated: '2026-12-01' },
  '/get-in-touch-pretoria': { updated: '2026-12-01' },
  '/legal-terms-pretoria': { updated: '2026-12-01' },
  '/logo-design-pretoria': { published: '2026-08-26', updated: '2026-12-01' },
  '/photography-services-pretoria': { published: '2026-08-25', updated: '2026-12-01' },
  '/pricing': { published: '2024-12-23', updated: '2026-12-01' },
  '/project-showcase-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/service-areas-pretoria': { updated: '2026-12-01' },
  '/service-bundles-pretoria': { updated: '2026-12-01' },
  '/videography-services-pretoria': { published: '2026-08-25', updated: '2026-12-01' },
  // Must equal PILLAR_PUBLISHED and PILLAR_UPDATED in src/data/web-design-pillar.ts, which the page's own JSON-LD reads.
  '/web-design-pretoria': { published: '2026-12-01', updated: '2026-12-01', own: true },
  '/website-cookie-guidelines-pretoria': { updated: '2026-12-01' },

  // Price pages
  '/pricing/annual-report-design-and-print-pretoria': { published: '2025-04-25', updated: '2026-12-01' },
  '/pricing/content-marketing-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/copy-editing-services-pretoria-johannesburg': { published: '2025-04-25', updated: '2026-12-01' },
  '/pricing/copywriting-services-pretoria-johannesburg': { published: '2025-04-25', updated: '2026-12-01' },
  '/pricing/corporate-video-pretoria': { published: '2025-04-25', updated: '2026-12-01' },
  '/pricing/custom-development-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/drone-video-pretoria': { published: '2025-04-25', updated: '2026-12-01' },
  '/pricing/ecommerce-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/email-marketing-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/event-branding-design-pretoria': { published: '2025-04-26', updated: '2026-12-01' },
  '/pricing/google-ads-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/graphic-design-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/infographic-data-visualization-design-pretoria': { published: '2025-04-26', updated: '2026-12-01' },
  '/pricing/interactive-digital-publication-interactive-pdf-design-pretoria': { published: '2025-04-26', updated: '2026-12-01' },
  '/pricing/internal-communications-design-pretoria': { published: '2025-04-26', updated: '2026-12-01' },
  '/pricing/investor-relations-material-design-services-pretoria': { published: '2025-04-26', updated: '2026-12-01' },
  '/pricing/marketing-materials-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/mobile-solutions-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/packaging-design-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/photography-pretoria': { published: '2025-04-25', updated: '2026-12-01' },
  '/pricing/presentation-design-services-pretoria': { published: '2025-04-26', updated: '2026-12-01' },
  '/pricing/print-design-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/product-photography-pretoria': { published: '2025-04-25', updated: '2026-12-01' },
  '/pricing/seo-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/social-media-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/sustainability-esg-report-design-services-pretoria': { published: '2025-04-26', updated: '2026-12-01' },
  '/pricing/transcription-services-pretoria-johannesburg': { published: '2025-04-25', updated: '2026-12-01' },
  '/pricing/website-design-pretoria': { published: '2025-04-24', updated: '2026-12-01' },
  '/pricing/website-maintenance-pretoria': { published: '2025-04-24', updated: '2026-12-01' },

  // Area and service pages (src/data/area-pages.ts, src/data/areas). All 55 share one template, AreaLandingPage,
  // which writes the WebPage node, so each is own. The template's price footnote and link groups changed on
  // 2026-12-01, a difference a reader sees on every one of them, so each `updated` is that day.
  '/annual-report-design-bloemfontein': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/annual-report-design-cape-town': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/annual-report-design-durban': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/annual-report-design-johannesburg': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/annual-report-design-nelspruit': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/annual-report-design-polokwane': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/annual-report-design-port-elizabeth': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/banner-design-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/book-layout-design-cape-town': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/book-layout-design-johannesburg': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/book-layout-design-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/company-profile-design-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/corporate-gift-and-merchandise-artwork-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/cv-design-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/graphic-design-bloemfontein': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-cape-town': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-centurion': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-durban': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-east-london': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-east-rand': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-johannesburg': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-kimberley': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-midrand': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-nelspruit': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-pietermaritzburg': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-polokwane': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-port-elizabeth': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/graphic-design-pretoria-east': { published: '2026-11-27', updated: '2026-12-01', own: true },
  '/manuscript-editing-and-proofreading-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/manuscript-editing-cape-town': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/manuscript-editing-johannesburg': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/mobile-app-development-cape-town': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/mobile-app-development-johannesburg': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/mobile-app-development-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/signage-design-cape-town': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/signage-design-johannesburg': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/signage-design-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/video-editing-cape-town': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/video-editing-durban': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/video-editing-johannesburg': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/video-editing-services-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-bloemfontein': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-cape-town': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-centurion': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-durban': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-east-rand': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-johannesburg': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-midrand': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-north-west': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-port-elizabeth': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-pretoria-east': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/web-design-vaal': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/wedding-and-event-invitation-design-pretoria': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/wedding-invitation-design-cape-town': { published: '2026-11-30', updated: '2026-12-01', own: true },
  '/wedding-invitation-design-johannesburg': { published: '2026-11-30', updated: '2026-12-01', own: true },
};

/* ------------------------------------------------------------------ */
/* Lookups                                                             */
/* ------------------------------------------------------------------ */

/**
 * A pathname as the registry keys it: no query, no hash, no trailing slash, the root as "/".
 * Undefined for anything that is not an absolute path (null, empty, "?x").
 */
export function normalisePath(pathname: string | null | undefined): string | undefined {
  if (typeof pathname !== 'string') return undefined;
  const bare = pathname.split(/[?#]/, 1)[0];
  if (!bare.startsWith('/')) return undefined;
  return bare.replace(/\/+$/, '') || '/';
}

function entryFor(pathname: string | null | undefined): PageMeta | undefined {
  const key = normalisePath(pathname);
  return key !== undefined && Object.prototype.hasOwnProperty.call(PAGE_META, key) ? PAGE_META[key] : undefined;
}

/**
 * The dates of a page, or undefined when it has no entry. `published` is absent for a page whose first
 * day git cannot give (see the header): a node built from it must then leave `datePublished` out.
 */
export function pageDates(pathname: string | null | undefined): { published?: IsoDate; updated: IsoDate } | undefined {
  const meta = entryFor(pathname);
  if (!meta) return undefined;
  return { ...(meta.published ? { published: meta.published } : {}), updated: meta.updated };
}

/**
 * The sitemap's `lastmod` for a page: the day it last changed, as YYYY-MM-DD, or undefined.
 * A page with no entry has no `lastmod`. The build time is never a fallback.
 */
export function lastModifiedFor(pathname: string | null | undefined): IsoDate | undefined {
  return entryFor(pathname)?.updated;
}

/** True when the page writes its own page-level node (the `own` flag). False for a page with no entry. */
export function writesOwnWebPage(pathname: string | null | undefined): boolean {
  return entryFor(pathname)?.own === true;
}

/* ------------------------------------------------------------------ */
/* The WebPage node                                                    */
/* ------------------------------------------------------------------ */

const BLOG_ROOT = '/creative-industry-blog-pretoria';

/**
 * Whether a path is inside the studio, the client portal or the private /q/ and /i/ links. src/lib/schema.ts
 * keeps that list once, as its app areas, and answers `false` to showsBreadcrumb() for them. It answers `false`
 * for the homepage too, which is not an app area, hence the first test. Nothing else makes it false for a
 * path with no layout segments. Asking it here means a new app area is picked up without a second list.
 */
const inAppArea = (path: string): boolean => path !== '/' && !showsBreadcrumb(path);

export type WebPageNode = {
  '@context': 'https://schema.org';
  '@type': 'WebPage';
  '@id': string;
  url: string;
  inLanguage: 'en-ZA';
  isPartOf: { '@id': string };
  publisher: { '@id': string };
  author: { '@id': string };
  /** Absent when the registry has no `published` for the page. */
  datePublished?: IsoDate;
  dateModified: IsoDate;
};

/**
 * The WebPage JSON-LD node for a page, or null when the page must not get one.
 *
 * Null for: no path, a path with no registry entry (so also the 404, which is a URL no page answers),
 * an entry marked `own` (its page writes the node), a guide (it writes an Article node), and the studio,
 * the portal and the private /q/ and /i/ links.
 *
 * The node points at two nodes the root layout already publishes, by @id, and never carries a copy of
 * them: the WebSite (`/#website`) and the LocalBusiness (`/#business`, from src/data/business.ts). The
 * author is the business too, until a named person exists with their consent (owner decision D4).
 * `datePublished` is written only when the registry has a `published` day.
 */
export function webPageNode(pathname: string | null | undefined): WebPageNode | null {
  const path = normalisePath(pathname);
  if (path === undefined) return null;
  if (path.startsWith(`${BLOG_ROOT}/`)) return null;
  if (inAppArea(path)) return null;

  const meta = entryFor(path);
  if (!meta || meta.own) return null;

  const url = path === '/' ? `${BUSINESS.url}/` : `${BUSINESS.url}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    inLanguage: 'en-ZA',
    isPartOf: { '@id': `${BUSINESS.url}/#website` },
    publisher: { '@id': `${BUSINESS.url}/#business` },
    author: { '@id': `${BUSINESS.url}/#business` },
    ...(meta.published ? { datePublished: meta.published } : {}),
    dateModified: meta.updated,
  };
}
