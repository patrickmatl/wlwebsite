/**
 * No orphans: every article and page must be reachable from other pages, and no link may lead to a
 * page that no longer exists.
 *
 * The topic clusters in src/data/guide-clusters.ts drive the "Related guides"
 * block. These tests fail when:
 *   - a blog post is not in any cluster (it would be linked only from /blog),
 *   - a cluster names a post that does not exist,
 *   - a post is not shown on at least two other pages,
 *   - a page the site publishes has no cluster (so it shows no guides),
 *   - a link, a hub, a catalogue url or a sitemap entry points at a retired or redirected page,
 *   - the sitemap lists a page that is noindex.
 *
 * Expectations are read from the data, not typed here: the area pages come from AREA_PAGES, the
 * redirects from next.config.js, the routes from src/app, the sitemap from sitemap().
 *
 * There is no allowlist and nothing waits to be registered. Release 2 registered the web design pillar
 * (/web-design-pretoria) in the sitemap, the web cluster, the footer, the navigation and the area pages' link
 * groups, so those expectations are ordinary tests now and a later regression fails them. A guide that is
 * written without being added to a cluster in src/data/guide-clusters.ts fails four of the tests below (it
 * belongs to a cluster, two inbound links, a service page links to it, it links to a service page), which is
 * the point: the cluster is what links the guide from the service pages and from the other guides.
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  CLUSTERS,
  clusterIdsForPath,
  guidesForPath,
  hubsForPath,
  guideHref,
} from '../../data/guide-clusters';
import { AREA_PAGES, WEB_DESIGN_AREAS } from '../../data/area-pages';
import sitemap from '../../app/sitemap';

// The components in this repo are written for the automatic JSX runtime. tsx compiles them with the
// classic one, so React has to be in scope to render them here (web-pillar.test.ts does the same).
(globalThis as unknown as { React: typeof React }).React = React;

const root = process.cwd();
const blogDir = path.join(root, 'src/content/blog');
const appDir = path.join(root, 'src/app');

const mdxSlugs = fs
  .readdirSync(blogDir)
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => f.replace(/\.mdx$/, ''));
// The history article is a static route, not an MDX file.
const staticSlugs = ['the-history-of-graphic-design-in-south-africa'];
const allSlugs = [...mdxSlugs, ...staticSlugs];

/** Every page.tsx path under src/app that is a public, static route. */
function publicRoutes(dir = appDir, base = ''): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const name = e.name;
    if (name.startsWith('[') || name.startsWith('(') || name.startsWith('_')) continue;
    if (['api', 'portal', 'studio', 'q', 'i', 'fonts'].includes(name) && base === '') continue;
    const p = `${base}/${name}`;
    const page = path.join(dir, name, 'page.tsx');
    // Redirect-only pages are not destinations, so they need no links.
    if (fs.existsSync(page) && !/redirect\(|permanentRedirect\(/.test(fs.readFileSync(page, 'utf8'))) out.push(p);
    out.push(...publicRoutes(path.join(dir, name), p));
  }
  return out;
}

// ── helpers for the live-link tests ──────────────────────────────────────────

const ORIGIN = 'https://wlcreationx.co.za';
const sitemapPaths = () => sitemap().map((e) => e.url.replace(ORIGIN, '').replace(/\/+$/, '') || '/');

