/**
 * No orphans: every article and page must be reachable from other pages.
 *
 * The topic clusters in src/data/guide-clusters.ts drive the "Related guides"
 * block. These tests fail when:
 *   - a blog post is not in any cluster (it would be linked only from /blog),
 *   - a cluster names a post that does not exist,
 *   - a post is not shown on at least two other pages,
 *   - a page the site publishes has no cluster (so it shows no guides).
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CLUSTERS,
  clusterIdsForPath,
  guidesForPath,
  hubsForPath,
  guideHref,
} from '../../data/guide-clusters';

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
    const isArea = (r: string) => /^\/(web-design|graphic-design|annual-report-design|book-layout-design|manuscript-editing|video-editing|signage-design|wedding-and-event-invitation-design|wedding-invitation-design|cv-design|banner-design|corporate-gift-and-merchandise-artwork|mobile-app-development)-?/.test(r);
    const utility = new Set([
      '/', '/pricing', '/get-in-touch-pretoria', '/creative-industry-blog-pretoria',
      '/data-protection-policy-pretoria', '/legal-terms-pretoria',
      '/website-cookie-guidelines-pretoria', '/join-our-team-pretoria',
    ]);
    const missing = publicRoutes().filter((r) => !isArea(r) && !utility.has(r) && !r.startsWith('/creative-industry-blog-pretoria/') && !hubbed.has(r));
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
