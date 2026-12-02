/**
 * The route registry: the single list of public URLs that sitemap.xml and llms.txt are built from.
 *
 * Before this file the sitemap kept one list and llms.txt kept another, typed by hand. They drifted:
 * 54 real pages were missing from llms.txt, and a page could ship without either. Now both outputs
 * iterate siteRoutes(), so a URL is in both or in neither (src/lib/__tests__/llms.test.ts checks it).
 *
 *   src/app/sitemap.ts          sitemapEntries(siteRoutes())
 *   src/lib/llms.ts             buildLlmsTxt(siteRoutes())
 *   src/app/llms.txt/route.ts   calls buildLlmsTxt
 *
 * WHERE EACH KIND COMES FROM
 *
 *   core, legal   CORE_PAGES below. Add a line here when you add a top-level page.
 *   pricing       PRICING_PAGES below. Add a line here when you add a /pricing/<slug> page.
 *   area          AREA_PAGES in src/data/area-pages.ts. Listed automatically. The studio's own
 *                 Pretoria service pages (company profile, book layout and so on) are listed under
 *                 "Services and prices" with a hand-written line and a catalogue price, from
 *                 PRETORIA_SERVICE_PAGES below. Every other area page gets a compact line that says
 *                 whether it is in person or remote. Do not add an area page: the freeze on new area
 *                 pages stands until the 8-week review (hard rule 1).
 *   guide         the MDX files in src/content/blog, read from disk, so a new post is picked up
 *                 automatically (title, excerpt, date and updated from its front matter), plus the
 *                 History article, which is a route and takes its title and excerpt from STATIC_GUIDES
 *                 in src/data/guide-hub.ts. A guide is grouped by the first cluster in
 *                 src/data/guide-clusters.ts that holds it. A guide in no cluster is still listed.
 *                 A post the guide page cannot serve (front matter that will not parse, or no real
 *                 `date`) is a 404, so it is not listed; the tests that own the post fail instead.
 *
 * WHAT NEVER APPEARS
 *
 *   - a noindex page (EXCLUDED_ROUTES: the careers page, owner decision D9),
 *   - a URL that next.config.js redirects, and a route that is only a redirect() stub,
 *   - a URL with no page behind it, or a post that the guide page answers with a 404.
 *   site-routes.test.ts and llms.test.ts check each of these against src/app and next.config.js.
 *
 * DATES (`updated`)
 *
 *   A page takes its date from src/data/page-meta.ts (lastModifiedFor). A guide takes `updated`, and
 *   when it has none its publish `date`, from front matter, read by the same function the blog page
 *   uses for dateModified. A page with no honest date has none: sitemapEntries then writes no
 *   `lastmod` for it. The build time is never used, and neither is a file's modification time.
 *
 * DESCRIPTIONS
 *
 *   One factual sentence per page, written for a reader who sees the line without the page around it.
 *   Facts only: nothing here may promise what the catalogue or an owner decision does not (no
 *   ownership sentence, no turnaround, no "free consultation", no registration year). An amount is
 *   never typed: give the page a `priceId` and src/lib/llms.ts prints the catalogue price with the
 *   catalogue helpers, so the text cannot drift from src/data/pricing.ts.
 *
 *   A description names only what its page shows. Describe the page as it renders, in the page's own
 *   words, and never from a `url` field in pricing.ts: that field says which page an item points at,
 *   not that the page lists the item (book and magazine layout point at the print page, app icon design
 *   at the logo page, and neither page shows them). site-routes.test.ts renders every hand-written
 *   route and fails when a description uses a word the page does not, or a priced line shows an amount
 *   the page does not.
 *
 * This module reads the file system, so it is for server code only (the sitemap, the llms route and
 * tests). Do not import it from a client component.
 */
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { MetadataRoute } from 'next';

import { BUSINESS } from '@/data/business';
import { AREA_PAGES, type AreaPage } from '@/data/area-pages';
import { CLUSTERS } from '@/data/guide-clusters';
import { STATIC_GUIDES } from '@/data/guide-hub';
import { lastModifiedFor } from '@/data/page-meta';
import { priceItem } from '@/data/faqs/catalogue';
import { readPostDates, type ReadDate } from '@/lib/blog';

export type RouteKind = 'core' | 'pricing' | 'area' | 'guide' | 'legal';

