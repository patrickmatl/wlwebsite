// Structured-data and breadcrumb helpers.
//
// Removed 2026-12-01 as unused: generateServiceSchema (it carried its own copy
// of the organisation and a blanket areaServed of "South Africa") and
// generateBreadcrumbSchema. A Service node should point at the one LocalBusiness
// by reference, { '@id': `${BUSINESS.url}/#business` }, never carry a copy of it.
// The site-wide breadcrumb list is built in BreadcrumbJsonLd.

// Define base types for Schema.org structures
type WithContext = {
  '@context': 'https://schema.org';
  '@type': string;
};

type SchemaFAQPage = WithContext & {
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }>;
};

export type RelatedService = {
  href: string;
  anchor: string;
  title: string;
  description: string;
};

/**
 * FAQPage JSON-LD, as a string that is safe inside a <script> element. Pass the
 * SAME array the page renders as its visible FAQ, never a second hand-written
 * list: a question that exists only in the markup is hidden text.
 *
 * Both safety checks live here, so a page that calls this cannot forget them:
 *  - Every "<" is written as its JSON escape, so an answer that contains
 *    "</script>" cannot close the tag early. JSON.parse of the result returns the
 *    text the page shows.
 *  - An empty list throws. An FAQPage with no questions is invalid structured
 *    data, and a stopped build is better than a published page that carries one.
 *    A page with no FAQ must not render this script at all.
 */
export const generateFAQSchema = (faqs: Array<{ question: string; answer: string }>): string => {
  if (faqs.length === 0) {
    throw new Error('generateFAQSchema: the list is empty. A page with no FAQ must not render an FAQPage script.');
  }

  const schema: SchemaFAQPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return JSON.stringify(schema).replace(/</g, '\\u003c');
};

/* ------------------------------------------------------------------ */
/* Breadcrumbs                                                         */
/* ------------------------------------------------------------------ */
/*
 * The visible trail (Navigation/Breadcrumb.tsx) and its BreadcrumbList JSON-LD
 * (BreadcrumbJsonLd.tsx) both build from breadcrumbTrail(), so a label can
 * never read one way on the page and another way in the markup.
 */

/**
 * Parent paths that are real pages. Any other parent segment (the bare city in
 * a retired /pretoria/graphic-design URL, for example) is plain text with no
 * link and no schema URL, so the trail never points a crawler at a 404.
 *
 * List a parent only while it has live child pages: /pricing/* and the blog
 * posts. /service-areas-pretoria and /digital-marketing-services-pretoria lost
 * their child routes, so a deeper path under either now 404s or redirects.
 */
const BREADCRUMB_PAGES = new Set(['/pricing', '/creative-industry-blog-pretoria']);

export type Crumb = {
  /** Label shown to the reader and written into the JSON-LD. */
  name: string;
  /** Path up to and including this segment, for example /pricing/website-design-pretoria. */
  path: string;
  /** True when this parent path is a real page that may carry a link. */
  linkable: boolean;
};

/**
 * Words that a plain "capital first letter" gets wrong: acronyms and one brand
 * name. Keys are the lower-case slug word. Add a word here when a new slug
 * needs it (the label and the JSON-LD name both come from this one helper).
 */
const WORD_FORMS = new Map<string, string>([
  ['cv', 'CV'],
  ['esg', 'ESG'],
  ['faq', 'FAQ'],
  ['ngos', 'NGOs'],
  ['pdf', 'PDF'],
  ['pwa', 'PWA'],
  ['seo', 'SEO'],
  ['whatsapp', 'WhatsApp'],
]);

/** Joining words that stay in lower case, except as the first word of a label. */
const SMALL_WORDS = new Set(['a', 'an', 'and', 'for', 'in', 'of', 'the', 'to', 'vs']);

/**
 * Reader-facing label for one URL segment.
 *
 * A slug that ends in -2026 keeps its URL for good (it is what other sites link
 * to), but the label shows 2027, the year the reader is planning for. Only the
 * label changes; the path in the trail is untouched.
 */
