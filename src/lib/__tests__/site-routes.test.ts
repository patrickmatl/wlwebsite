/**
 * The route registry (src/lib/site-routes.ts): the one list of public URLs that sitemap.xml and
 * llms.txt are built from.
 *
 * llms.test.ts holds the two outputs to each other. These tests hold the registry itself to the site:
 *
 *   - shape: plain paths, no duplicate, known kinds and sections, a one-line description for each
 *   - coverage: every static page under src/app is in the registry, or on EXCLUDED_ROUTES with a reason,
 *     or noindex; and every path in the registry has a page behind it (or is a guide, which the
 *     [slug] route serves from src/content/blog)
 *   - nothing redirected, and nothing noindex, is listed
 *   - dates: a page takes its date from src/data/page-meta.ts, a guide from its front matter
 *     (updated, else date), and a route with no date has none
 *   - prices: every priceId is a catalogue item with an amount, and every price page and service page has one
 *   - areas: every AREA_PAGES entry is listed, the Pretoria service pages with a price and every other
 *     page with a compact in-person or remote line (the freeze on new area pages stands)
 *   - guides: new posts are picked up from disk, grouped by the first cluster that holds them, a guide
 *     in no cluster is still listed, and a post the guide page answers with a 404 is not listed
 *   - the hand-written text breaks none of the owner rules
 *   - the text matches its page: every hand-written route is rendered, and its description names only
 *     what the page shows, its priced line shows an amount the page shows, and an area line that says
 *     Remote or In person is backed by a page that says so
 *
 *   npm test
 */
import { test, describe, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { AREA_PAGES } from '@/data/area-pages';
import { BUSINESS } from '@/data/business';
import { CLUSTERS } from '@/data/guide-clusters';
import { STATIC_GUIDES } from '@/data/guide-hub';
import { priceItem, randInline } from '@/data/faqs/catalogue';
import { lastModifiedFor } from '@/data/page-meta';
import { findPriceItem } from '@/data/pricing';
import { getPostBySlug, getPostDates } from '@/lib/blog';
import {
  BLOG_DIR,
  BLOG_PATH,
  EXCLUDED_ROUTES,
  LLMS_SECTION_IDS,
  PRETORIA_SERVICE_PAGES,
  assertValidRoutes,
  routeUrl,
  siteRoutes,
  sitemapEntries,
  type RouteKind,
  type SiteRoute,
} from '@/lib/site-routes';

// The pages in this repo are written for the automatic JSX runtime. tsx compiles them with the classic
// one, so React has to be in scope to import them here (rules.test.ts does the same).
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();
const APP = path.join(ROOT, 'src/app');
const BLOG = path.join(ROOT, BLOG_DIR);

const routes = siteRoutes();
const byPath = new Map(routes.map((r) => [r.path, r]));

const KINDS: RouteKind[] = ['core', 'pricing', 'area', 'guide', 'legal'];
const SECTIONS: readonly string[] = LLMS_SECTION_IDS;

/** An area page's compact line ("Remote." or "In person at the Pretoria studio; ...") is a tag, not a sentence about the page. */
const isCompactAreaLine = (route: SiteRoute) => route.kind === 'area' && route.section === 'areas';

const mdxSlugs = fs
  .readdirSync(BLOG)
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => f.slice(0, -'.mdx'.length));

// ── reading src/app and next.config.js ───────────────────────────────────────

