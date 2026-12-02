/**
 * Technical hygiene guards (work item W12).
 *
 * The redirect table, the breadcrumb labels and the LocalBusiness node each
 * changed in the December 2026 release, and none had a test. These checks fail
 * when a later edit brings back a redirect chain, a shadowed live page, a
 * breadcrumb label that says 2026, a wrongly capitalised acronym, a trail under the
 * 404 or the private share links, or a service area the studio does not serve
 * in person.
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

import { NOT_FOUND_SEGMENT, PATH_LABELS, breadcrumbName, breadcrumbTrail, isNotFoundRender, showsBreadcrumb } from '@/lib/schema';
import { BUSINESS, LOCAL_BUSINESS, MAP_LINKS, OPENING_HOURS_TEXT } from '@/data/business';
import { PILLAR_UPDATED } from '@/data/web-design-pillar';
import { sitemapEntries, type SiteRoute } from '@/lib/site-routes';
import sitemap from '@/app/sitemap';

const root = process.cwd();
const nodeRequire = createRequire(path.join(root, 'package.json'));

type Rule = { source: string; destination: string; permanent?: boolean };
type Matcher = (pathname: string) => false | Record<string, unknown>;

// Next's own matcher, so the rules are applied the way the server applies them.
// If a Next upgrade moves this file, change the path here.
const { getPathMatch } = nodeRequire('next/dist/shared/lib/router/utils/path-match.js') as {
  getPathMatch: (source: string, options: { removeUnnamedParams: boolean; strict: boolean; sensitive: boolean }) => Matcher;
};
const nextConfig = nodeRequire(path.join(root, 'next.config.js')) as {
  redirects: () => Promise<Rule[]>;
  headers: () => Promise<{ source: string; headers: { key: string; value: string }[] }[]>;
};

// Next's own name for the segment a URL with no route renders under. The layout looks for it by
// name (NOT_FOUND_SEGMENT in schema.ts), so a Next upgrade that renames it must fail a test, not
// quietly bring a breadcrumb trail back onto every 404. If an upgrade moves this file, change the path here.
const { UNDERSCORE_NOT_FOUND_ROUTE } = nodeRequire('next/dist/shared/lib/constants.js') as { UNDERSCORE_NOT_FOUND_ROUTE: string };

/* ---------------------------------------------------------------- routes */

const ROUTE_FILES = ['page.tsx', 'page.ts', 'route.tsx', 'route.ts'];

function collectRoutes(dir: string, segments: string[], out: string[]): void {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const name = entry.name;
      if (name.startsWith('_') || name.startsWith('@')) continue;
      const isGroup = name.startsWith('(') && name.endsWith(')');
      collectRoutes(path.join(dir, name), isGroup ? segments : [...segments, name], out);
    } else if (ROUTE_FILES.includes(entry.name)) {
      out.push('/' + segments.join('/'));
    }
  }
}

/** A page whose only job is to call redirect(): a fallback stub behind a real 308. */
function isRedirectStub(route: string): boolean {
  const file = path.join(root, 'src/app', route, 'page.tsx');
  if (!fs.existsSync(file)) return false;
  const text = fs.readFileSync(file, 'utf8');
  return text.length < 1500 && text.includes('edirect(');
}

const blogSlugs = fs
  .readdirSync(path.join(root, 'src/content/blog'))
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => f.slice(0, -'.mdx'.length));

const routes: string[] = [];
collectRoutes(path.join(root, 'src/app'), [], routes);
routes.push('/robots.txt', '/sitemap.xml');

/** Real pages. Redirect-only stubs are kept apart: they are meant to sit behind a 308. */
const livePaths = new Set<string>();
const stubPaths = new Set<string>();
for (const route of routes) {
  if (route === '/creative-industry-blog-pretoria/[slug]') {
    for (const slug of blogSlugs) livePaths.add('/creative-industry-blog-pretoria/' + slug);
  } else if (route.includes('[')) {
    livePaths.add(route.split('/').map((part) => (part.startsWith('[') ? 'sample' : part)).join('/'));
  } else if (isRedirectStub(route)) {
    stubPaths.add(route);
  } else {
    livePaths.add(route);
  }
}