export function breadcrumbName(segment: string): string {
  return segment
    .replace(/-2026$/, '-2027')
    .split('-')
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase();
      const form = WORD_FORMS.get(lower);
      if (form) return form;
      if (index > 0 && SMALL_WORDS.has(lower)) return lower;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

/**
 * Labels the slug cannot give, keyed by the full path so one page changes and no
 * other does. The visible trail and the BreadcrumbList both read breadcrumbTrail(),
 * so they change together.
 *
 *  - The price page keeps the URL /pricing/website-design-pretoria, but the head
 *    phrase "web design Pretoria" belongs to /web-design-pretoria, so the price
 *    page's own crumb says what the page is for.
 *  - The other four would print the phrase their page's H1 does not use: the
 *    About page's H1 is "About WL CreationX", and the slug-made labels put the
 *    homepage's phrase into the trail.
 *
 * Exported read-only so a test can check that every key is a live page. A key for
 * a path that is renamed or retired would otherwise stop applying with no error.
 */
export const PATH_LABELS: ReadonlyMap<string, string> = new Map<string, string>([
  ['/pricing/website-design-pretoria', 'Website Prices'],
  ['/about-graphic-design-company-pretoria', 'About'],
  ['/photography-services-pretoria', 'Photography'],
  ['/videography-services-pretoria', 'Videography'],
  ['/service-bundles-pretoria', 'Brand Packages and Bundles'],
  // The hub's H1 is "Design, Branding and Web Guides" and the menu says "Guides"; the slug would read
  // "Creative Industry Blog Pretoria" in the trail of the hub and of every guide.
  ['/creative-industry-blog-pretoria', 'Guides'],
  ['/pricing/sustainability-esg-report-design-services-pretoria', 'Sustainability and ESG Report Design'],
  ['/pricing/interactive-digital-publication-interactive-pdf-design-pretoria', 'Interactive PDF Design'],
  ['/pricing/ecommerce-pretoria', 'E-commerce Website Prices'],
  ['/pricing/copy-editing-services-pretoria-johannesburg', 'Copy Editing'],
  ['/pricing/copywriting-services-pretoria-johannesburg', 'Copywriting'],
  ['/pricing/transcription-services-pretoria-johannesburg', 'Transcription'],
]);

/** The trail for a pathname, without the Home crumb. Empty for the homepage. */
export function breadcrumbTrail(pathname: string): Crumb[] {
  const segments = pathname.split('/').filter(Boolean);
  return segments.map((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join('/')}`;
    return { name: PATH_LABELS.get(path) ?? breadcrumbName(segment), path, linkable: BREADCRUMB_PAGES.has(path) };
  });
}

/**
 * Next renders a URL that matches no route under this internal segment name.
 * There is no page behind such a URL, so it gets no breadcrumb trail and no
 * BreadcrumbList. Pass the result of useSelectedLayoutSegments() from a
 * component rendered in the root layout.
 */
export const NOT_FOUND_SEGMENT = '/_not-found';

export function isNotFoundRender(layoutSegments: readonly string[] | null | undefined): boolean {
  return Array.isArray(layoutSegments) && layoutSegments[0] === NOT_FOUND_SEGMENT;
}

/**
 * The two first path segments that are applications with their own navigation:
 * the staff studio and the client portal.
 */
const APP_SEGMENTS: readonly string[] = ['studio', 'portal'];

/**
 * Whether a URL belongs to the studio or the client portal. ClientRootWrapper
 * leaves the site navigation, footer and cursor out there, and DeferredUI leaves
 * out the WhatsApp bubble, the call bar and the audio player. Both ask this one
 * function, so the two cannot disagree.
 *
 * It tests the first path SEGMENT, never a string prefix. A prefix test
 * ("/studio") also matches a marketing page whose slug only starts with the
 * word, such as /studio-photography-pretoria, which would then ship with no
 * navigation, no footer and no WhatsApp bubble.
 */
export function isAppPath(pathname: string | null | undefined): boolean {
  return APP_SEGMENTS.includes((pathname ?? '').split('/')[1] ?? '');
}

/**
 * First path segments that belong to applications, not to the marketing site:
 * the studio, the client portal, and the private quote and invoice links
 * (/q/<token> and /i/<token>). All four are noindex and blocked in robots.txt.
 * A trail there is noise, and for the two share links the token is part of the
 * path, so a trail would also print a private token into the page. The two share
 * links keep the site navigation and footer, so only the trail asks about all
 * four; isAppPath covers the first two.
 */
const APP_AREAS = new Set<string>([...APP_SEGMENTS, 'q', 'i']);

/**
 * Whether a page gets a visible trail and a BreadcrumbList. The visible trail
 * and the JSON-LD both ask this one function, so the two can never disagree.
 * No trail on the homepage, on a URL that matches no route, or in an app area.
 *
 * A URL inside a matched route that calls notFound() (an unknown blog slug)
 * renders inside that route, so this function cannot tell it from a real page.
 * Setting `export const dynamicParams = false` on the dynamic page sends
 * unknown params through the /_not-found render instead, which it does detect.
 */
export function showsBreadcrumb(
  pathname: string,
  layoutSegments?: readonly string[] | null,
): boolean {
  if (pathname === '/') return false;
  if (isNotFoundRender(layoutSegments)) return false;
  return !APP_AREAS.has(pathname.split('/')[1] ?? '');
}
