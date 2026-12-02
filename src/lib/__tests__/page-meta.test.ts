/**
 * Page dates and the WebPage node (work item W13).
 *
 * src/data/page-meta.ts holds the real updated day, and where git can give one the published day, of every public
 * page that is not a guide. They are never shown (owner decision D3). They feed the WebPage JSON-LD that
 * PageMetaJsonLd adds, and the sitemap's `lastmod`. These checks fail when:
 *
 *   - a page in the sitemap has no entry and is not on the short DATELESS list with a reason,
 *   - an entry names a page that does not exist, or its dates are not real days, are in the future, or run backwards,
 *   - an entry has no `published` and is not one of the pages NO_PUBLISHED_DAY names (a day is never dropped by accident),
 *   - the web design page's entry stops agreeing with PILLAR_PUBLISHED and PILLAR_UPDATED,
 *   - a page marked `own` writes no node of its own, or a page not marked `own` writes one (two page nodes on a URL),
 *   - the sitemap stops agreeing with the registry (pages) or with front matter (guides),
 *   - the History article's own markup stops carrying the registry's two days,
 *   - lastModifiedFor invents a date for a page with no entry,
 *   - PageMetaJsonLd prints anything for a guide, an `own` page, the studio, the portal, the 404 or an unknown path,
 *     prints more than one script or any visible text, or can throw.
 *
 * Four agreements depend on files this work item does not own: the root layout mounting PageMetaJsonLd, and the area
 * template, the About page and the guides hub writing the registry's days into their own page nodes. Each is its
 * own test. They were reported as TODO until the integrator wired them (Release 3, pass 3); all four are hard tests
 * now, so taking a wiring out, or a day that differs, fails the suite and each message names the edit that fixes it.
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
// These two imports reach into Next's own files for the contexts that usePathname() and
// useSelectedLayoutSegments() read, so the component can be rendered on its own. They are tied to the pinned
// Next version (15.0.7 in package.json). If an upgrade moves them, this file fails to load, and these two lines
// are the place to fix: look for PathnameContext and LayoutRouterContext under next/dist/shared/lib.
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';
import { LayoutRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';

import { PAGE_META, lastModifiedFor, normalisePath, pageDates, webPageNode, writesOwnWebPage } from '@/data/page-meta';
import { PILLAR_PUBLISHED, PILLAR_UPDATED, pillarJsonLd } from '@/data/web-design-pillar';
import { AREA_PAGES } from '@/data/area-pages';
import { BUSINESS, LOCAL_BUSINESS } from '@/data/business';
import { getPostDates } from '@/lib/blog';
import PageMetaJsonLd from '@/components/PageMetaJsonLd';
import sitemap from '@/app/sitemap';

// The components in this repo are written for the automatic JSX runtime. tsx compiles them with the
// classic one, so React has to be in scope to render them here (rules.test.ts does the same).
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel: string) => fs.existsSync(path.join(ROOT, rel));
/**
 * A page or component by file, loaded when a test needs it and not when this file loads. Other work items edit
 * these files while they are built, and a file that fails to load must fail its own tests, not all of them.
 */
const load = <T,>(rel: string) => import(pathToFileURL(path.join(ROOT, rel)).href) as Promise<T>;
/** A source file without its comments, so a comment that names something does not count as using it. */
const codeOf = (rel: string) => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

const BLOG = '/creative-industry-blog-pretoria';
const HISTORY = `${BLOG}/the-history-of-graphic-design-in-south-africa`;

const guideSlugs = fs
  .readdirSync(path.join(ROOT, 'src/content/blog'))
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => f.replace(/\.mdx$/, ''));
const guidePaths = new Set(guideSlugs.map((s) => `${BLOG}/${s}`));

/**
 * Sitemap pages that carry no registry entry, with the reason. A page goes here only when no honest date can
 * be given for it: it then has no `lastmod` and no WebPage dates. None today. Every public page has git history
 * or is new in this release, so each one has a date.
 */
const DATELESS: Record<string, string> = {};

/**
 * Pages that have an `updated` day and no `published` day, and why: their page.tsx is already in the repository's
 * first commit (2024-12-17), so git cannot say when they went up. That day is where the history starts, not a page
 * event (the terms page in that commit already said "Last Updated: 13 December 2023"). Their WebPage node carries
 * dateModified alone. Only these pages may lack `published`, so a day is never dropped by accident. When the owner
 * confirms a real go-live day, add `published` to the page's line; the page can stay on this list.
 * `node scripts/seed-page-meta.mjs --diff` finds the same pages from git.
 */
const NO_PUBLISHED_DAY = new Set([
  '/',
  '/about-graphic-design-company-pretoria',
  '/branding-solutions-pretoria',
  '/creative-industry-blog-pretoria',
  '/data-protection-policy-pretoria',
  '/digital-marketing-services-pretoria',
  '/get-in-touch-pretoria',
  '/legal-terms-pretoria',
  '/service-areas-pretoria',
  '/service-bundles-pretoria',
  '/website-cookie-guidelines-pretoria',
]);

const entries = Object.entries(PAGE_META);
const sitemapPaths = async () => (await sitemap()).map((e) => normalisePath(new URL(e.url).pathname) as string);

const isRealDay = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;
/** The days an entry has: `published` is optional. */
const daysOf = (m: { published?: string; updated: string }) => [m.published, m.updated].filter((d): d is string => d !== undefined);