/** A page whose only job is to call redirect(): a fallback behind a real 308. */
const REDIRECT_CALL = /redirect\(|permanentRedirect\(/;

const pageFile = (route: string) => path.join(APP, route === '/' ? '' : route, 'page.tsx');
const isRedirectStub = (route: string) => REDIRECT_CALL.test(fs.readFileSync(pageFile(route), 'utf8'));

/** Every static page route under src/app. The studio, the portal, the API and the private share links are not marketing pages. */
function staticPages(dir = APP, base = ''): string[] {
  const out: string[] = base === '' ? ['/'] : [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    if (name.startsWith('[') || name.startsWith('(') || name.startsWith('_') || name.startsWith('@')) continue;
    if (base === '' && ['api', 'portal', 'studio', 'q', 'i', 'fonts'].includes(name)) continue;
    const route = `${base}/${name}`;
    if (fs.existsSync(path.join(dir, name, 'page.tsx'))) out.push(route);
    out.push(...staticPages(path.join(dir, name), route).filter((r) => r !== '/'));
  }
  return out;
}

async function isNoindex(route: string): Promise<boolean> {
  // The root layout imports the site's stylesheet, which Node cannot load, and it sets no robots rule of its own.
  for (const file of route === '/' ? ['page.tsx'] : ['page.tsx', 'layout.tsx']) {
    const full = path.join(APP, route === '/' ? '' : route, file);
    if (!fs.existsSync(full)) continue;
    const robots = (await import(pathToFileURL(full).href)).metadata?.robots;
    if (robots && (robots === 'noindex' || robots.index === false)) return true;
  }
  return false;
}

const SPECIAL = '.*+?^${}()|[]\\';
const escapeRe = (s: string) => s.split('').map((ch) => (SPECIAL.includes(ch) ? `\\${ch}` : ch)).join('');

/** next.config.js redirect sources as matchers: exact paths, :name, :name* and :name+ segments. */
async function redirectMatchers(): Promise<RegExp[]> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const config = require(path.join(ROOT, 'next.config.js')) as { redirects: () => Promise<Array<{ source: string }>> };
  const rules = await config.redirects();
  return rules.map(({ source }) => {
    const body = source
      .split('/')
      .map((seg) => {
        if (/^:[A-Za-z_]+\*$/.test(seg)) return '.*';
        if (/^:[A-Za-z_]+\+$/.test(seg)) return '.+';
        if (/^:[A-Za-z_]+$/.test(seg)) return '[^/]+';
        return escapeRe(seg);
      })
      .join('/');
    return new RegExp(`^${body}/?$`);
  });
}

const isRealDay = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;

// ── shape ────────────────────────────────────────────────────────────────────

describe('the registry: shape', () => {
  test('it lists every kind, and well over a hundred URLs', () => {
    assert.ok(routes.length > 150, `only ${routes.length} routes`);
    for (const kind of KINDS) assert.ok(routes.some((r) => r.kind === kind), `no route of kind ${kind}`);
  });

  test('paths are plain: an absolute path, no trailing slash, no query or hash, lower case; and no path appears twice', () => {
    for (const route of routes) {
      const p = route.path;
      assert.ok(p.startsWith('/'), p);
      assert.ok(p === '/' || !p.endsWith('/'), `${p} has a trailing slash`);
      assert.ok(!/[?#\s]/.test(p), `${p} has a query, a hash or a space`);
      assert.equal(p, p.toLowerCase(), `${p} has a capital`);
    }
    assert.equal(byPath.size, routes.length, 'a path is listed twice');
  });

  test('kind and section are known values', () => {
    for (const route of routes) {
      assert.ok(KINDS.includes(route.kind), `${route.path}: kind ${route.kind}`);
      assert.ok(SECTIONS.includes(route.section), `${route.path}: section ${route.section}`);
    }
  });

  test('every route has a short label and a one-line description; a hand-written description is a full sentence', () => {
    for (const route of routes) {
      assert.ok(route.title.trim().length >= 3 && route.title.length <= 160, `${route.path}: title "${route.title}"`);
      assert.equal(route.title, route.title.trim(), `${route.path}: title has spaces at the edge`);
      // A compact area line is a tag ("Remote."), so it has no length floor; the area test below pins its wording.
      if (!isCompactAreaLine(route)) {
        assert.ok(route.description.trim().length >= 20, `${route.path}: the description is too short or missing ("${route.description}")`);
      }
      assert.ok(!/[\r\n\t]/.test(route.title + route.description), `${route.path}: a title or description runs over more than one line`);
      assert.ok(!/\s{2,}/.test(route.description), `${route.path}: a description has a double space`);
      if (route.kind !== 'guide') assert.match(route.description, /[.!?]$/, `${route.path}: end the description with a full stop`);
    }
  });

  test('a registry that lists a path twice is refused, and so is a price id with no amount', () => {
    const page: SiteRoute = { path: '/a', kind: 'core', title: 'A', description: 'A page about a.', section: 'services' };
    assert.throws(() => assertValidRoutes([page, { ...page }]), /\/a is listed twice/);
    assert.throws(() => assertValidRoutes([{ ...page, priceId: 'packaging-full' }]), /no amount/);
    assert.throws(() => assertValidRoutes([{ ...page, priceId: 'no-such-item' }]), /no-such-item/);
    assert.deepEqual(assertValidRoutes([page]), [page]);
  });
});

// ── where each kind comes from ───────────────────────────────────────────────

describe('the registry: every source is listed', () => {
  test('every area page in AREA_PAGES is listed, once, and nothing else is an area route', () => {
    const listed = routes.filter((r) => r.kind === 'area').map((r) => r.path).sort();
    assert.deepEqual(listed, AREA_PAGES.map((a) => `/${a.slug}`).sort());
  });

  test('every MDX guide and the History article is listed as a guide, and nothing else is', () => {
    const listed = routes.filter((r) => r.kind === 'guide').map((r) => r.path).sort();
    const want = [...mdxSlugs, ...Object.values(STATIC_GUIDES).map((g) => g.slug)].map((s) => `${BLOG_PATH}/${s}`).sort();
    assert.deepEqual(listed, want);
  });

  test('every /pricing page on disk that is not a redirect stub is listed, and nothing else is', () => {
    const onDisk = staticPages()
      .filter((r) => r.startsWith('/pricing/') && !isRedirectStub(r))
      .sort();
    const listed = routes.filter((r) => r.kind === 'pricing').map((r) => r.path).sort();
    assert.deepEqual(listed, onDisk, 'a /pricing page is missing from PRICING_PAGES in src/lib/site-routes.ts, or lists a page that is gone');
  });

  test('the policy pages are the legal kind, and the legal kind is only the policy pages', () => {
    const legal = routes.filter((r) => r.kind === 'legal').map((r) => r.path).sort();
    assert.deepEqual(legal, ['/data-protection-policy-pretoria', '/legal-terms-pretoria', '/website-cookie-guidelines-pretoria']);
    for (const p of legal) assert.equal(byPath.get(p)?.section, 'optional', p);
  });

  test('the web design page is listed, first of its section, with the website price beside it', () => {
    const web = routes.filter((r) => r.section === 'web');
    assert.equal(web[0]?.path, '/web-design-pretoria');
    assert.equal(web[0]?.priceId, 'website');
    assert.ok(web.some((r) => r.path === '/pricing/website-design-pretoria'));
    assert.ok(routes.findIndex((r) => r.path === '/web-design-pretoria') < routes.findIndex((r) => r.path === '/pricing/website-design-pretoria'), 'the agency page is listed before the price page');
  });
});

// ── coverage of src/app ──────────────────────────────────────────────────────

describe('the registry: coverage of the pages under src/app', () => {
  test('every static page is in the registry, on EXCLUDED_ROUTES with a reason, or noindex', async () => {
    const pages = staticPages().filter((r) => r === '/' || !isRedirectStub(r));
    assert.ok(pages.length > 100, `only ${pages.length} static pages found: is the test running from the repo root?`);
    const unlisted: string[] = [];
    for (const page of pages) {
      if (byPath.has(page) || page in EXCLUDED_ROUTES) continue;
      if (await isNoindex(page)) continue;
      unlisted.push(page);
    }
    assert.deepEqual(
      unlisted,
      [],
      'These pages are public and indexable but are in neither the sitemap nor llms.txt. Add each to CORE_PAGES or PRICING_PAGES in src/lib/site-routes.ts, or to EXCLUDED_ROUTES with the reason:\n' + unlisted.join('\n'),
    );
  });

  test('EXCLUDED_ROUTES is honest: a reason, a page that exists, noindex or redirect-only, and not also in the registry', async () => {
    for (const [p, reason] of Object.entries(EXCLUDED_ROUTES)) {
      assert.ok(reason.trim().length >= 20, `${p} needs a reason`);
      assert.ok(fs.existsSync(pageFile(p)), `${p} has no page any more. Remove it from EXCLUDED_ROUTES.`);
      assert.ok(isRedirectStub(p) || (await isNoindex(p)), `${p} is neither noindex nor a redirect, so there is no reason to leave it out. Remove it from EXCLUDED_ROUTES or list it.`);
      assert.ok(!byPath.has(p), `${p} is excluded and also in the registry`);
    }
    assert.ok('/join-our-team-pretoria' in EXCLUDED_ROUTES, 'the careers page (owner decision D9) stays on the list');
  });

  test('every path in the registry resolves to a page, or to a guide the [slug] route serves', () => {
    const missing: string[] = [];
    for (const route of routes) {
      if (route.kind === 'guide') {
        const slug = route.path.slice(BLOG_PATH.length + 1);
        const isMdx = fs.existsSync(path.join(BLOG, `${slug}.mdx`));
        const isRoute = fs.existsSync(pageFile(route.path)) && !isRedirectStub(route.path);
        if (!isMdx && !isRoute) missing.push(`${route.path} (no MDX file and no page)`);
      } else if (!fs.existsSync(pageFile(route.path))) {
        missing.push(`${route.path} (no page)`);
      } else if (route.path !== '/' && isRedirectStub(route.path)) {
        missing.push(`${route.path} (the page only redirects)`);
      }
    }
    assert.deepEqual(missing, [], missing.join('\n'));
    assert.ok(fs.existsSync(path.join(APP, BLOG_PATH, '[slug]', 'page.tsx')), 'the known dynamic route for guides is [slug]');
  });

  test('no listed URL is redirected by next.config.js', async () => {
    const redirects = await redirectMatchers();
    const moved = routes.filter((r) => redirects.some((m) => m.test(r.path))).map((r) => r.path);
    assert.deepEqual(moved, [], `These listed URLs are redirected. Link to the destination, and list that: ${moved.join(', ')}`);
  });

  test('no listed page is noindex', async () => {
    const noindex: string[] = [];
    for (const route of routes) {
      if (route.kind === 'guide') continue; // the guide pages set no robots rule
      if (await isNoindex(route.path)) noindex.push(route.path);
    }
    assert.deepEqual(noindex, [], `A noindex page must stay out of the sitemap and llms.txt: ${noindex.join(', ')}`);
  });
});

// ── dates ────────────────────────────────────────────────────────────────────

describe('the registry: dates', () => {
  test('a page takes its date from page-meta, and a page with no entry there has no date and no key', () => {
    for (const route of routes.filter((r) => r.kind !== 'guide')) {
      assert.equal(route.updated, lastModifiedFor(route.path), route.path);
      assert.equal('updated' in route, lastModifiedFor(route.path) !== undefined, `${route.path}: the key is there only when the date is`);
    }
  });

  test('a guide takes its date from front matter: updated, falling back to the publish date', () => {
    for (const route of routes.filter((r) => r.kind === 'guide')) {
      const slug = route.path.slice(BLOG_PATH.length + 1);
      const want = mdxSlugs.includes(slug) ? getPostDates(slug)?.updated : lastModifiedFor(route.path);
      assert.equal(route.updated, want, route.path);
    }
  });

  test('every date is a real calendar day and none is in the future', () => {
    const limit = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    for (const route of routes) {
      if (route.updated === undefined) continue;
      assert.ok(isRealDay(route.updated), `${route.path}: ${route.updated}`);
      assert.ok(route.updated <= limit, `${route.path}: ${route.updated} is in the future`);
    }
  });

});

// ── prices ───────────────────────────────────────────────────────────────────

describe('the registry: prices', () => {
  test('every priceId is a catalogue item with an amount, so llms.txt can print it', () => {
    const withPrice = routes.filter((r) => r.priceId);
    assert.ok(withPrice.length >= 40, `only ${withPrice.length} routes have a price`);
    for (const route of withPrice) {
      const item = findPriceItem(route.priceId as string);
      assert.ok(item, `${route.path}: ${route.priceId} is not in pricing.ts`);
      assert.notEqual(item.amount, null, `${route.path}: ${route.priceId} is quoted on request, so it has no price to print`);
    }
  });

  test('every price page and service page has a price; only the full price list does not', () => {
    const noPrice = routes.filter((r) => (r.section === 'web' || r.section === 'services') && !r.priceId).map((r) => r.path);
    assert.deepEqual(noPrice, ['/pricing']);
  });

  test('no route carries a price that its own page does not belong to: a guide, an area page and a policy page have none', () => {
    const odd = routes.filter((r) => r.priceId && (r.kind === 'guide' || r.kind === 'legal' || (r.kind === 'area' && r.section === 'areas')));
    assert.deepEqual(odd.map((r) => r.path), []);
  });

  test('no amount is typed in the registry: the hand-written text has no rand sign followed by a digit', () => {
    const typed = routes.filter((r) => r.kind !== 'guide' && /\bR\s?\d/.test(`${r.title} ${r.description}`)).map((r) => r.path);
    assert.deepEqual(typed, [], 'Give the page a priceId instead of typing an amount.');
  });
});

// ── areas ────────────────────────────────────────────────────────────────────

describe('the registry: area pages (the freeze stands)', () => {
  test('the registry adds no area page of its own: one route per AREA_PAGES entry (rules.test.ts holds the freeze)', () => {
    assert.equal(routes.filter((r) => r.kind === 'area').length, AREA_PAGES.length);
    assert.equal(new Set(AREA_PAGES.map((a) => a.slug)).size, AREA_PAGES.length);
  });

  test('a Pretoria service page has a hand-written line and a catalogue price, under Services and prices', () => {
    const service = AREA_PAGES.filter((a) => a.placeName === 'Pretoria');
    assert.ok(service.length > 0);
    for (const area of service) {
      const route = byPath.get(`/${area.slug}`);
      assert.ok(route, area.slug);
      assert.equal(route.section, 'services', `${area.slug} needs a line in PRETORIA_SERVICE_PAGES in src/lib/site-routes.ts`);
      assert.ok(route.priceId, `${area.slug} needs a priceId in PRETORIA_SERVICE_PAGES`);
      assert.equal(route.title, area.linkLabel.trim());
      assert.equal(route.coverage, 'in-person', area.slug);
    }
  });

  test('PRETORIA_SERVICE_PAGES names only pages that are in AREA_PAGES and are the home city', () => {
    const slugs = new Map(AREA_PAGES.map((a) => [a.slug, a]));
    for (const slug of Object.keys(PRETORIA_SERVICE_PAGES)) {
      const area = slugs.get(slug);
      assert.ok(area, `${slug} is not an area page any more. Remove it from PRETORIA_SERVICE_PAGES.`);
      assert.equal(area.placeName, 'Pretoria', `${slug} is for another place, so it is an area page and gets a compact line`);
    }
  });

  test('every other area page gets a compact line that says in person or remote, from its coverage, and claims nothing else', () => {
    for (const area of AREA_PAGES.filter((a) => a.placeName !== 'Pretoria')) {
      const route = byPath.get(`/${area.slug}`);
      assert.ok(route, area.slug);
      assert.equal(route.section, 'areas', area.slug);
      assert.equal(route.coverage, area.coverage, area.slug);
      assert.equal(route.service, area.kind, area.slug);
      assert.equal(route.priceId, undefined, area.slug);
      // One word for a remote page, not a sentence repeated forty times: llms.txt says once, above the list, what Remote means.
      assert.match(route.description, area.coverage === 'remote' ? /^Remote\.$/ : /^In person at the Pretoria studio; .+ counts as Pretoria\.$/, area.slug);
      assert.ok(route.description.length < 80, `${area.slug}: an area line is compact`);
    }
  });

  test('the remote tag is the same word on every remote page: it adds no page-specific claim', () => {
    const remote = routes.filter((r) => r.kind === 'area' && r.coverage === 'remote');
    assert.ok(remote.length > 0, 'no remote area pages, so there is nothing to check (the freeze lets the number fall, never rise)');
    assert.deepEqual([...new Set(remote.map((r) => r.description))], ['Remote.']);
  });

  test('only the Pretoria metro is in person (rule 4): Pretoria, Centurion and Pretoria East', () => {
    const inPerson = AREA_PAGES.filter((a) => a.coverage === 'in-person').map((a) => a.placeName);
    for (const place of inPerson) assert.ok(['Pretoria', 'Centurion', 'Pretoria East'].includes(place), `${place} is marked in person`);
  });
});

// ── guides ───────────────────────────────────────────────────────────────────

const temp: string[] = [];
function fixtureBlog(files: Record<string, string>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wl-site-routes-'));
  temp.push(dir);
  for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), body, 'utf8');
  return dir;
}
after(() => {
  for (const dir of temp) fs.rmSync(dir, { recursive: true, force: true });
});

const post = (front: string) => `---\n${front}\n---\n\nBody of the post.\n`;

/** The cluster that holds a guide first, by id: what the registry must report, whatever order the clusters are in. */
const firstClusterOf = (slug: string) => CLUSTERS.find((c) => c.guides.some((g) => g.slug === slug))?.id;

describe('the registry: guides are read from src/content/blog', () => {
  // A real slug that a cluster holds, so the fixture is "in a cluster" however guide-clusters.ts is arranged.
  const clusteredSlug = CLUSTERS.flatMap((c) => c.guides.map((g) => g.slug)).find((s) => mdxSlugs.includes(s)) as string;
  assert.ok(clusteredSlug, 'some cluster holds a guide that exists');
  const dir = fixtureBlog({
    [`${clusteredSlug}.mdx`]: post("title: 'Fixture: a clustered guide'\nexcerpt: 'A clustered fixture guide.'\ndate: '2026-11-01'\nupdated: '2026-12-01'"),
    'a-guide-in-no-cluster.mdx': post("title: 'A guide in no cluster'\nexcerpt: 'No cluster holds this fixture guide.'\ndate: 2026-11-30"),
    'a-guide-with-a-broken-date.mdx': post("title: 'A guide with a broken date'\nexcerpt: 'Its date is not a date.'\ndate: 'not a date'"),
    'a-guide-without-a-date.mdx': post("title: 'A guide without a date'\nexcerpt: 'It has no date at all.'"),
    'a-guide-updated-before-it-was-written.mdx': post("title: 'Updated too early'\nexcerpt: 'Its updated day is before its date.'\ndate: '2026-11-30'\nupdated: '2026-11-01'"),
    'a-guide-with-broken-front-matter.mdx': '---\ntitle: [this list never closes\n---\n\nBody.\n',
    'notes.txt': 'not a post',
  });
  const found = siteRoutes({ blogDir: dir });
  const guide = (slug: string) => found.find((r) => r.path === `${BLOG_PATH}/${slug}`);

  test('a new post is picked up from the folder with no registration: title, excerpt and a link', () => {
    const route = guide('a-guide-in-no-cluster');
    assert.ok(route);
    assert.equal(route.kind, 'guide');
    assert.equal(route.title, 'A guide in no cluster');
    assert.equal(route.description, 'No cluster holds this fixture guide.');
    assert.equal(route.section, 'guides');
    assert.ok(!found.some((r) => r.path.endsWith('notes')), 'only .mdx files are posts');
  });

  test('a guide in no cluster is still listed, with no cluster', () => {
    const route = guide('a-guide-in-no-cluster');
    assert.ok(route && !('cluster' in route));
  });

  test('a guide is grouped by the first cluster that holds it, including a guide held by two', () => {
    assert.equal(guide(clusteredSlug)?.cluster, firstClusterOf(clusteredSlug));
    // Every real guide a cluster holds is reported under the first cluster that holds it (a guide held by two is
    // the case this exists for; if no guide is held by two today, the loop still checks the rest).
    for (const slug of new Set(CLUSTERS.flatMap((c) => c.guides.map((g) => g.slug)))) {
      const route = byPath.get(`${BLOG_PATH}/${slug}`);
      if (!route) continue; // internal-links.test.ts reports a cluster that names a guide that does not exist
      assert.equal(route.cluster, firstClusterOf(slug), slug);
    }
  });

  test('the date is updated, falling back to the publish date', () => {
    assert.equal(guide(clusteredSlug)?.updated, '2026-12-01');
    assert.equal(guide('a-guide-in-no-cluster')?.updated, '2026-11-30', 'an unquoted YAML date is read as the day it names');
    assert.equal(guide('a-guide-updated-before-it-was-written')?.updated, '2026-11-30', 'an updated day before the publish day is ignored');
  });

  test('a post the guide page answers with a 404 is not listed: front matter that will not parse, no date, an unreadable date', () => {
    // getPostBySlug (src/lib/blog.ts) returns null for each of these and the [slug] page calls notFound(), so a
    // listed URL would be a 404 in the sitemap and in llms.txt. They are left out; the checks that own the post fail.
    for (const slug of ['a-guide-with-broken-front-matter', 'a-guide-with-a-broken-date', 'a-guide-without-a-date']) {
      assert.equal(guide(slug), undefined, `${slug} would be a 404, so it must not be listed`);
    }
    // So every listed MDX post has a real day for its lastmod (the History article is a route and takes page-meta's).
    const staticSlugs = new Set(Object.values(STATIC_GUIDES).map((g) => g.slug));
    const undated = found.filter((r) => r.kind === 'guide' && !staticSlugs.has(r.path.slice(BLOG_PATH.length + 1)) && !r.updated);
    assert.deepEqual(undated.map((r) => r.path), [], 'a listed post always has a lastmod');
  });

  test('the registry lists exactly the posts the guide page serves, so a listed guide is never a 404', async () => {
    for (const slug of mdxSlugs) {
      const served = (await getPostBySlug(slug)) !== null;
      assert.equal(byPath.has(`${BLOG_PATH}/${slug}`), served, `${slug}: the registry and the guide page disagree about whether it is a page`);
    }
  });

  test('the guides come in cluster order, then the order inside the cluster, then guides in no cluster', () => {
    const slugs = found.filter((r) => r.kind === 'guide').map((r) => r.path.slice(BLOG_PATH.length + 1));
    const clustered = slugs.filter((s) => CLUSTERS.some((c) => c.guides.some((g) => g.slug === s)));
    const lastClustered = slugs.lastIndexOf(clustered[clustered.length - 1]);
    const firstLoose = slugs.findIndex((s) => !clustered.includes(s));
    assert.ok(firstLoose > lastClustered, 'guides in no cluster come last');
  });

  test('a missing blog folder gives no guides but still the pages, and does not throw', () => {
    const none = siteRoutes({ blogDir: path.join(os.tmpdir(), 'wl-no-such-blog-folder') });
    assert.ok(none.some((r) => r.path === '/'));
    assert.equal(none.filter((r) => r.kind === 'guide').length, Object.keys(STATIC_GUIDES).length, 'only the History article, which is a route');
  });

  test('a post that takes the History article\'s slug is refused, not listed twice', () => {
    const clash = fixtureBlog({ 'the-history-of-graphic-design-in-south-africa.mdx': post("title: 'Clash'\nexcerpt: 'Same slug as a route.'\ndate: '2026-11-30'") });
    assert.throws(() => siteRoutes({ blogDir: clash }), /listed twice/);
  });

  test('the History article is a guide, from STATIC_GUIDES, in the cluster that holds it', () => {
    const history = Object.values(STATIC_GUIDES)[0];
    const route = byPath.get(`${BLOG_PATH}/${history.slug}`);
    assert.ok(route);
    assert.equal(route.kind, 'guide');
    assert.equal(route.title, history.title);
    assert.equal(route.description, history.excerpt);
    assert.equal(route.cluster, CLUSTERS.find((c) => c.guides.some((g) => g.slug === history.slug))?.id);
  });

});

// ── the sitemap built from the registry ──────────────────────────────────────

describe('the sitemap entries', () => {
  test('one entry per route: the full URL, and the date as a plain day', () => {
    const entries = sitemapEntries(routes);
    assert.equal(entries.length, routes.length);
    routes.forEach((route, i) => {
      assert.equal(entries[i].url, `${BUSINESS.url}${route.path}`);
      assert.equal(entries[i].url, routeUrl(route.path));
      assert.equal(entries[i].lastModified, route.updated);
    });
    assert.equal(entries[0].url, 'https://wlcreationx.co.za/', 'the homepage keeps its trailing slash, as the sitemap always wrote it');
  });

  test('a route with no date has no lastModified key; none has priority or changeFrequency', () => {
    const entries = sitemapEntries([
      { path: '/dated', kind: 'core', title: 'Dated', description: 'A dated page.', section: 'services', updated: '2026-12-01' },
      { path: '/undated', kind: 'core', title: 'Undated', description: 'An undated page.', section: 'services' },
    ]);
    assert.deepEqual(entries, [{ url: 'https://wlcreationx.co.za/dated', lastModified: '2026-12-01' }, { url: 'https://wlcreationx.co.za/undated' }]);
    for (const entry of sitemapEntries(routes)) assert.ok(!('priority' in entry) && !('changeFrequency' in entry), entry.url);
  });
});

// ── the hand-written text ────────────────────────────────────────────────────

describe('the registry text follows the owner rules', () => {
  const written = routes.filter((r) => r.kind !== 'guide'); // a guide's excerpt is checked with the guide
  const copy = written.map((r) => `${r.title}. ${r.description}`).join('\n');

  test('no banned claim and no hype word', async () => {
    const checker = (await import(pathToFileURL(path.join(ROOT, 'scripts/check-built-schema.mjs')).href)) as {
      CLAIM_RULES: Array<{ id: string; find: (t: string) => unknown[] }>;
      HYPE_RULES: Array<{ id: string; find: (t: string) => unknown[] }>;
      YEAR_2026: RegExp;
    };
    const found = [
      ...checker.CLAIM_RULES.filter((r) => r.find(copy).length > 0).map((r) => r.id),
      ...checker.HYPE_RULES.filter((r) => r.find(copy).length > 0).map((r) => `hype:${r.id}`),
    ];
    assert.deepEqual(found, []);
    assert.ok(!checker.YEAR_2026.test(copy), 'the registry text says 2026');
  });

  test('no file, ownership or software wording (D2), no turnaround, no guarantee, no registration year, no free offer', async () => {
    // D2 (software brands, the AI file type, "native, editable, source or open files") is defined once, in the checker script.
    const { d2Hits } = (await import(pathToFileURL(path.join(ROOT, 'scripts/check-built-schema.mjs')).href)) as { d2Hits: (text: string) => string[] };
    const d2 = written.flatMap((r) => d2Hits(`${r.title} ${r.description}`).map((id) => `${r.path}: ${id}`));
    assert.deepEqual(d2, [], 'D2 wording in the hand-written route text');
    const banned = [
      /\byou\s+own\b|\bowned\s+by\b|\bbelongs?\s+to\b/i,
      /\b(?:turnaround|within\s+\d+|working\s+days?|business\s+days?)\b/i,
      /\bguarantee[sd]?\b/i,
      /\b2016\b|\bregistered\b/i,
      /\bfree\b/i,
      /\bnatively\b|\bunlimited\b|\b24\/7\b|\bVAT\b/i,
    ];
    const hits = banned.flatMap((re) => written.filter((r) => re.test(`${r.title} ${r.description}`)).map((r) => `${r.path}: ${re}`));
    assert.deepEqual(hits, []);
  });

  test('the homepage line says the studio was founded in 2013, the only founding year (rule 8)', () => {
    assert.ok(byPath.get('/')?.description.includes(`founded in ${BUSINESS.foundedYear}`));
  });
});

// ── the text matches the pages it describes ──────────────────────────────────

/*
  The registry is a map, and a line that says a page covers something the page does not show sends a reader
  (or an assistant) to a page that cannot answer them. The first version of this file named app icon design on
  the logo page and book and magazine layout on the print page, because pricing.ts points those items at those
  pages: its `url` field says where an item links, not that the page lists the item. Nothing tied a description
  to its page, so both shipped. Now every hand-written route is rendered, the way rules.test.ts renders it
  (inside the audio provider the root layout supplies), and held to its text in three ways:

    1. every word a description uses is on the page (plain connecting words aside), unless WORDING lists it
       with the reason: a page may say the same thing in other words
    2. the amount a priced line prints is an amount the page prints
    3. an area line that says Remote or In person is backed by a page that says so

  A failure here means "make the line say what the page says", not "make the test pass".
*/

/** Plain connecting words. They carry no claim about a page, so they are not looked for on it. */
const CONNECTING_WORDS = new Set(
  (
    'about above after again also and any are around back because been before being both but can come comes each ' +
    'even every for from have here into just like made make many more most much must need next not now once only ' +
    'other over own same some such than that their them then there these they this those through under until upon ' +
    'very want well were what when where which while who will with within without work works would your you ours ' +
    'the its has had how one two three four five six per plus see set sets used uses use way ways whom whose does'
  ).split(/\s+/),
);

/** The words of a description that name something: four letters or more, not a connecting word, possessives dropped. */
function describedWords(description: string): string[] {
  const words = description
    .toLowerCase()
    .replace(/'s\b/g, '')
    .split(/[^a-z0-9-]+/)
    .map((w) => w.replace(/^-+|-+$/g, ''))
    .filter((w) => w.length >= 4 && !CONNECTING_WORDS.has(w));
  return [...new Set(words)];
}

/** A word without its ending, so "magazines", "magazine" and "packages", "package" meet. Short roots are kept whole. */
function rootOf(word: string): string {
  const root = word.replace(/(?:ing|ed|ies|es|s|y|e)$/, '');
  return root.length >= 4 ? root : word;
}

const onPage = (text: string, word: string): boolean => new RegExp(`(?<![a-z0-9])${escapeRe(rootOf(word))}`).test(text);

/** What a reader sees: no markup, no scripts, no React text separators ("R<!-- -->950" is R950), lower case. */
function visibleText(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;|&#x22;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;|&#160;|&#xa0;/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim();
}

/** Every rand amount a page prints, however its digits are grouped (R3,850, R3 850, R3850). */
function amountsOn(text: string): Set<number> {
  const found = new Set<number>();
  // "r 950 100 words" would read as R950100 with every separator allowed, so a second pass groups on commas only.
  for (const pattern of [/(?<![a-z0-9])r\s?(\d{1,3}(?:[ ,]\d{3})+|\d+)(?!\d)/g, /(?<![a-z0-9])r\s?(\d{1,3}(?:,\d{3})*)(?!\d)/g]) {
    for (const m of text.matchAll(pattern)) found.add(Number(m[1].replace(/\D/g, '')));
  }
  return found;
}

const rendered = new Map<string, Promise<string>>();
/** The visible text of a route's page. The page is rendered once, however many checks ask. */
function pageText(route: string): Promise<string> {
  let text = rendered.get(route);
  if (!text) {
    text = (async () => {
      const mod = await import(pathToFileURL(pageFile(route)).href);
      const { AudioPlaybackProvider } = await import('@/components/AudioContext');
      const Page = mod.default as (props: object) => unknown;
      const element = Page.constructor.name === 'AsyncFunction' ? await Page({}) : React.createElement(Page as React.ComponentType, {});
      return visibleText(renderToString(React.createElement(AudioPlaybackProvider, null, element as React.ReactElement)));
    })();
    rendered.set(route, text);
  }
  return text;
}

/**
 * Words a description uses that its page says in other words. Each has a reason, and the test below fails when
 * the page comes to say the word itself (so the entry goes) or the description stops using it. Keep it short:
 * a new entry is a claim that the page does say this, just not in these words, so check the page first.
 */
const WORDING: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  '/': {
    founded: 'the homepage says "Since 2013"; the registry spells the same fact "founded in 2013", the wording rule 8 asks for',
  },
  '/about-graphic-design-company-pretoria': {
    address: 'the page prints the street address in its "Studio" row and the hours in its "Hours" row, without the word "address"',
  },
  '/project-showcase-pretoria': {
    links: 'the "Prices for work like this" section links to the logo, brand identity and packaging price pages without using the word "links"',
  },
};

describe('the registry text matches the pages it describes', () => {
  const written = routes.filter((r) => r.kind !== 'guide' && !isCompactAreaLine(r));
  const areaLines = routes.filter(isCompactAreaLine);

  test('there are pages to check, and each one renders', async () => {
    assert.ok(written.length > 20, `only ${written.length} hand-written routes: is the registry empty?`);
    for (const route of written) {
      const text = await pageText(route.path);
      assert.ok(text.length > 500, `${route.path} rendered almost no text (${text.length} characters)`);
    }
  });

  test('every word a description uses is on its page, or is a listed difference in wording', async () => {
    const off: string[] = [];
    for (const route of written) {
      const text = await pageText(route.path);
      const allowed = WORDING[route.path] ?? {};
      for (const word of describedWords(route.description)) {
        if (!onPage(text, word) && !(word in allowed)) off.push(`${route.path}: "${word}"`);
      }
    }
    assert.deepEqual(
      off,
      [],
      'A description uses a word its page does not. Reword the description to what the page says (do not take it from pricing.ts url fields). ' +
        'If the page says the same thing in other words, list the word in WORDING with the reason.\n' + off.join('\n'),
    );
  });

  test('WORDING is honest: each entry is a word the description uses and the page still does not say', async () => {
    for (const [route, words] of Object.entries(WORDING)) {
      const entry = byPath.get(route);
      assert.ok(entry, `${route} is not in the registry any more. Remove it from WORDING.`);
      const text = await pageText(route);
      for (const [word, reason] of Object.entries(words)) {
        assert.ok(reason.trim().length >= 20, `${route}: "${word}" needs a reason`);
        assert.ok(describedWords(entry.description).includes(word), `${route}: the description no longer uses "${word}". Remove it from WORDING.`);
        assert.ok(!onPage(text, word), `${route}: the page now says "${word}" itself. Remove it from WORDING.`);
      }
    }
  });

  test('the check is not blind: it finds a word a page lacks and accepts a word it has', () => {
    const text = visibleText('<main><h1>Print Design</h1><p>Flyers, posters and R<!-- -->950 brochures</p></main><script>app icon</script>');
    assert.ok(onPage(text, 'flyers') && onPage(text, 'poster') && onPage(text, 'brochure'), 'plurals and singulars meet');
    assert.ok(!onPage(text, 'magazines') && !onPage(text, 'icon'), 'a word the page lacks is found missing, and script text is not page text');
    assert.deepEqual(describedWords("The studio's flyers, and a book layout."), ['studio', 'flyers', 'book', 'layout']);
    const amounts = amountsOn('from r3,850 or r18 500, then r950 100 words');
    assert.ok(amounts.has(3850) && amounts.has(18500), 'comma and space grouping both read');
    assert.ok(amounts.has(950), 'an amount followed by a number is not swallowed by it');
    assert.ok(!amountsOn('a 2027 guide, 3850 words').has(3850), 'a bare number with no rand sign is not an amount');
  });

  test('a priced line shows an amount that its page shows too', async () => {
    const off: string[] = [];
    for (const route of written.filter((r) => r.priceId)) {
      const amount = priceItem(route.priceId as string).amount as number;
      const shown = amountsOn(await pageText(route.path));
      if (!shown.has(amount)) off.push(`${route.path}: llms.txt prints ${randInline(route.priceId as string)}, but the page shows no such amount`);
    }
    assert.deepEqual(off, [], 'Give the route a priceId for an item that its page lists.\n' + off.join('\n'));
  });

  test('an area line that says Remote is backed by a page that says remote, and In person by a page that says in person', async () => {
    assert.ok(areaLines.length > 0, 'no compact area lines, so there is nothing to check');
    const off: string[] = [];
    for (const route of areaLines) {
      const text = await pageText(route.path);
      // An in-person page may say it as "in person", "face to face" or "meet the team at the studio".
      const says = route.coverage === 'remote' ? /\bremote/.test(text) : /\bin[- ]person\b|\bface[- ]to[- ]face\b|\bat the studio\b/.test(text);
      if (!says) off.push(`${route.path}: the line says ${route.coverage}, the page does not`);
    }
    assert.deepEqual(off, [], off.join('\n'));
  });
});