/** True when a page, or a guide, is served at this path (a redirect-only page does not count). */
function routeExists(p: string): boolean {
  if (p === '/') return true;
  const page = path.join(appDir, p, 'page.tsx');
  if (fs.existsSync(page)) return !/redirect\(|permanentRedirect\(/.test(fs.readFileSync(page, 'utf8'));
  const blog = '/creative-industry-blog-pretoria/';
  return p.startsWith(blog) && fs.existsSync(path.join(blogDir, `${p.slice(blog.length)}.mdx`));
}

type Redirect = { source: string; destination: string; permanent: boolean };

async function redirects(): Promise<Redirect[]> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const config = require(path.join(root, 'next.config.js')) as { redirects: () => Promise<Redirect[]> };
  return config.redirects();
}

const SPECIAL = '.*+?^${}()|[]\\';
const escapeRe = (s: string) => s.split('').map((ch) => (SPECIAL.includes(ch) ? `\\${ch}` : ch)).join('');

/** next.config.js sources as matchers: exact paths, :name, :name* and :name+ segments. */
function matcher(source: string): RegExp {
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
}

const isRedirected = (rules: Redirect[], p: string) => rules.some((r) => matcher(r.source).test(p));

// Copy lives in the pages, components, data and guides, and in the marketing docs. The studio, portal
// and API are internal tools, and test files quote paths on purpose.
const SCAN_DIRS = ['src/app', 'src/components', 'src/data', 'src/content', 'docs/marketing'];
const SKIP = [/^src\/app\/(studio|portal|api)\//, /^src\/components\/crm\//, /\.test\.tsx?$/];

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) walk(rel, out);
    else if (/\.(tsx?|mdx?)$/.test(entry.name) && !SKIP.some((r) => r.test(rel))) out.push(rel);
  }
  return out;
}

function copyOf(rel: string): string {
  const src = fs.readFileSync(path.join(root, rel), 'utf8');
  if (/\.tsx?$/.test(rel)) return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  return src.replace(/<!--[\s\S]*?-->/g, '');
}

const PILLAR = '/web-design-pretoria';

// ── the original orphan tests ────────────────────────────────────────────────

describe('internal linking (no orphans)', () => {
  test('every blog post belongs to a cluster', () => {
    const inCluster = new Set(CLUSTERS.flatMap((c) => c.guides.map((g) => g.slug)));
    const missing = allSlugs.filter((s) => !inCluster.has(s));
    assert.deepEqual(missing, [], `Add these posts to src/data/guide-clusters.ts: ${missing.join(', ')}`);
  });

  test('every cluster guide exists', () => {
    const known = new Set(allSlugs);
    const bad = CLUSTERS.flatMap((c) => c.guides.map((g) => g.slug)).filter((s) => !known.has(s));
    assert.deepEqual(bad, []);
  });

  test('every cluster hub points at a real page', () => {
    const routes = new Set(['/', ...publicRoutes()]);
    const bad = CLUSTERS.flatMap((c) => c.hubs.map((h) => h.href)).filter((h) => !routes.has(h));
    assert.deepEqual(bad, [], `Unknown hub pages: ${bad.join(', ')}`);
  });

  test('every post is linked from at least two other pages', () => {
    const routes = ['/', ...publicRoutes(), ...allSlugs.map(guideHref)];
    const counts = new Map<string, number>(allSlugs.map((s) => [s, 0]));
    for (const r of routes) {
      for (const g of guidesForPath(r)) {
        if (guideHref(g.slug) === r) continue;
        counts.set(g.slug, (counts.get(g.slug) || 0) + 1);
      }
    }
    const weak = [...counts].filter(([, n]) => n < 2).map(([s, n]) => `${s} (${n})`);
    assert.deepEqual(weak, [], `Posts with fewer than 2 inbound links: ${weak.join(', ')}`);
  });

  test('every post is linked from at least one service page, not only other guides', () => {
    const servicePages = ['/', ...publicRoutes()];
    const shown = new Set<string>();
    for (const r of servicePages) for (const g of guidesForPath(r)) shown.add(g.slug);
    const missing = allSlugs.filter((s) => !shown.has(s));
    assert.deepEqual(missing, [], `Not shown on any service page: ${missing.join(', ')}`);
  });

  test('every guide links to at least one service page', () => {
    const none = allSlugs.filter((s) => hubsForPath(guideHref(s)).length === 0);
    assert.deepEqual(none, []);
  });

  test('every service and pricing page is linked from sibling service pages', () => {
    const hubbed = new Set(CLUSTERS.flatMap((c) => c.hubs.map((h) => h.href)));
    // Area pages are the registry's, read from AREA_PAGES. They are not typed here as a pattern, so a
    // service page such as the web design pillar can never pass as an area page by its name.
    const areaPaths = new Set(AREA_PAGES.map((a) => `/${a.slug}`));
    const utility = new Set([
      '/', '/pricing', '/get-in-touch-pretoria', '/creative-industry-blog-pretoria',
      '/data-protection-policy-pretoria', '/legal-terms-pretoria',
      '/website-cookie-guidelines-pretoria', '/join-our-team-pretoria',
    ]);
    const missing = publicRoutes().filter(
      (r) => !areaPaths.has(r) && r !== PILLAR && !utility.has(r) && !r.startsWith('/creative-industry-blog-pretoria/') && !hubbed.has(r),
    );
    assert.deepEqual(missing, [], `Add to a cluster's hubs in guide-clusters.ts: ${missing.join(', ')}`);
  });

  test('every public page shows guides (so none is a dead end)', () => {
    // Legal, careers and similar utility pages are linked from the footer
    // instead and do not need a guides block.
    const utility = new Set([
      '/data-protection-policy-pretoria',
      '/legal-terms-pretoria',
      '/website-cookie-guidelines-pretoria',
      '/join-our-team-pretoria',
      '/creative-industry-blog-pretoria',
    ]);
    const bare = publicRoutes().filter(
      (r) => !utility.has(r) && clusterIdsForPath(r).length === 0,
    );
    assert.deepEqual(bare, [], `Pages with no topic cluster: ${bare.join(', ')}`);
  });
});