/* ------------------------------------------------------------------ */
/* The registry                                                        */
/* ------------------------------------------------------------------ */

describe('PAGE_META: shape and dates', () => {
  test('keys are plain paths, as pages are addressed: no slash at the end, no query, no capitals', () => {
    assert.ok(entries.length > 90, `only ${entries.length} entries`);
    for (const [key] of entries) {
      assert.ok(key.startsWith('/'), key);
      assert.equal(normalisePath(key), key, `${key} is not in normal form`);
      assert.ok(!/[?#\s]/.test(key) && key === key.toLowerCase(), `${key}: no query, hash, space or capital`);
    }
  });

  test('an entry holds updated, optionally published, and at most own: true', () => {
    for (const [key, meta] of entries) {
      assert.deepEqual(Object.keys(meta).filter((k) => !['published', 'updated', 'own'].includes(k)), [], key);
      assert.ok('updated' in meta, `${key} has no updated day`);
      if ('published' in meta) assert.equal(typeof meta.published, 'string', `${key}: published is a day or absent, never undefined`);
      if ('own' in meta) assert.equal(meta.own, true, `${key}: own is true or absent`);
    }
  });

  test('published is left out only for the pages git cannot date, and nowhere else', () => {
    const without = entries.filter(([, m]) => m.published === undefined).map(([key]) => key);
    const unexpected = without.filter((key) => !NO_PUBLISHED_DAY.has(key));
    assert.deepEqual(
      unexpected,
      [],
      'These entries have no published day and are not on NO_PUBLISHED_DAY. Give each its first day from git, or, if git cannot say, add it to that list with the reason:\n' +
        unexpected.join('\n'),
    );
    const stale = [...NO_PUBLISHED_DAY].filter((key) => !(key in PAGE_META));
    assert.deepEqual(stale, [], `NO_PUBLISHED_DAY names pages that have no entry: ${stale.join(', ')}`);
  });

  test('every date is a real calendar day', () => {
    const bad = entries.flatMap(([key, m]) => daysOf(m).filter((d) => !isRealDay(d)).map((d) => `${key}: ${d}`));
    assert.deepEqual(bad, [], bad.join('\n'));
  });

  test('no date is in the future', () => {
    // Up to a day ahead: a Pretoria evening is already tomorrow in some zones.
    const limit = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    const bad = entries.flatMap(([key, m]) => daysOf(m).filter((d) => d > limit).map((d) => `${key}: ${d}`));
    assert.deepEqual(bad, [], 'A date after today would tell Google something untrue:\n' + bad.join('\n'));
  });

  test('a page is not modified before it was published', () => {
    const bad = entries
      .filter(([, m]) => m.published !== undefined && m.updated < m.published)
      .map(([key, m]) => `${key}: updated ${m.updated} is before published ${m.published}`);
    assert.deepEqual(bad, [], bad.join('\n'));
  });

  test('every entry names a live page, not a redirect and not a guide', () => {
    const bad: string[] = [];
    for (const [key] of entries) {
      if (guidePaths.has(key)) {
        bad.push(`${key} is a guide: guides take their dates from front matter`);
        continue;
      }
      const file = key === '/' ? 'src/app/page.tsx' : `src/app${key}/page.tsx`;
      if (!exists(file)) bad.push(`${key} has no page (${file}). Remove the entry.`);
      else if (/redirect\(|permanentRedirect\(/.test(read(file))) bad.push(`${key} only redirects. Remove the entry.`);
    }
    assert.deepEqual(bad, [], bad.join('\n'));
  });

  test('the registry is small and imports only the business facts and the app-area helper, because it ships to the browser with the root layout', () => {
    const imports = [...read('src/data/page-meta.ts').matchAll(/^import\s.+?from\s+'([^']+)'/gm)].map((m) => m[1]);
    // schema.ts is already in the layout's chunk (the breadcrumb code and PageMetaJsonLd import it).
    assert.deepEqual(imports, ['@/data/business', '@/lib/schema']);
    assert.ok(JSON.stringify(PAGE_META).length < 16_000, 'a registry this large should be split before it goes into the layout chunk');
  });
});

describe('PAGE_META: every page in the sitemap has a date', () => {
  test('each non-guide sitemap URL has an entry, or is on DATELESS with a reason', async () => {
    const missing = (await sitemapPaths()).filter((p) => !guidePaths.has(p) && !(p in PAGE_META) && !(p in DATELESS));
    assert.deepEqual(
      missing,
      [],
      'These sitemap pages have no dates. Run `node scripts/seed-page-meta.mjs --diff`, check the commits, add a line to PAGE_META in src/data/page-meta.ts:\n' +
        missing.join('\n'),
    );
  });

  test('DATELESS is honest: a reason for each, a page in the sitemap, and no entry in the registry as well', async () => {
    const inSitemap = new Set(await sitemapPaths());
    for (const [p, reason] of Object.entries(DATELESS)) {
      assert.ok(reason.trim().length >= 15, `${p} needs a reason`);
      assert.ok(inSitemap.has(p), `${p} is not in the sitemap any more. Remove it from DATELESS.`);
      assert.ok(!(p in PAGE_META), `${p} has an entry now. Remove it from DATELESS.`);
    }
  });

  test('every area page has an entry, and each one writes its own WebPage node', () => {
    assert.ok(AREA_PAGES.length >= 50);
    const bad = AREA_PAGES.map((a) => `/${a.slug}`).filter((p) => !(p in PAGE_META) || PAGE_META[p].own !== true);
    assert.deepEqual(bad, [], `Area pages come from AreaLandingPage, which writes the node: ${bad.join(', ')}`);
  });

  test('a guide is never in the registry, and the History article, a standalone route, is', () => {
    assert.ok(HISTORY in PAGE_META);
    assert.equal(PAGE_META[HISTORY].own, true);
    assert.ok(!guideSlugs.includes('the-history-of-graphic-design-in-south-africa'));
  });
});

describe('the web design page', () => {
  test('its entry equals PILLAR_PUBLISHED and PILLAR_UPDATED, and it writes its own node', () => {
    assert.deepEqual(PAGE_META['/web-design-pretoria'], { published: PILLAR_PUBLISHED, updated: PILLAR_UPDATED, own: true });
    assert.equal(writesOwnWebPage('/web-design-pretoria'), true);
  });

  test('the dates in the page\'s own JSON-LD are the registry dates', () => {
    const webPage = pillarJsonLd().find((n) => n['@type'] === 'WebPage') as unknown as Record<string, unknown>;
    assert.equal(webPage.datePublished, PAGE_META['/web-design-pretoria'].published);
    assert.equal(webPage.dateModified, PAGE_META['/web-design-pretoria'].updated);
  });
});

/* ------------------------------------------------------------------ */
/* Lookups                                                             */
/* ------------------------------------------------------------------ */

describe('lastModifiedFor and pageDates', () => {
  test('lastModifiedFor is the entry\'s updated day, a plain date and never a timestamp', () => {
    for (const [key, meta] of entries) {
      assert.equal(lastModifiedFor(key), meta.updated, key);
      assert.match(String(lastModifiedFor(key)), /^\d{4}-\d{2}-\d{2}$/);
      // `published` is a key of the result only when the entry has one: no key, never `published: undefined`.
      assert.deepEqual(pageDates(key), meta.published ? { published: meta.published, updated: meta.updated } : { updated: meta.updated }, key);
    }
  });

  test('a page with no entry has no date: undefined, never an invented one', () => {
    for (const p of ['/no-such-page', '/pricing/no-such-page', '/studio', '/portal', '/q/abc', '/_not-found', '/Pricing', `${BLOG}/some-guide`, '/constructor', '/__proto__', '/toString']) {
      assert.equal(lastModifiedFor(p), undefined, p);
      assert.equal(pageDates(p), undefined, p);
      assert.equal(writesOwnWebPage(p), false, p);
    }
  });

  test('a guide has no entry, so the sitemap takes its date from front matter', () => {
    for (const slug of guideSlugs.slice(0, 5)) assert.equal(lastModifiedFor(`${BLOG}/${slug}`), undefined);
  });

  test('a path with nothing usable in it has no date, and never throws', () => {
    for (const p of [null, undefined, '', '?x=1', '#top', 'pricing', 42 as unknown as string, {} as unknown as string]) {
      assert.equal(lastModifiedFor(p), undefined, String(p));
      assert.equal(pageDates(p), undefined, String(p));
      assert.equal(webPageNode(p), null, String(p));
    }
  });

  test('a trailing slash, a query and a hash do not change the page', () => {
    for (const p of ['/pricing/', '/pricing?x=1', '/pricing#top', '/pricing/?x=1#top', '/pricing//']) {
      assert.equal(lastModifiedFor(p), PAGE_META['/pricing'].updated, p);
    }
    assert.equal(normalisePath('/'), '/');
    assert.equal(normalisePath('//'), '/');
    assert.equal(lastModifiedFor('/'), PAGE_META['/'].updated);
  });

  // The sitemap reads the registry (src/lib/site-routes.ts), so these two are hard: a later change that makes
  // the sitemap stop using the registry, or front matter, fails here.
  test('the sitemap and the registry agree on every page that is not a guide', async () => {
    const off: string[] = [];
    let checked = 0;
    for (const entry of await sitemap()) {
      const p = normalisePath(new URL(entry.url).pathname) as string;
      if (guidePaths.has(p)) continue;
      checked += 1;
      const want = lastModifiedFor(p);
      const have = entry.lastModified === undefined ? undefined : String(entry.lastModified);
      if (have !== want) off.push(`${p}: sitemap ${have ?? '(none)'}, registry ${want ?? '(none)'}`);
    }
    assert.ok(checked > 90, `only ${checked} non-guide pages in the sitemap`);
    assert.deepEqual(off, [], `The sitemap must take each page's lastmod from lastModifiedFor() in src/data/page-meta.ts:\n${off.join('\n')}`);
  });

  test('the sitemap dates each guide from front matter, updated falling back to date', async () => {
    const off: string[] = [];
    let checked = 0;
    for (const entry of await sitemap()) {
      const p = normalisePath(new URL(entry.url).pathname) as string;
      if (!guidePaths.has(p)) continue;
      checked += 1;
      const want = getPostDates(p.slice(BLOG.length + 1))?.updated;
      const have = entry.lastModified === undefined ? undefined : String(entry.lastModified);
      if (have !== want) off.push(`${p}: sitemap ${have ?? '(none)'}, front matter ${want ?? '(none)'}`);
    }
    assert.equal(checked, guidePaths.size, 'every guide is in the sitemap');
    assert.deepEqual(off, [], `The sitemap must take a guide's lastmod from its front matter (updated, else date):\n${off.join('\n')}`);
  });
});

/* ------------------------------------------------------------------ */
/* Who writes the page node                                            */
/* ------------------------------------------------------------------ */

/** A JSON-LD node of the WebPage family: the kind PageMetaJsonLd would otherwise add a second one of. */
const PAGE_TYPE = /['"]@type['"]\s*:\s*['"](?:WebPage|AboutPage|ContactPage|CollectionPage|ProfilePage|ItemPage|QAPage)['"]/;
/** An article node. On a standalone article route (a folder under the guides) it is that page's own node. */
const ARTICLE_TYPE = /['"]@type['"]\s*:\s*['"](?:Article|BlogPosting|NewsArticle)['"]/;

/**
 * The source with every `mainEntityOfPage: { ... }` object taken out. That object only points at the page an article
 * belongs to ({ '@type': 'WebPage', '@id': url }): a reference, not a node the page writes. Left in, it made the
 * History article look as if it wrote a WebPage. Braces are counted, so a template literal with ${...} inside is
 * fine. (scripts/seed-page-meta.mjs keeps a copy of this function: the two must stay the same.)
 */
function withoutPageRefs(source: string): string {
  const key = /mainEntityOfPage\s*:\s*\{/g;
  let out = '';
  let from = 0;
  let match: RegExpExecArray | null;
  while ((match = key.exec(source)) !== null) {
    out += source.slice(from, match.index);
    let depth = 1;
    let i = key.lastIndex;
    while (i < source.length && depth > 0) {
      if (source[i] === '{') depth += 1;
      else if (source[i] === '}') depth -= 1;
      i += 1;
    }
    from = i;
    key.lastIndex = i;
  }
  return out + source.slice(from);
}

/** The route writes a page-level node of its own: a WebPage-family node, or, on a standalone article route, an Article. */
function writesPageNode(route: string, files: string[]): boolean {
  const sources = files.map((f) => withoutPageRefs(read(f)));
  if (sources.some((s) => PAGE_TYPE.test(s))) return true;
  return route.startsWith(`${BLOG}/`) && sources.some((s) => ARTICLE_TYPE.test(s));
}

const REGISTRY_FILE = 'src/data/page-meta.ts';

/** The files that decide what a page prints: its folder, and the shared components and data it imports. */
function sourcesOf(route: string): string[] {
  const dir = route === '/' ? null : `src/app${route}`;
  const own = dir
    ? fs
        .readdirSync(path.join(ROOT, dir), { withFileTypes: true })
        .filter((e) => e.isFile() && /\.tsx?$/.test(e.name) && !/\.test\.tsx?$/.test(e.name))
        .map((e) => `${dir}/${e.name}`)
    : ['src/app/page.tsx'];
  const imported = new Set<string>();
  for (const file of own) {
    for (const m of read(file).matchAll(/from\s+['"]@\/(components|data)\/([A-Za-z0-9/_-]+)['"]/g)) {
      for (const ext of ['.ts', '.tsx']) {
        const target = `src/${m[1]}/${m[2]}${ext}`;
        // The registry builds WebPage nodes for OTHER pages, so the type is written out in it. A page that reads its
        // own days from it (the History article does) has not written a node by doing so.
        if (target === REGISTRY_FILE) continue;
        if (exists(target)) imported.add(target);
      }
    }
  }
  return [...own, ...imported];
}

describe('the own flag matches what the page source writes', () => {
  test('a page marked own writes a page-level node, in its folder or in the component or data it imports', () => {
    const bad = entries
      .filter(([, m]) => m.own)
      .map(([key]) => key)
      .filter((key) => !writesPageNode(key, sourcesOf(key)));
    assert.deepEqual(bad, [], `These are marked own but write no page node, so they would have none: ${bad.join(', ')}`);
  });

  test('a page not marked own writes none, so PageMetaJsonLd never adds a second node to a URL', () => {
    const bad = entries
      .filter(([, m]) => !m.own)
      .map(([key]) => key)
      .filter((key) => writesPageNode(key, sourcesOf(key)));
    assert.deepEqual(bad, [], `These write their own page node. Mark them own: true in PAGE_META: ${bad.join(', ')}`);
  });

  test('the pages that are known to write their own node are marked own', () => {
    for (const key of ['/web-design-pretoria', '/about-graphic-design-company-pretoria', HISTORY, BLOG, '/graphic-design-centurion', '/web-design-johannesburg']) {
      assert.equal(writesOwnWebPage(key), true, key);
    }
    for (const key of ['/', '/pricing', '/pricing/seo-pretoria', '/logo-design-pretoria']) assert.equal(writesOwnWebPage(key), false, key);
  });

  test('a WebPage that only sits inside mainEntityOfPage points at the page, and is not a node the page writes', () => {
    const article = "const a = { '@type': 'Article', mainEntityOfPage: { '@type': 'WebPage', '@id': `${url}#x` } };";
    assert.ok(PAGE_TYPE.test(article), 'the raw source does contain a WebPage type, which is the trap');
    assert.ok(!PAGE_TYPE.test(withoutPageRefs(article)));
    assert.ok(ARTICLE_TYPE.test(withoutPageRefs(article)), 'the Article node itself stays');
    // A real page node is still seen, before, after or beside such a reference.
    assert.ok(PAGE_TYPE.test(withoutPageRefs("const n = { '@type': 'WebPage', '@id': u };")));
    assert.ok(PAGE_TYPE.test(withoutPageRefs(`${article}\nconst p = { '@type': 'CollectionPage' };`)));
    assert.ok(PAGE_TYPE.test(withoutPageRefs("const n = { mainEntityOfPage: { '@id': u }, '@type': 'AboutPage' };")));
  });

  test('the History article is an Article node on a standalone route, and the Article is what marks it own', () => {
    const files = sourcesOf(HISTORY);
    // Whether or not the article reads its days from the registry, the registry is not one of the files that write its node.
    assert.ok(!files.includes(REGISTRY_FILE), 'the registry builds WebPage nodes for other pages and is not part of any page\'s own sources');
    assert.ok(files.some((f) => ARTICLE_TYPE.test(withoutPageRefs(read(f)))), 'it writes an Article node');
    assert.ok(!files.some((f) => PAGE_TYPE.test(withoutPageRefs(read(f)))), 'and no WebPage node: the WebPage in its source is the mainEntityOfPage reference');
    assert.equal(writesPageNode(HISTORY, files), true);
    // Off the guides' route an Article does not make a page own: only a WebPage-family node does.
    assert.equal(writesPageNode('/pricing/seo-pretoria', files), false);
  });
});

/* ------------------------------------------------------------------ */
/* The wiring: the days in each page's own node, and the layout mount  */
/* ------------------------------------------------------------------ */

const PAGE_LEVEL_TYPES = ['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'ProfilePage', 'ItemPage', 'QAPage'];

/** Every JSON-LD node in the HTML of a page: a script holds one node, a list of them, or an @graph. */
function nodesIn(html: string): Array<Record<string, unknown>> {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    const parsed = JSON.parse(m[1]) as unknown;
    const list = (Array.isArray(parsed) ? parsed : [parsed]) as Array<Record<string, unknown>>;
    return list.flatMap((node) => (Array.isArray(node['@graph']) ? (node['@graph'] as Array<Record<string, unknown>>) : [node]));
  });
}

const pageNodeIn = (html: string) => nodesIn(html).find((n) => PAGE_LEVEL_TYPES.includes(String(n['@type'])));
const dayOf = (value: unknown) => (typeof value === 'string' ? value.slice(0, 10) : undefined);

/**
 * What is wrong with the days a page's own node carries, or null. They must be the registry's two days. Where the
 * registry has no `published`, the node must not state a publication day of its own either.
 */
function dayProblem(route: string, node: Record<string, unknown> | undefined, what = 'WebPage-family'): string | null {
  const want = pageDates(route);
  if (!want) return `${route}: no registry entry`;
  if (!node) return `${route}: the page writes no ${what} node`;
  const modified = dayOf(node.dateModified);
  if (modified !== want.updated) return `${route}: dateModified ${modified ?? '(none)'}, registry ${want.updated}`;
  const published = dayOf(node.datePublished);
  if (published !== want.published) return `${route}: datePublished ${published ?? '(none)'}, registry ${want.published ?? '(none)'}`;
  return null;
}

/**
 * Fails when a page's own node does not carry the registry's days. The area template, the About page and the guides
 * hub were wired to the registry in Release 3, so every one of these is a hard test: taking the registry read out of
 * a file, or a day that differs, fails it. `change` names the edit that puts it right.
 */
function settle(file: string, problems: string[], change: string): void {
  assert.deepEqual(problems, [], `${file} must write the registry's days into its page node (${change}):\n${problems.join('\n')}`);
}

describe('own pages carry the registry days in their page node', () => {
  const nonNull = (problems: Array<string | null>) => problems.filter((p): p is string => p !== null);

  test('the area template writes the days into the WebPage node of every area page', async () => {
    const file = 'src/components/AreaLandingPage.tsx';
    const Area = (await load<{ default: React.ComponentType<{ area: unknown }> }>(file)).default;
    const problems = nonNull(
      AREA_PAGES.map((area) => dayProblem(`/${area.slug}`, pageNodeIn(renderToString(React.createElement(Area, { area }))))),
    );
    settle(
      file,
      problems,
      "import { pageDates } from '@/data/page-meta' and, in areaJsonLd(), spread `...(dates ? { datePublished: dates.published, dateModified: dates.updated } : {})` into the WebPage node, with `const dates = pageDates(`/${area.slug}`)`",
    );
  });

  test('the About page writes the days into its AboutPage node', async () => {
    const file = 'src/app/about-graphic-design-company-pretoria/page.tsx';
    const About = (await load<{ default: React.ComponentType }>(file)).default;
    const problem = dayProblem('/about-graphic-design-company-pretoria', pageNodeIn(renderToString(React.createElement(About))), 'AboutPage');
    settle(file, nonNull([problem]), "import { pageDates } from '@/data/page-meta' and spread the same two fields into aboutPageSchema");
  });

  test('the guides hub writes the days into its CollectionPage node', async () => {
    const file = `src/app${BLOG}/page.tsx`;
    const Hub = (await load<{ default: (props: object) => Promise<React.ReactElement> }>(file)).default;
    const problem = dayProblem(BLOG, pageNodeIn(renderToString(await Hub({}))), 'CollectionPage');
    settle(file, nonNull([problem]), "import { pageDates } from '@/data/page-meta' and spread the same two fields into collectionJsonLd");
  });

  test('the History article carries the registry days in its Article node (the day of datePublished, which is a timestamp there)', async () => {
    const History = (await load<{ default: React.ComponentType }>(`src/app${HISTORY}/page.tsx`)).default;
    const article = nodesIn(renderToString(React.createElement(History))).find((n) => n['@type'] === 'Article');
    const problem = dayProblem(HISTORY, article, 'Article');
    assert.equal(problem, null, `${problem}. The article's PUBLISHED_AT and MODIFIED_ON in its content.ts must name the days in PAGE_META.`);
  });

  test('the check itself: it passes the right days, and fails a wrong day, a missing day and a missing node', () => {
    const want = pageDates('/pricing')!;
    const node = (extra: Record<string, unknown>) => ({ '@type': 'WebPage', ...extra });
    assert.equal(dayProblem('/pricing', node({ datePublished: want.published, dateModified: want.updated })), null);
    assert.equal(dayProblem('/pricing', node({ datePublished: `${want.published}T10:00:00+02:00`, dateModified: want.updated })), null, 'a timestamp on the right day is fine');
    assert.match(dayProblem('/pricing', node({ datePublished: want.published, dateModified: '2020-01-01' }))!, /dateModified 2020-01-01/);
    assert.match(dayProblem('/pricing', node({ datePublished: want.published }))!, /dateModified \(none\)/);
    assert.match(dayProblem('/pricing', node({ dateModified: want.updated }))!, /datePublished \(none\)/);
    assert.match(dayProblem('/pricing', undefined)!, /writes no/);
    assert.match(dayProblem('/no-such-page', node({}))!, /no registry entry/);
    // A page with no `published` in the registry must not state one.
    const undated = [...NO_PUBLISHED_DAY][0];
    const updated = pageDates(undated)!.updated;
    assert.equal(dayProblem(undated, node({ dateModified: updated })), null);
    assert.match(dayProblem(undated, node({ datePublished: '2024-12-17', dateModified: updated }))!, /datePublished 2024-12-17, registry \(none\)/);
  });

  test('a component that writes the registry days passes the same check end to end, through a render', () => {
    const want = pageDates('/pricing')!;
    // A page whose JSON-LD is a script with a list of nodes, as the area template's is.
    const page = (dates: Record<string, unknown>) =>
      React.createElement('script', {
        type: 'application/ld+json',
        dangerouslySetInnerHTML: { __html: JSON.stringify([{ '@context': 'https://schema.org', '@type': 'WebPage', '@id': 'x#webpage', ...dates }, { '@type': 'Service' }]) },
      });
    const check = (dates: Record<string, unknown>) => dayProblem('/pricing', pageNodeIn(renderToString(page(dates))));
    assert.equal(check({ datePublished: want.published, dateModified: want.updated }), null);
    assert.match(check({ datePublished: want.published, dateModified: '2020-01-01' })!, /dateModified 2020-01-01/);
    assert.match(check({})!, /dateModified \(none\)/);
  });

  test('nodesIn reads a node, a list of nodes and an @graph', () => {
    const script = (value: unknown) => `<script type="application/ld+json">${JSON.stringify(value)}</script>`;
    assert.equal(nodesIn(script({ '@type': 'WebPage' })).length, 1);
    assert.equal(nodesIn(script([{ '@type': 'WebPage' }, { '@type': 'Service' }])).length, 2);
    assert.equal(nodesIn(script({ '@context': 'x', '@graph': [{ '@type': 'AboutPage' }, { '@type': 'Service' }] })).length, 2);
    assert.equal(pageNodeIn(script([{ '@type': 'Service' }, { '@type': 'FAQPage' }])), undefined);
    assert.equal(pageNodeIn(script([{ '@type': 'Service' }, { '@type': 'CollectionPage' }]))?.['@type'], 'CollectionPage');
  });
});

describe('the root layout', () => {
  test('mounts PageMetaJsonLd once, so every page without a node of its own gets one with real dates', () => {
    const layout = codeOf('src/app/layout.tsx');
    assert.match(layout, /^import PageMetaJsonLd from '@\/components\/PageMetaJsonLd';?\s*$/m, 'imported by default, from the component file');
    assert.equal((layout.match(/<PageMetaJsonLd\s*\/>/g) ?? []).length, 1, 'mounted exactly once, with no props');
    // Next to the breadcrumb schema, inside the client wrapper, so it is in the static HTML of every page.
    assert.match(layout, /<BreadcrumbJsonLd\s*\/>\s*<PageMetaJsonLd\s*\/>/, 'mounted directly after <BreadcrumbJsonLd />');
  });
});

describe('scripts/seed-page-meta.mjs', () => {
  test('runs git read-only: one helper, with --no-optional-locks, and no verb that changes a repository', () => {
    const src = read('scripts/seed-page-meta.mjs').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    assert.equal((src.match(/\brun\(\s*'git'/g) ?? []).length, 1, 'git is started in one place');
    assert.match(src, /run\(\s*'git',\s*\['--no-optional-locks',\s*\.\.\.gitArgs\]/, 'every git call carries --no-optional-locks');
    // The first argument of each call is a verb: none may be one that changes anything.
    const verbs = [...src.matchAll(/\bgit\(\[\s*'([a-z-]+)'/g)].map((m) => m[1]);
    assert.ok(verbs.length >= 3, `read the verbs: ${verbs.join(', ')}`);
    for (const verb of verbs) assert.ok(['log', 'status', 'rev-parse', 'rev-list', 'show'].includes(verb), `git ${verb} is not read-only`);
    assert.ok(!/writeFile|appendFile|unlink|rmSync|renameSync/.test(src), 'it never writes a file');
  });
});

/* ------------------------------------------------------------------ */
/* The node                                                            */
/* ------------------------------------------------------------------ */

describe('webPageNode', () => {
  const plain = entries.filter(([key, m]) => !m.own && !key.startsWith(`${BLOG}/`)).map(([key]) => key);

  test('a page with no node of its own gets one, with its real dates', () => {
    assert.ok(plain.length > 40, `${plain.length} plain pages`);
    for (const key of plain) {
      const url = key === '/' ? `${BUSINESS.url}/` : `${BUSINESS.url}${key}`;
      const { published, updated } = PAGE_META[key];
      assert.deepEqual(webPageNode(key), {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        inLanguage: 'en-ZA',
        isPartOf: { '@id': `${BUSINESS.url}/#website` },
        publisher: { '@id': `${BUSINESS.url}/#business` },
        author: { '@id': `${BUSINESS.url}/#business` },
        // datePublished is written only where the registry has a published day.
        ...(published ? { datePublished: published } : {}),
        dateModified: updated,
      });
    }
  });

  test('a page the registry cannot give a published day for carries dateModified alone: no datePublished key, not even an empty one', () => {
    const undated = [...NO_PUBLISHED_DAY].filter((key) => !PAGE_META[key].own);
    assert.ok(undated.length >= 8, `${undated.length} undated plain pages`);
    for (const key of undated) {
      const node = webPageNode(key)!;
      assert.ok(node, key);
      assert.equal('datePublished' in node, false, `${key} states a publication day git cannot give`);
      assert.equal(node.dateModified, PAGE_META[key].updated);
      assert.ok(!JSON.stringify(node).includes('datePublished'), key);
    }
    // The pages that have a published day keep stating it.
    assert.equal(webPageNode('/logo-design-pretoria')?.datePublished, PAGE_META['/logo-design-pretoria'].published);
  });

  test('it points at nodes the root layout really publishes, and carries no copy of them', () => {
    const layout = read('src/app/layout.tsx');
    assert.match(layout, /'@id': `\$\{BUSINESS\.url\}\/#website`/, 'the layout emits the WebSite node');
    const node = webPageNode('/pricing');
    assert.ok(node);
    assert.equal(node.isPartOf['@id'], `${BUSINESS.url}/#website`);
    assert.equal(node.publisher['@id'], LOCAL_BUSINESS['@id']);
    assert.equal(node.author['@id'], LOCAL_BUSINESS['@id']);
    for (const ref of [node.isPartOf, node.publisher, node.author]) assert.deepEqual(Object.keys(ref), ['@id']);
    assert.ok(!('address' in node) && !('telephone' in node) && !('geo' in node));
  });

  test('the dates are plain days, and a node that has both has them in order', () => {
    for (const key of plain) {
      const node = webPageNode(key)!;
      assert.match(node.dateModified, /^\d{4}-\d{2}-\d{2}$/);
      if (node.datePublished !== undefined) {
        assert.match(node.datePublished, /^\d{4}-\d{2}-\d{2}$/);
        assert.ok(node.dateModified >= node.datePublished, key);
      }
    }
  });

  test('the homepage node is keyed on the root URL with its slash', () => {
    const node = webPageNode('/');
    assert.equal(node?.url, 'https://wlcreationx.co.za/');
    assert.equal(node?.['@id'], 'https://wlcreationx.co.za/#webpage');
  });

  test('no node for a page that writes its own, a guide, an unknown path, the studio, the portal or the private links', () => {
    const own = entries.filter(([, m]) => m.own).map(([key]) => key);
    assert.ok(own.length > 55);
    for (const key of own) assert.equal(webPageNode(key), null, `${key} writes its own node`);
    for (const p of [
      `${BLOG}/${guideSlugs[0]}`,
      `${BLOG}/no-such-guide`,
      `${BLOG}/${guideSlugs[0]}/`,
      '/no-such-page',
      '/_not-found',
      '/studio',
      '/studio/contacts',
      '/portal',
      '/portal/login',
      '/q/abc123',
      '/i/abc123',
      '/api/anything',
    ]) {
      assert.equal(webPageNode(p), null, p);
    }
  });

  test('the guides hub writes its own CollectionPage node, so it gets none here, with or without a slash', () => {
    assert.equal(writesOwnWebPage(BLOG), true);
    assert.equal(webPageNode(BLOG), null);
    assert.equal(webPageNode(`${BLOG}/`), null);
  });

  // The paths above have no registry entry, so they stay silent for that reason alone. This is the second lock: the
  // studio, the portal and the private links stay silent even if somebody adds an entry for one of them. The list of
  // app areas is src/lib/schema.ts's (asked through showsBreadcrumb), so a new area is covered without a copy here.
  test('the studio, the portal and the private links get no node even when the registry has an entry for them', () => {
    const planted = ['/studio', '/studio/contacts', '/portal', '/portal/login', '/q/abc123', '/i/abc123'];
    const lookalike = '/studio-photography-pretoria';
    try {
      for (const p of [...planted, lookalike]) PAGE_META[p] = { published: '2026-01-01', updated: '2026-01-02' };
      for (const p of planted) assert.equal(webPageNode(p), null, `${p} is an app area`);
      assert.ok(webPageNode(lookalike), 'a marketing page whose slug only starts with an app word keeps its node');
    } finally {
      for (const p of [...planted, lookalike]) delete PAGE_META[p];
    }
    assert.ok(!(lookalike in PAGE_META) && !('/studio' in PAGE_META), 'the registry is left as it was');
  });
});

/* ------------------------------------------------------------------ */
/* The component                                                       */
/* ------------------------------------------------------------------ */

/** The router tree Next keeps, as far as useSelectedLayoutSegments reads it: the root, then one segment per entry. */
function routerTree(segments: string[]): unknown {
  const build = (rest: string[]): unknown => (rest.length === 0 ? ['__PAGE__', {}] : [rest[0], { children: build(rest.slice(1)) }]);
  return ['', { children: build(segments) }];
}

/** The HTML react-dom/server writes for the component, as the prerender does: the pathname comes from the router context. */
function html(pathname: unknown, segments?: string[]): string {
  const inner = React.createElement(PathnameContext.Provider, { value: pathname as string }, React.createElement(PageMetaJsonLd));
  const tree = segments
    ? React.createElement(LayoutRouterContext.Provider, { value: { tree: routerTree(segments) } as never }, inner)
    : inner;
  return renderToString(tree);
}

const SCRIPT = /^<script type="application\/ld\+json">([\s\S]*)<\/script>$/;

describe('PageMetaJsonLd: what it prints into the static HTML', () => {
  const plain = entries.filter(([key, m]) => !m.own && !key.startsWith(`${BLOG}/`)).map(([key]) => key);

  test('one script of type application/ld+json holding the page\'s WebPage node, and nothing a reader could see', () => {
    for (const key of plain) {
      const out = html(key);
      const match = SCRIPT.exec(out);
      assert.ok(match, `${key}: expected exactly one JSON-LD script, got ${out.slice(0, 80)}`);
      assert.equal((out.match(/<script/g) ?? []).length, 1, `${key}: one script`);
      assert.deepEqual(JSON.parse(match[1]), webPageNode(key), key);
      assert.equal(out.replace(/<script[\s\S]*?<\/script>/g, ''), '', `${key}: no visible text, no date shown (D3)`);
    }
  });

  test('prints nothing for a page that writes its own node, a guide, an unknown path, the studio or the portal', () => {
    const silent = [
      ...entries.filter(([, m]) => m.own).map(([key]) => key),
      `${BLOG}/${guideSlugs[0]}`,
      '/no-such-page',
      '/studio',
      '/studio/contacts/f0e4a7d5',
      '/portal',
      '/portal/login',
      '/q/abc123',
      '/i/abc123',
    ];
    for (const p of silent) assert.equal(html(p), '', p);
  });

  test('prints nothing when the pathname is null, undefined, empty or not a string, and never throws', () => {
    for (const p of [null, undefined, '', 0, {}, []]) assert.equal(html(p), '', String(p));
    // No router context at all: usePathname() is null there.
    assert.equal(renderToString(React.createElement(PageMetaJsonLd)), '');
  });

  test('prints nothing on the 404 render, even for a path that has an entry', () => {
    assert.equal(html('/pricing', ['/_not-found']), '');
    assert.equal(html('/', ['/_not-found']), '');
    // The same path on a real route prints its node.
    assert.ok(SCRIPT.test(html('/pricing', ['pricing'])));
    assert.ok(SCRIPT.test(html('/pricing/seo-pretoria', ['pricing', 'seo-pretoria'])));
  });

  test('a trailing slash prints the same node as the bare path', () => {
    assert.equal(html('/pricing/seo-pretoria/'), html('/pricing/seo-pretoria'));
  });

  test('the component keeps to static rendering: no headers(), no cookies(), no dynamic opt-in, and a short import list', () => {
    const src = read('src/components/PageMetaJsonLd.tsx');
    assert.match(src, /^'use client';/);
    for (const banned of [/next\/headers/, /\bheaders\(/, /\bcookies\(/, /\bnoStore\b|unstable_noStore/, /export const dynamic\b/, /searchParams|useSearchParams/]) {
      assert.ok(!banned.test(src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')), `uses ${banned}`);
    }
    // It imports the pathname hooks, the registry and the 404 helper, and may not reach for anything else.
    const imports = [...src.matchAll(/^import\s.+?from\s+'([^']+)'/gm)].map((m) => m[1]);
    for (const spec of imports) assert.ok(['next/navigation', '@/data/page-meta', '@/lib/schema'].includes(spec), `PageMetaJsonLd imports ${spec}`);
    assert.ok(imports.includes('next/navigation') && imports.includes('@/data/page-meta'));
  });
});