/* ------------------------------------------------------------- redirects */

async function loadRules() {
  const rules = await nextConfig.redirects();
  const matchers = rules.map((rule) => ({
    rule,
    match: getPathMatch(rule.source, { removeUnnamedParams: true, strict: true, sensitive: false }),
  }));
  /** The rule Next would apply to this path: the first one that matches. */
  const firstMatch = (p: string): Rule | null => matchers.find((m) => m.match(p))?.rule ?? null;
  return { rules, firstMatch };
}

const CITIES = ['pretoria', 'centurion', 'menlyn', 'johannesburg', 'sandton', 'rosebank', 'cape-town', 'durban'];
const LEGACY_SERVICES = ['graphic-design', 'web-design', 'branding', 'packaging-design', 'marketing-materials'];

describe('redirect table (next.config.js)', () => {
  test('the legacy redirect families this release added are still there', async () => {
    const { firstMatch } = await loadRules();
    const expected: Record<string, string> = {
      '/blog': '/creative-industry-blog-pretoria',
      '/locations': '/service-areas-pretoria',
      '/locations/pretoria': '/service-areas-pretoria',
      '/about': '/about-graphic-design-company-pretoria',
      '/contact': '/get-in-touch-pretoria',
      '/privacy-policy': '/data-protection-policy-pretoria',
      '/terms': '/legal-terms-pretoria',
    };
    for (const [from, to] of Object.entries(expected)) {
      assert.equal(firstMatch(from)?.destination, to, `${from} must redirect to ${to}`);
    }
  });

  test('the four browser security headers are served on every path', async () => {
    const all = await nextConfig.headers();
    const rule = all.find((h) => h.source === '/:path*');
    assert.ok(rule, 'next.config.js headers() has no /:path* entry');
    const got = Object.fromEntries(rule.headers.map((h) => [h.key, h.value]));
    assert.equal(got['X-Content-Type-Options'], 'nosniff');
    assert.equal(got['X-Frame-Options'], 'SAMEORIGIN');
    assert.equal(got['Referrer-Policy'], 'strict-origin-when-cross-origin');
    assert.equal(got['Permissions-Policy'], 'camera=(), microphone=(), geolocation=()');
  });

  test('no source appears twice', async () => {
    const { rules } = await loadRules();
    const seen = new Set<string>();
    for (const rule of rules) {
      assert.ok(!seen.has(rule.source), `duplicate source ${rule.source}`);
      seen.add(rule.source);
    }
  });

  test('every destination is a live page and is not redirected again', async () => {
    const { rules, firstMatch } = await loadRules();
    for (const rule of rules) {
      if (rule.destination.startsWith('http')) continue;
      assert.notEqual(rule.source, rule.destination, `${rule.source} redirects to itself`);
      assert.ok(livePaths.has(rule.destination), `${rule.source} points at ${rule.destination}, which is not a live page`);
      const again = firstMatch(rule.destination);
      assert.equal(again, null, `${rule.source} -> ${rule.destination} -> ${again?.destination}: a chain`);
    }
  });

  test('no live page sits behind a redirect, and each stub page has a 308 in front of it', async () => {
    const { firstMatch } = await loadRules();
    for (const page of livePaths) {
      const rule = firstMatch(page);
      assert.equal(rule, null, `${page} is a live page but redirects to ${rule?.destination}`);
    }
    for (const stub of stubPaths) {
      if (stub.startsWith('/studio') || stub.startsWith('/portal')) continue;
      assert.ok(firstMatch(stub), `${stub} only calls redirect() and has no 308 in next.config.js`);
    }
  });

  test('all 40 legacy /city/service URLs reach a live page in one hop', async () => {
    const { firstMatch } = await loadRules();
    for (const city of CITIES) {
      for (const service of LEGACY_SERVICES) {
        const url = `/${city}/${service}`;
        const rule = firstMatch(url);
        assert.ok(rule, `${url} is not redirected`);
        assert.ok(livePaths.has(rule.destination), `${url} ends on ${rule.destination}, which is not a live page`);
        assert.equal(firstMatch(rule.destination), null, `${url} takes more than one hop`);
      }
    }
  });

  test('a web design URL ends on a web design page', async () => {
    const { firstMatch } = await loadRules();
    for (const city of CITIES) {
      const rule = firstMatch(`/${city}/web-design`);
      assert.ok(rule && rule.destination.startsWith('/web-design-'), `/${city}/web-design ends on ${rule?.destination}`);
    }
    for (const url of ['/services/web-design', '/services/website-design', '/digital-marketing-services-pretoria/web-design']) {
      assert.equal(firstMatch(url)?.destination, '/web-design-pretoria', url);
    }
  });

  test('the retired visual communication page goes to the graphic design price page', async () => {
    const { firstMatch } = await loadRules();
    assert.equal(firstMatch('/visual-communication-services-pretoria')?.destination, '/pricing/graphic-design-pretoria');
  });

  test('the sitemap gives the web design page the date its JSON-LD gives, and never a build time', async () => {
    const entries = await sitemap();
    const pillar = entries.find((e) => new URL(e.url).pathname === '/web-design-pretoria');
    assert.equal(pillar?.lastModified, PILLAR_UPDATED, 'sitemap lastmod and PILLAR_UPDATED must agree');
    for (const entry of entries) {
      if (entry.lastModified === undefined) continue;
      assert.match(String(entry.lastModified), /^\d{4}-\d{2}-\d{2}$/, `${entry.url}: lastmod must be a plain date, not a timestamp`);
    }
    // The sitemap is built from the route registry (src/lib/site-routes.ts), and every page now has a real date
    // (src/data/page-meta.ts for pages, front matter for guides), so no live URL goes without one. The rule that
    // a route with no date is written without a lastmod, never stamped with the build time, is the builder's, so
    // it is tried here on a route that has none.
    const undated: SiteRoute = { path: '/no-date', kind: 'core', title: 'No date', description: 'A page with no honest date.', section: 'optional' };
    const [written] = sitemapEntries([undated]);
    assert.equal(written.url, 'https://wlcreationx.co.za/no-date');
    assert.ok(!('lastModified' in written), 'a route with no known date carries no lastmod at all (it is not stamped with the build time)');
    for (const entry of entries) {
      assert.ok(!('priority' in entry) && !('changeFrequency' in entry), `${entry.url}: Google ignores priority and changefreq, so they are not written`);
    }
  });

  test('the sitemap lists no redirected URL and no URL without a page', async () => {
    const { firstMatch } = await loadRules();
    const entries = await sitemap();
    for (const entry of entries) {
      let pathname = new URL(entry.url).pathname;
      if (pathname.length > 1 && pathname.endsWith('/')) pathname = pathname.slice(0, -1);
      assert.equal(firstMatch(pathname), null, `the sitemap lists ${pathname}, which redirects`);
      assert.ok(livePaths.has(pathname), `the sitemap lists ${pathname}, which has no page`);
    }
  });
});