// ── the web design pillar: what the integrator registered ────────────────────

describe('the web design pillar is wired in (W25 pass 2)', () => {
  const read = (rel: string) => fs.readFileSync(path.join(root, rel), 'utf8');

  test('the page exists and is a real page, not a redirect', () => {
    assert.ok(routeExists(PILLAR), `${PILLAR} is missing`);
  });

  test('the homepage links to it (W07)', () => {
    assert.match(read('src/components/HomeContent.tsx'), /href="\/web-design-pretoria"/);
  });

  test('the price page links to it, and it links back', () => {
    assert.match(read('src/app/pricing/website-design-pretoria/content.ts'), /'\/web-design-pretoria'/);
    assert.match(read('src/data/web-design-pillar.ts'), /\/pricing\/website-design-pretoria/);
  });

  test('the sitemap lists it', () => {
    assert.ok(sitemapPaths().includes(PILLAR), `add ${PILLAR} to the route registry in src/lib/site-routes.ts`);
  });

  test('it is the first hub of the web cluster, with an explicit entry of its own', () => {
    const first = CLUSTERS.find((c) => c.id === 'web')?.hubs[0]?.href;
    assert.equal(first, PILLAR, `put ${PILLAR} first in the web cluster's hubs in src/data/guide-clusters.ts`);
    assert.match(read('src/data/guide-clusters.ts'), /'\/web-design-pretoria':\s*\[/, "the exact map in clusterIdsForPath needs a '/web-design-pretoria' entry");
  });

  test('the footer and the navigation link to it', () => {
    const missing = ['src/components/Footer.tsx', 'src/components/Navigation.tsx'].filter((f) => !/['"]\/web-design-pretoria['"]/.test(copyOf(f)));
    assert.deepEqual(missing, [], `link ${PILLAR} from ${missing.join(' and ')}`);
  });

  test('every web design area page links to it', async () => {
    assert.ok(WEB_DESIGN_AREAS.length >= 10, 'the web design area pages are in the registry');
    const unlinked: string[] = [];
    for (const area of WEB_DESIGN_AREAS) {
      const mod = await import(pathToFileURL(path.join(appDir, area.slug, 'page.tsx')).href);
      const html = renderToString(React.createElement(mod.default as React.ComponentType, {}));
      if (!/href="\/web-design-pretoria"/.test(html)) unlinked.push(area.slug);
    }
    assert.deepEqual(unlinked, [], `point the web design area pages' link groups at ${PILLAR}: ${unlinked.join(', ')}`);
  });
});

// ── links go to live pages ───────────────────────────────────────────────────

describe('links go to live pages', () => {
  test('every sitemap URL is a live page: it exists and nothing redirects it', async () => {
    const rules = await redirects();
    const bad = sitemapPaths().filter((p) => !routeExists(p) || isRedirected(rules, p));
    assert.deepEqual(bad, [], `The sitemap lists pages that are gone or redirected. Remove them from CORE_PAGES or PRICING_PAGES in src/lib/site-routes.ts, or fix the page: ${bad.join(', ')}`);
    assert.equal(new Set(sitemapPaths()).size, sitemapPaths().length, 'the sitemap lists a URL twice');
  });

  test('every internal redirect ends on a live page, and no redirect rule swallows a live page', async () => {
    const rules = await redirects();
    const broken = rules
      .filter((r) => r.destination.startsWith('/'))
      .filter((r) => {
        const to = r.destination.split('#')[0].split('?')[0];
        return !routeExists(to) || isRedirected(rules, to);
      })
      .map((r) => `${r.source} -> ${r.destination}`);
    assert.deepEqual(broken, [], `These redirects end on a missing page or on another redirect (a chain): ${broken.join(', ')}`);
    const live = ['/', ...publicRoutes(), ...allSlugs.map(guideHref)];
    const swallowed = live.filter((p) => isRedirected(rules, p));
    assert.deepEqual(swallowed, [], `A rule in next.config.js redirects these live pages away: ${swallowed.join(', ')}`);
  });

  test('the sitemap lists no noindex page', async () => {
    const noindex: string[] = [];
    for (const p of sitemapPaths()) {
      if (p === '/' || p.startsWith('/creative-industry-blog-pretoria/') || !routeExists(p)) continue;
      for (const file of ['page.tsx', 'layout.tsx']) {
        const full = path.join(appDir, p, file);
        if (!fs.existsSync(full)) continue;
        const robots = (await import(pathToFileURL(full).href)).metadata?.robots;
        if (robots && (robots === 'noindex' || robots.index === false || /noindex/.test(String(robots.googleBot?.index === false ? 'noindex' : '')))) {
          noindex.push(p);
          break;
        }
      }
    }
    assert.deepEqual(noindex, [], `A noindex page must not be in the sitemap (owner decision D9 keeps careers out): ${noindex.join(', ')}`);
  });

  test('every price item points at a page that exists, or at one next.config.js redirects (see the next test)', async () => {
    const { ALL_ITEMS } = await import('../../data/pricing');
    const rules = await redirects();
    const bad = ALL_ITEMS.filter((i) => !routeExists(i.url) && !isRedirected(rules, i.url)).map((i) => `${i.id} -> ${i.url}`);
    assert.deepEqual(bad, [], `Catalogue urls with no page: ${bad.join(', ')}`);
  });

  test('no link in the pages, data, guides or marketing docs points at a URL that next.config.js redirects permanently', async () => {
    const rules = (await redirects()).filter((r) => r.permanent && !r.source.includes(':'));
    const files = SCAN_DIRS.flatMap((d) => (fs.existsSync(path.join(root, d)) ? walk(d) : []));
    assert.ok(files.length > 200, `only ${files.length} files found. Is the test running from the repo root?`);
    const found = new Map<string, Set<string>>();
    for (const file of files) {
      const text = copyOf(file);
      for (const r of rules) {
        if (new RegExp(`['"\`(]${escapeRe(r.source)}(?:[#?'"\`)/\\s]|$)`).test(text)) {
          if (!found.has(file)) found.set(file, new Set());
          found.get(file)!.add(r.source);
        }
      }
    }
    // Release 2 re-pointed every link at the destination, so there is no allowlist. A redirect keeps a link
    // working, but the visitor and the crawler pay an extra hop and the link value is spread.
    const unexpected: string[] = [];
    for (const [file, paths] of found) {
      for (const p of paths) {
        const to = rules.find((r) => r.source === p)!.destination;
        unexpected.push(`${file} links to ${p}, which redirects to ${to}. Link to ${to}.`);
      }
    }
    assert.deepEqual(unexpected, [], unexpected.join('\n'));
  });
});