/**
 * The llms.txt section a route is listed under. The sitemap ignores it. "guides" is printed inside the
 * Optional section (src/lib/llms.ts), so it is a section of the registry but not a heading of its own.
 */
export const LLMS_SECTION_IDS = ['about', 'web', 'services', 'guides', 'areas', 'optional'] as const;
export type LlmsSection = (typeof LLMS_SECTION_IDS)[number];

export interface SiteRoute {
  /** Absolute path with no trailing slash: "/" for the homepage, "/pricing/seo-pretoria" for a price page. */
  path: string;
  kind: RouteKind;
  /** Short human label: the link text in llms.txt. */
  title: string;
  /** One factual sentence. For a guide, its front-matter excerpt. */
  description: string;
  /** Where llms.txt lists it. */
  section: LlmsSection;
  /** Catalogue id of the headline price to print beside the description. It always has an amount. */
  priceId?: string;
  /** The day the page last changed, YYYY-MM-DD. Undefined when no honest date exists. */
  updated?: string;
  /** Guides: the id of the first cluster in guide-clusters.ts that holds the guide. Absent when it is in none. */
  cluster?: string;
  /** Areas: whether the studio meets clients there in person or works remotely. */
  coverage?: AreaPage['coverage'];
  /** Areas: what the page is about, as AreaPage.kind says. */
  service?: AreaPage['kind'];
}

export const BLOG_PATH = '/creative-industry-blog-pretoria';
export const BLOG_DIR = 'src/content/blog';

/**
 * Pages that exist but are kept out of the sitemap and llms.txt on purpose, each with the reason.
 * site-routes.test.ts checks every entry is still true, and that nothing here is also in the registry.
 */
export const EXCLUDED_ROUTES: Readonly<Record<string, string>> = {
  '/join-our-team-pretoria':
    'noindex (owner decision D9): the page advertises no roles, so it stays out of search results, the sitemap and llms.txt',
};

/* ------------------------------------------------------------------ */
/* Top-level pages                                                     */
/* ------------------------------------------------------------------ */

type PageSpec = {
  path: string;
  kind: 'core' | 'legal';
  section: LlmsSection;
  title: string;
  description: string;
  priceId?: string;
};

/**
 * Hand-listed top-level pages, in the order llms.txt prints them within a section (and the sitemap lists
 * them). The web design page is the first entry of its section on purpose: /web-design-pretoria is the
 * page that owns "web design in Pretoria", and /pricing/website-design-pretoria owns cost and packages.
 *
 * Not listed on purpose: /join-our-team-pretoria is noindex (EXCLUDED_ROUTES).
 */