/* ----------------------------------------------------------- breadcrumbs */

const BAD_ACRONYM_FORMS = new Set(['Cv', 'Esg', 'Pdf', 'Pwa', 'Ngos', 'Whatsapp', 'Seo', 'Faq']);

describe('breadcrumb labels and trail rules', () => {
  test('a -2026 slug reads 2027 in the label and keeps its path', () => {
    assert.equal(breadcrumbName('graphic-design-cost-pretoria-2026'), 'Graphic Design Cost Pretoria 2027');
    const trail = breadcrumbTrail('/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026');
    assert.equal(trail[1].path, '/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026');
    assert.equal(trail[1].name, 'Graphic Design Cost Pretoria 2027');
  });

  test('acronyms, the WhatsApp brand name and small words are written correctly', () => {
    assert.equal(breadcrumbName('cv-design-pretoria'), 'CV Design Pretoria');
    assert.equal(breadcrumbName('sustainability-esg-report-design-services-pretoria'), 'Sustainability ESG Report Design Services Pretoria');
    assert.equal(breadcrumbName('interactive-digital-publication-interactive-pdf-design-pretoria'), 'Interactive Digital Publication Interactive PDF Design Pretoria');
    assert.equal(breadcrumbName('pwa-vs-native-app-which-to-build'), 'PWA vs Native App Which to Build');
    assert.equal(breadcrumbName('graphic-design-for-ngos-nonprofits-south-africa'), 'Graphic Design for NGOs Nonprofits South Africa');
    assert.equal(breadcrumbName('digital-wedding-invitations-and-whatsapp-guide'), 'Digital Wedding Invitations and WhatsApp Guide');
    assert.equal(breadcrumbName('seo-pretoria'), 'SEO Pretoria');
    assert.equal(breadcrumbName('what-goes-in-an-annual-report-south-africa'), 'What Goes in an Annual Report South Africa');
    // A word that is also an Object property must not turn into a function.
    assert.equal(breadcrumbName('constructor-toString'), 'Constructor ToString');
  });

  test('no live page or guide gets a label with 2026 in it or an unformatted acronym', () => {
    const segments = new Set<string>();
    for (const page of [...livePaths, ...stubPaths]) for (const part of page.split('/').filter(Boolean)) segments.add(part);
    for (const segment of segments) {
      const label = breadcrumbName(segment);
      assert.ok(!label.includes('2026'), `${segment} -> ${label}`);
      assert.ok(!label.split(' ').some((word) => BAD_ACRONYM_FORMS.has(word)), `${segment} -> ${label}`);
    }
  });

  test('six pages carry a label of their own: the price page, About, photography, videography, bundles and the guides hub', () => {
    assert.equal(breadcrumbTrail('/pricing/website-design-pretoria')[1].name, 'Website Prices');
    assert.equal(breadcrumbTrail('/web-design-pretoria')[0].name, 'Web Design Pretoria');
    assert.equal(breadcrumbTrail('/about-graphic-design-company-pretoria')[0].name, 'About');
    assert.equal(breadcrumbTrail('/photography-services-pretoria')[0].name, 'Photography');
    assert.equal(breadcrumbTrail('/videography-services-pretoria')[0].name, 'Videography');
    assert.equal(breadcrumbTrail('/service-bundles-pretoria')[0].name, 'Brand Packages and Bundles');
    assert.equal(breadcrumbTrail('/creative-industry-blog-pretoria')[0].name, 'Guides');
  });

  test('every path with a label of its own is a live page, so the label can never go quiet', () => {
    assert.ok(PATH_LABELS.size >= 5, 'the five labels above are expected to exist');
    for (const [pagePath, label] of PATH_LABELS) {
      assert.ok(livePaths.has(pagePath), `${pagePath} has a breadcrumb label but is not a live page`);
      assert.ok(!label.includes('2026'), `${pagePath} -> ${label}`);
      const trail = breadcrumbTrail(pagePath);
      assert.equal(trail[trail.length - 1].name, label, pagePath);
    }
  });

  test('the 404 segment the layout looks for is the one Next uses', () => {
    assert.equal(NOT_FOUND_SEGMENT, UNDERSCORE_NOT_FOUND_ROUTE);
  });

  test('a live page keeps its trail when the layout reports its segments, or reports none', () => {
    assert.deepEqual(breadcrumbTrail('/'), []);
    assert.equal(showsBreadcrumb('/pricing/seo-pretoria', ['pricing', 'seo-pretoria']), true);
    assert.equal(showsBreadcrumb('/pricing/seo-pretoria', null), true);
    assert.equal(showsBreadcrumb('/pricing/seo-pretoria'), true);
    assert.equal(isNotFoundRender(null), false);
    assert.equal(isNotFoundRender(undefined), false);
    assert.equal(isNotFoundRender([]), false);
    // The same URL, rendered as a 404, has none.
    assert.equal(showsBreadcrumb('/pricing/seo-pretoria', [NOT_FOUND_SEGMENT]), false);
  });

  test('only real parent pages are linkable', () => {
    assert.equal(breadcrumbTrail('/pricing/seo-pretoria')[0].linkable, true);
    assert.equal(breadcrumbTrail('/creative-industry-blog-pretoria/x')[0].linkable, true);
    assert.equal(breadcrumbTrail('/pretoria/graphic-design')[0].linkable, false);
  });

  test('no trail on the homepage, under a 404, or in the studio, portal and private links', () => {
    assert.equal(isNotFoundRender(['/_not-found']), true);
    assert.equal(isNotFoundRender(['pricing', 'seo-pretoria']), false);
    assert.equal(showsBreadcrumb('/', []), false);
    assert.equal(showsBreadcrumb('/not-a-page', ['/_not-found']), false);
    for (const url of ['/studio', '/studio/contacts/abc', '/portal/login', '/q/abc123', '/i/abc123']) {
      assert.equal(showsBreadcrumb(url, []), false, url);
    }
    for (const url of ['/pricing/seo-pretoria', '/interactive-thing', '/quote-guide', '/studio-photography']) {
      assert.equal(showsBreadcrumb(url, []), true, url);
    }
  });

  test('the visible trail and the JSON-LD both use the shared helpers', () => {
    for (const file of ['src/components/Navigation/Breadcrumb.tsx', 'src/components/BreadcrumbJsonLd.tsx']) {
      const text = fs.readFileSync(path.join(root, file), 'utf8');
      assert.ok(text.includes('showsBreadcrumb('), `${file} must call showsBreadcrumb()`);
      assert.ok(text.includes('breadcrumbTrail('), `${file} must call breadcrumbTrail()`);
    }
  });
});