const CORE_PAGES: readonly PageSpec[] = [
  // About the studio
  {
    path: '/',
    kind: 'core',
    section: 'about',
    title: 'WL CreationX homepage',
    description:
      'Graphic design, branding, web design, packaging, video and photography from a studio in Waterkloof Glen, Pretoria, founded in 2013.',
  },
  {
    path: '/about-graphic-design-company-pretoria',
    kind: 'core',
    section: 'about',
    title: 'About WL CreationX',
    description: 'Who the studio is, how it works and what it does, with its address and hours.',
  },
  {
    path: '/get-in-touch-pretoria',
    kind: 'core',
    section: 'about',
    title: 'Contact',
    description:
      'Phone, WhatsApp, email and a message form for quotes, with the studio address, hours and directions.',
  },
  {
    path: '/service-areas-pretoria',
    kind: 'core',
    section: 'about',
    title: 'Service areas',
    description:
      'Where the studio works in person (the Pretoria metro) and where it works remotely, by city and province.',
  },
  {
    path: '/project-showcase-pretoria',
    kind: 'core',
    section: 'about',
    title: 'Project showcase',
    // The page itself carries no rand amount: its "Prices for work like this" section links to the price pages.
    description: 'Logo design and packaging design projects from the studio, with links to the prices for work like this.',
  },

  // Web design: the agency page first
  {
    path: '/web-design-pretoria',
    kind: 'core',
    section: 'web',
    title: 'Web design in Pretoria',
    description:
      'How a website project runs, what the studio builds (business websites, catalogue sites and online shops), who holds the domain and logins, and where it works.',
    priceId: 'website',
  },

  // Services
  {
    path: '/pricing',
    kind: 'core',
    section: 'services',
    title: 'Pricing and packages',
    description: 'The full price list for design, web, marketing, video and photography, with the packages for each service.',
  },
  {
    path: '/logo-design-pretoria',
    kind: 'core',
    section: 'services',
    title: 'Logo design in Pretoria',
    // The page sells four tiers: a redraw and two, four and six concepts. App icon design is a catalogue item
    // whose pricing.ts url points here, but this page does not show it, so it is not named.
    description: 'Logo design in packages of two, four or six concepts, plus logo redraws.',
    priceId: 'logo-2',
  },
  {
    path: '/branding-solutions-pretoria',
    kind: 'core',
    section: 'services',
    title: 'Brand identity design',
    description: 'Six fixed-price brand identity packages, from Standard Essentials to Illustrative Extended.',
    priceId: 'brand-standard-essentials',
  },
  {
    path: '/service-bundles-pretoria',
    kind: 'core',
    section: 'services',
    title: 'Brand packages and bundles',
    description: 'Startup, Professional and Enterprise brand packages, and monthly digital marketing plans.',
    priceId: 'bundle-startup',
  },
  {
    path: '/photography-services-pretoria',
    kind: 'core',
    section: 'services',
    title: 'Photography services',
    description: 'Photography for businesses in Pretoria and Centurion: product, corporate team, event and property shoots.',
    priceId: 'photo-product',
  },
  {
    path: '/videography-services-pretoria',
    kind: 'core',
    section: 'services',
    title: 'Videography services',
    description: 'Video production: event coverage, brand story films and corporate video, filmed in Pretoria and Centurion.',
    priceId: 'video-event',
  },
  {
    path: '/digital-marketing-services-pretoria',
    kind: 'core',
    section: 'services',
    title: 'Digital marketing services',
    description: 'Monthly SEO, Google Ads management, email marketing and social media design, with monthly retainers.',
    priceId: 'email-essential',
  },

  // The guides library
  {
    path: BLOG_PATH,
    kind: 'core',
    section: 'guides',
    title: 'Design, branding and web guides',
    description:
      "The guides library: what logos, websites, print, video and marketing cost from the studio's own price list, and how to brief and choose a designer.",
  },

  // Policies: secondary links, so llms.txt files them under Optional
  {
    path: '/legal-terms-pretoria',
    kind: 'legal',
    section: 'optional',
    title: 'Terms of service',
    description: 'The terms for quotes, payment, revisions and delivery.',
  },
  {
    path: '/data-protection-policy-pretoria',
    kind: 'legal',
    section: 'optional',
    title: 'Privacy and data protection policy',
    description:
      'How WL CreationX collects, uses and protects personal information under the Protection of Personal Information Act (POPIA).',
  },
  {
    path: '/website-cookie-guidelines-pretoria',
    kind: 'legal',
    section: 'optional',
    title: 'Cookie policy',
    description: 'How this website uses cookies and how to manage them in your browser settings.',
  },
];

/* ------------------------------------------------------------------ */
/* /pricing/* pages                                                    */
/* ------------------------------------------------------------------ */

type PricingSpec = {
  slug: string;
  section: 'web' | 'services';
  title: string;
  description: string;
  priceId: string;
};

/**
 * The /pricing/<slug> pages that exist on disk, topic by topic. The web pages come first because they
 * sit in the Web design section of llms.txt.
 *
 * The old thin duplicates (event-branding-pretoria, infographic-design-pretoria,
 * interactive-digital-publication(s)-..., internal-communications-pretoria, investor-relations-pretoria,
 * presentation-design-pretoria, sustainability-esg-reports-pretoria and the top-level
 * annual-report-design-and-print page) 308-redirect to the pages below, so they must NOT be listed.
 */
const PRICING_PAGES: readonly PricingSpec[] = [
  // Web
  {
    slug: 'website-design-pretoria',
    section: 'web',
    title: 'Website design prices and packages',
    description:
      'Business websites in three-, six- and nine-page packages, a catalogue website and online shops, with what each package includes.',
    priceId: 'website',
  },
  {
    slug: 'ecommerce-pretoria',
    section: 'web',
    title: 'E-commerce website prices',
    description:
      'Basic, Advanced and Premium online shop packages; payment gateway integration, inventory management and custom features are priced separately.',
    priceId: 'ecommerce',
  },
  {
    slug: 'website-maintenance-pretoria',
    section: 'web',
    title: 'Website maintenance plans',
    description: 'Monthly Essential, Professional and Enterprise maintenance plans for updates, security monitoring and backups.',
    priceId: 'maintenance-essential',
  },
  {
    slug: 'custom-development-pretoria',
    section: 'web',
    title: 'Custom development prices',
    description: 'Custom web applications, API and integration work and enterprise systems, each scoped before a price is confirmed.',
    priceId: 'custom-api-integration',
  },
  {
    slug: 'mobile-solutions-pretoria',
    section: 'web',
    title: 'Mobile solutions prices',
    description:
      'Mobile-first websites, progressive web apps and custom mobile solutions, with app discovery as the first step on a native iOS or Android app.',
    priceId: 'mobile-first-site',
  },

  // Graphic design, print and packaging
  {
    slug: 'graphic-design-pretoria',
    section: 'services',
    title: 'Graphic design prices',
    description: 'Logos, corporate identity packs, business stationery, brand guidelines and design packages; printing is not included.',
    priceId: 'design-essential',
  },
  {
    slug: 'marketing-materials-pretoria',
    section: 'services',
    title: 'Marketing materials prices',
    description: 'Essential, Professional and Enterprise marketing material packages, with single items such as flyers priced on their own.',
    priceId: 'materials-essential',
  },
  {
    slug: 'print-design-pretoria',
    section: 'services',
    title: 'Print design prices',
    // The cards are the page's own: flyer, poster, brochure, company folder, menu, calendar, pull-up banner,
    // signage and vehicle branding. Book and magazine layout are priced on /book-layout-design-pretoria, so
    // they are not named here even though pricing.ts points their url at this page.
    description:
      'Flyers, posters, brochures, company folders, menus, calendars, pull-up banners, signage and vehicle branding designed for print; printing is bought in from trade printers and quoted separately.',
    priceId: 'flyer',
  },
  {
    slug: 'packaging-design-pretoria',
    section: 'services',
    title: 'Packaging design prices',
    description: "Label, sleeve and carton design for single products and for ranges, built on your printer's dieline.",
    priceId: 'packaging',
  },

  // Reports and documents
  {
    slug: 'presentation-design-services-pretoria',
    section: 'services',
    title: 'Presentation design prices',
    description: 'PowerPoint concept packs, professional decks and executive presentations.',
    priceId: 'powerpoint',
  },
  {
    slug: 'annual-report-design-and-print-pretoria',
    section: 'services',
    title: 'Annual report design prices',
    description: 'Annual report design priced by page count, with the financials typeset and print managed; integrated reports are quoted on request.',
    priceId: 'annual-report',
  },
  {
    slug: 'sustainability-esg-report-design-services-pretoria',
    section: 'services',
    title: 'Sustainability and ESG report design prices',
    description: 'Basic ESG reports, full sustainability reports and integrated annual and ESG reports.',
    priceId: 'esg-report-basic',
  },
  {
    slug: 'investor-relations-material-design-services-pretoria',
    section: 'services',
    title: 'Investor relations design prices',
    description: 'Investor decks, results presentations and shareholder reports with styled financial charts and tables.',
    priceId: 'ir-deck-basic',
  },
  {
    slug: 'infographic-data-visualization-design-pretoria',
    section: 'services',
    title: 'Infographic and data visualisation prices',
    description: 'Infographics, data visualisation sets and visual storytelling.',
    priceId: 'infographic',
  },
  {
    slug: 'interactive-digital-publication-interactive-pdf-design-pretoria',
    section: 'services',
    title: 'Interactive PDF and digital publication prices',
    description: 'Interactive PDFs, digital publications and enterprise publications.',
    priceId: 'interactive-pdf-starter',
  },
  {
    slug: 'internal-communications-design-pretoria',
    section: 'services',
    title: 'Internal communications design prices',
    description: 'Internal memos, staff newsletters, communications packs and campaign packs.',
    priceId: 'internal-memo',
  },
  {
    slug: 'event-branding-design-pretoria',
    section: 'services',
    title: 'Event branding design prices',
    description: 'Event branding packs with backdrops, banners, signage and print-ready artwork.',
    priceId: 'event-branding',
  },

  // Words
  {
    slug: 'copywriting-services-pretoria-johannesburg',
    section: 'services',
    title: 'Copywriting prices',
    description: 'Copywriting priced by the page and written to your brief.',
    priceId: 'copywriting',
  },
  {
    slug: 'copy-editing-services-pretoria-johannesburg',
    section: 'services',
    title: 'Copy editing and proofreading prices',
    description: 'Copy editing and proofreading priced by the page: a grammar, consistency and tone edit of copy you already have.',
    priceId: 'copy-editing',
  },
  {
    slug: 'transcription-services-pretoria-johannesburg',
    section: 'services',
    title: 'Transcription prices',
    description: 'Typed transcripts of clear audio, priced by the minute, with speaker labels where needed.',
    priceId: 'transcription',
  },

  // Photography and video
  {
    slug: 'photography-pretoria',
    section: 'services',
    title: 'Photography session prices',
    description: 'Basic, Standard and Premium photography sessions, with edited images in an online gallery.',
    priceId: 'photo-session-basic',
  },
  {
    slug: 'product-photography-pretoria',
    section: 'services',
    title: 'Product photography prices',
    description: 'Starter, Business and Premium product photography packages, each with its own product count.',
    priceId: 'photo-product',
  },
  {
    slug: 'corporate-video-pretoria',
    section: 'services',
    title: 'Corporate video prices',
    description: 'Corporate video packages, animated logo stings and explainer videos.',
    priceId: 'corporate-video-starter',
  },
  {
    slug: 'drone-video-pretoria',
    section: 'services',
    title: 'Drone video prices',
    description: 'Starter, Business and Premium drone video packages; each price covers the aerial shoot and the edit.',
    priceId: 'drone-starter',
  },

  // Digital marketing
  {
    slug: 'seo-pretoria',
    section: 'services',
    title: 'SEO prices',
    description: 'Monthly Essential, Professional and Enterprise SEO packages, with local SEO setup, technical audits and e-commerce SEO sold on their own.',
    priceId: 'seo-essential',
  },
  {
    slug: 'google-ads-pretoria',
    section: 'services',
    title: 'Google Ads management prices',
    description: 'Monthly Starter, Growth and Enterprise management packages; the fees are for management only and ad spend is paid to Google.',
    priceId: 'google-ads-starter',
  },
  {
    slug: 'social-media-pretoria',
    section: 'services',
    title: 'Social media design prices',
    description: 'Monthly Essential, Professional and Premium social media design packages, with profile setup and story templates priced separately.',
    priceId: 'social-essential',
  },
  {
    slug: 'email-marketing-pretoria',
    section: 'services',
    title: 'Email marketing prices',
    description: 'Monthly Essential, Professional and Enterprise email marketing packages; a one-time campaign and automation setup are priced separately.',
    priceId: 'email-essential',
  },
  {
    slug: 'content-marketing-pretoria',
    section: 'services',
    title: 'Content marketing prices',
    description: 'Monthly Essential, Professional and Enterprise content marketing packages; a content audit and copywriting are priced separately.',
    priceId: 'content-essential',
  },
];