/* ---------------------------------------------------- LocalBusiness node */

describe('LocalBusiness node (business.ts)', () => {
  test('areaServed is the Pretoria metro plus South Africa and nothing else', () => {
    const names = LOCAL_BUSINESS.areaServed.map((area) => area.name).sort();
    assert.deepEqual(names, ['Centurion', 'Pretoria', 'Pretoria East', 'South Africa']);
  });

  test('one contactPoint that repeats the published number, email and hours', () => {
    assert.equal(LOCAL_BUSINESS.contactPoint.length, 1);
    const [contact] = LOCAL_BUSINESS.contactPoint;
    assert.equal(contact.telephone, BUSINESS.phoneDisplay);
    assert.equal(contact.email, BUSINESS.email);
    assert.deepEqual([...contact.availableLanguage], ['English']);
    assert.deepEqual(contact.hoursAvailable, LOCAL_BUSINESS.openingHoursSpecification);
  });

  test('name, founding year, address and hours', () => {
    assert.equal(LOCAL_BUSINESS.name, 'WL CreationX');
    assert.equal(LOCAL_BUSINESS.alternateName, 'WL Creationx');
    assert.equal(LOCAL_BUSINESS.foundingDate, '2013');
    assert.ok(LOCAL_BUSINESS.address.streetAddress.includes('194 Bancor'));
    assert.equal(LOCAL_BUSINESS.address.addressLocality, 'Pretoria');
    assert.equal(OPENING_HOURS_TEXT, 'Mon–Fri 08:00–17:00, Sat 08:00–15:00');
    const days: string[] = LOCAL_BUSINESS.openingHoursSpecification.flatMap((spec) => [...spec.dayOfWeek]);
    assert.ok(!days.includes('Sunday'));
  });

  test('the map links carry the pin, the Place ID and the studio name', () => {
    const pin = `${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}`;
    for (const url of Object.values(MAP_LINKS)) {
      assert.ok(url.startsWith('https://'), url);
      assert.ok(url.includes(pin), url);
    }
    assert.ok(MAP_LINKS.google.includes(BUSINESS.googlePlaceId));
    assert.ok(MAP_LINKS.apple.includes(encodeURIComponent(BUSINESS.name)));
  });
});