/* ------------------------------------------------------------------ */
/* Area pages                                                          */
/* ------------------------------------------------------------------ */

/**
 * The studio's own Pretoria service pages. They are entries in AREA_PAGES (one template renders them), but
 * each is the page for one service in the home city, not a page for another place, so llms.txt lists them
 * under "Services and prices" with a catalogue price. Every AREA_PAGES entry whose placeName is Pretoria
 * must have a line here (site-routes.test.ts): a service page cannot go without a price line.
 */
export const PRETORIA_SERVICE_PAGES: Readonly<Record<string, { description: string; priceId: string }>> = {
  'company-profile-design-pretoria': {
    description: 'Company profile layouts for tenders and new clients, priced by the page.',
    priceId: 'company-profile',
  },
  'book-layout-design-pretoria': {
    description: 'Book and e-book layout and typesetting with cover design included, priced by the page.',
    priceId: 'book-layout',
  },
  'manuscript-editing-and-proofreading-pretoria': {
    description: 'Copy editing and proofreading for manuscripts, theses, reports and company documents, priced by the page.',
    priceId: 'copy-editing',
  },
  'video-editing-services-pretoria': {
    description: 'Video editing: you supply the footage and the studio cuts and grades it, with social video edits, subtitles and animated logo stings also available.',
    priceId: 'video-edit-only',
  },
  'signage-design-pretoria': {
    description: 'Design for shop signs, boards, wall graphics and vehicle branding, laid out for your installer.',
    priceId: 'signage',
  },
  'wedding-and-event-invitation-design-pretoria': {
    description: 'Wedding and event invitation suites with RSVP and information cards and a WhatsApp version.',
    priceId: 'invitation-suite',
  },
  'cv-design-pretoria': {
    description: 'CV and résumé design with a matching cover letter page.',
    priceId: 'cv-design',
  },
  'banner-design-pretoria': {
    description: 'Pull-up banner design with print-ready artwork at full size, and web banner ad sets.',
    priceId: 'pullup-banner',
  },
  'corporate-gift-and-merchandise-artwork-pretoria': {
    description: "Artwork for corporate gifts and branded merchandise, laid out on each supplier's template.",
    priceId: 'corporate-gift-artwork',
  },
  'mobile-app-development-pretoria': {
    description: 'Mobile app development: progressive web apps, and native iOS and Android apps that start with a paid discovery stage and a written specification.',
    priceId: 'app-discovery',
  },
};

/**
 * The tag every remote area page gets. It is one word because there are over forty of them and a sentence
 * repeated forty times says nothing the page does not: llms.txt explains once, above the list, that remote
 * means the work is done from the Pretoria studio by video call, email and courier, and that on-site work is
 * by arrangement with travel agreed first. Do not add a page-specific claim to it.
 */
const REMOTE_NOTE = 'Remote.';

function areaNote(area: AreaPage): string {
  if (area.coverage === 'remote') return REMOTE_NOTE;
  // Centurion and Pretoria East count as Pretoria, so a client there meets the studio in person.
  return area.placeName === 'Pretoria'
    ? 'In person at the Pretoria studio.'
    : `In person at the Pretoria studio; ${area.placeName} counts as Pretoria.`;
}

/* ------------------------------------------------------------------ */
/* Guides                                                              */
/* ------------------------------------------------------------------ */

/** A front-matter date as a plain day, the way getPostDates in src/lib/blog.ts writes it. */
const day = (d: ReadDate): string => d.parsed.toISOString().slice(0, 10);

/** The first cluster that holds a guide, and where it sits in that cluster. A guide in no cluster has none. */
function clusterOf(slug: string): { id: string; index: number; position: number } | undefined {
  for (let index = 0; index < CLUSTERS.length; index += 1) {
    const position = CLUSTERS[index].guides.findIndex((g) => g.slug === slug);
    if (position !== -1) return { id: CLUSTERS[index].id, index, position };
  }
  return undefined;
}

const oneLine = (value: string): string => value.replace(/\s+/g, ' ').trim();
/** A front-matter field as one line of text, or '' when it is missing or not a string. */
const field = (value: unknown): string => (typeof value === 'string' ? oneLine(value) : '');

/**
 * The MDX guides in a folder, with title, excerpt and dates read from their front matter.
 *
 * A post is listed only when the guide page would serve it. getPostBySlug in src/lib/blog.ts returns null
 * for a file whose front matter will not parse and for one with no real `date`, and the [slug] page then
 * calls notFound(), so listing that URL would put a 404 in the sitemap and in llms.txt. Such a post is left
 * out here and the checks that own it fail instead: the "every MDX guide is listed" test in
 * site-routes.test.ts, articles.test.ts and the guide checker all name the file.
 */
function readGuides(blogDir: string): SiteRoute[] {
  let files: string[];
  try {
    files = fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx')).sort();
  } catch {
    return [];
  }
  const guides: SiteRoute[] = [];
  for (const file of files) {
    const slug = file.slice(0, -'.mdx'.length);
    let data: Record<string, unknown>;
    try {
      data = matter(fs.readFileSync(path.join(blogDir, file), 'utf8')).data;
    } catch {
      continue; // front matter that will not parse: the guide page is a 404
    }
    const dates = readPostDates(data);
    if (!dates) continue; // no real publish date: the guide page is a 404
    const updated = day(dates.updated ?? dates.published);
    const cluster = clusterOf(slug);
    guides.push({
      path: `${BLOG_PATH}/${slug}`,
      kind: 'guide' as const,
      title: field(data.title) || slug.replace(/-/g, ' '),
      description: field(data.excerpt),
      section: 'guides' as const,
      updated,
      ...(cluster ? { cluster: cluster.id } : {}),
    });
  }
  return guides;
}

/** Guides that are routes, not MDX files: today the History article. */
function staticGuides(): SiteRoute[] {
  return Object.values(STATIC_GUIDES).map((guide) => {
    const pagePath = `${BLOG_PATH}/${guide.slug}`;
    const updated = lastModifiedFor(pagePath);
    const cluster = clusterOf(guide.slug);
    return {
      path: pagePath,
      kind: 'guide' as const,
      title: oneLine(guide.title),
      description: oneLine(guide.excerpt),
      section: 'guides' as const,
      ...(updated ? { updated } : {}),
      ...(cluster ? { cluster: cluster.id } : {}),
    };
  });
}

/** Cluster order, then the order inside the cluster, then guides in no cluster by title. */
function sortGuides(guides: SiteRoute[]): SiteRoute[] {
  const slugOf = (route: SiteRoute) => route.path.slice(BLOG_PATH.length + 1);
  const rank = (route: SiteRoute) => {
    const found = clusterOf(slugOf(route));
    return found ? [found.index, found.position] : [Number.MAX_SAFE_INTEGER, 0];
  };
  return [...guides].sort((a, b) => {
    const [ai, ap] = rank(a);
    const [bi, bp] = rank(b);
    return ai - bi || ap - bp || a.title.localeCompare(b.title);
  });
}

/* ------------------------------------------------------------------ */
/* The registry                                                        */
/* ------------------------------------------------------------------ */

const withDate = (pagePath: string): { updated?: string } => {
  const updated = lastModifiedFor(pagePath);
  return updated ? { updated } : {};
};

function areaRoute(area: AreaPage): SiteRoute {
  const pagePath = `/${area.slug}`;
  const shared = {
    path: pagePath,
    kind: 'area' as const,
    title: oneLine(area.linkLabel),
    coverage: area.coverage,
    service: area.kind,
    ...withDate(pagePath),
  };
  const service = PRETORIA_SERVICE_PAGES[area.slug];
  if (service) return { ...shared, section: 'services', description: service.description, priceId: service.priceId };
  return { ...shared, section: 'areas', description: areaNote(area) };
}

/**
 * Fails loudly on a duplicate path or on a price id that is missing or has no amount: either would ship a
 * wrong file. siteRoutes() runs it, so a mistake in the lists above fails `next build`, not a crawler.
 * Returns the routes it was given.
 */
export function assertValidRoutes(routes: SiteRoute[]): SiteRoute[] {
  const seen = new Set<string>();
  for (const route of routes) {
    if (seen.has(route.path)) throw new Error(`site-routes: ${route.path} is listed twice. A page has one entry.`);
    seen.add(route.path);
    if (route.priceId && priceItem(route.priceId).amount === null) {
      throw new Error(`site-routes: ${route.path} uses price id "${route.priceId}", which has no amount in pricing.ts, so it cannot print a price.`);
    }
  }
  return routes;
}

/**
 * Every public URL, once, in sitemap order: top-level pages, price pages, guides, then area pages.
 * `blogDir` is for tests that point it at a folder of fixture posts.
 */
export function siteRoutes(options: { blogDir?: string } = {}): SiteRoute[] {
  const blogDir = options.blogDir ?? path.join(process.cwd(), BLOG_DIR);
  const pages: SiteRoute[] = CORE_PAGES.map((page) => ({ ...page, ...withDate(page.path) }));
  const pricing: SiteRoute[] = PRICING_PAGES.map((page) => {
    const pagePath = `/pricing/${page.slug}`;
    return {
      path: pagePath,
      kind: 'pricing' as const,
      title: page.title,
      description: page.description,
      section: page.section,
      priceId: page.priceId,
      ...withDate(pagePath),
    };
  });
  const guides = sortGuides([...readGuides(blogDir), ...staticGuides()]);
  const areas = AREA_PAGES.map(areaRoute);
  return assertValidRoutes([...pages, ...pricing, ...guides, ...areas]);
}

/** The full URL of a path on the studio's domain. The homepage keeps its trailing slash, as the sitemap always wrote it. */
export const routeUrl = (routePath: string): string => `${BUSINESS.url}${routePath}`;

/**
 * The sitemap, one entry per route. `lastModified` is the route's real date as a plain day, and a route
 * with no date has no `lastModified` key at all. No priority and no changeFrequency: Google ignores both.
 */
export function sitemapEntries(routes: readonly SiteRoute[]): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: routeUrl(route.path),
    ...(route.updated ? { lastModified: route.updated } : {}),
  }));
}
