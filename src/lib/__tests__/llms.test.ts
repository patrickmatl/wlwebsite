/**
 * /llms.txt: the map of the site that AI assistants read, and the one place where a wrong fact
 * does the most harm, because it is read without the page around it.
 *
 * The file is generated. src/lib/site-routes.ts lists every public URL (the same list builds
 * sitemap.xml) and src/lib/llms.ts turns it into text, so the two outputs cannot disagree. What these
 * tests hold the file to:
 *
 *   - the llmstxt.org shape: one H1, a quoted summary, H2 sections of "- [Title](url): description"
 *     items in a fixed order, and ## Optional last, holding the policy pages and then the guides
 *   - size: everything above ## Optional (the facts, the prices, the areas) stays under about 30 KB
 *   - no date: owner decision D3 keeps new dates out of visible copy, so the file prints no "last
 *     updated" line and no ISO date (the dates live in the sitemap lastmod and the JSON-LD)
 *   - every link is a live page: the route exists and no rule in next.config.js redirects it
 *   - parity with the sitemap, with no allowlist: every sitemap URL appears in llms.txt exactly once,
 *     and every URL in llms.txt is in the sitemap
 *   - the facts match business.ts, the owner rules hold (no ownership promise, no travel claim, no
 *     meeting away from the studio, no hype, no 2026 year, no 2016, no software brand or native file
 *     format in a copied guide title or excerpt), every price is a catalogue price in one format, and
 *     2013 is the founding year (rule 8)
 *   - the generator itself, on a few fixture routes: a guide in no cluster is still listed, a line
 *     never breaks, a price comes from the catalogue, a dash in an item name is a comma, and nothing
 *     is dropped
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import sitemap from '@/app/sitemap';
import * as llmsRoute from '@/app/llms.txt/route';
import { AREA_PAGES } from '@/data/area-pages';
import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from '@/data/business';
import { CLUSTERS } from '@/data/guide-clusters';
import { randInline } from '@/data/faqs/catalogue';
import { ALL_ITEMS } from '@/data/pricing';
import { buildLlmsTxt, itemName, LLMS_GUIDES_HEADING, LLMS_SECTIONS } from '@/lib/llms';
import { BLOG_PATH, LLMS_SECTION_IDS, routeUrl, siteRoutes, type SiteRoute } from '@/lib/site-routes';

const ROOT = process.cwd();
const ORIGIN = BUSINESS.url;

// ── reading the file, the sitemap and the redirects ──────────────────────────

let bodyOnce: Promise<{ response: Response; text: string }> | undefined;
const llms = () =>
  (bodyOnce ??= (async () => {
    const response = llmsRoute.GET();
    return { response, text: await response.clone().text() };
  })());

const strip = (url: string) => url.replace(ORIGIN, '').replace(/\/+$/, '') || '/';

type Link = { title: string; path: string; description: string };

function llmsLinks(text: string): Link[] {
  return [...text.matchAll(/^- \[([^\]]+)\]\((https?:\/\/[^)\s]+)\)(?::\s*(.*))?$/gm)].map((m) => ({
    title: m[1],
    path: strip(m[2]),
    description: (m[3] ?? '').trim(),
  }));
}

/** The lines of one H2 section, up to the next H2. */
function sectionLines(text: string, heading: string): string[] {
  const lines = text.split('\n');
  const start = lines.indexOf(`## ${heading}`);
  assert.notEqual(start, -1, `llms.txt has no "## ${heading}" section`);
  const end = lines.findIndex((line, i) => i > start && /^## /.test(line));
  return lines.slice(start + 1, end === -1 ? undefined : end);
}

/** The lines of one H3 block inside a section, up to the next H3 or H2. */
function blockLines(lines: string[], heading: string): string[] {
  const start = lines.indexOf(`### ${heading}`);
  assert.notEqual(start, -1, `llms.txt has no "### ${heading}" block`);
  const end = lines.findIndex((line, i) => i > start && /^#{2,3} /.test(line));
  return lines.slice(start + 1, end === -1 ? undefined : end);
}

const ISO_DAY = /(?<![\d-])\d{4}-\d{2}-\d{2}(?![\d-])/g;

// Owner decision D2 (no software brand names, no "native, editable, source or open files" wording, no native file
// formats such as AI) is defined once, as D2_RULES in scripts/check-built-schema.mjs. llms.txt copies each guide's
// title and excerpt word for word and is read without the guide around it, so a guide that explains "AI, EPS and
// PDF" in its own text still must not put that in its excerpt. site-routes.test.ts holds the hand-written route
// text to the same rules, and articles.test.ts holds every guide's title, excerpt and (the explainers aside) body.

const sitemapPaths = () => sitemap().map((e) => strip(e.url));

function routeExists(p: string): boolean {
  if (p === '/') return true;
  if (fs.existsSync(path.join(ROOT, 'src/app', p, 'page.tsx'))) return true;
  const blog = `${BLOG_PATH}/`;
  return p.startsWith(blog) && fs.existsSync(path.join(ROOT, 'src/content/blog', `${p.slice(blog.length)}.mdx`));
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

type Checker = {
  CLAIM_RULES: Array<{ id: string; find: (t: string) => unknown[] }>;
  HYPE_RULES: Array<{ id: string; find: (t: string) => unknown[] }>;
  YEAR_2026: RegExp;
  d2Hits: (text: string) => string[];
};
const loadChecker = () => import(pathToFileURL(path.join(ROOT, 'scripts/check-built-schema.mjs')).href) as Promise<Checker>;

// ── the shape ────────────────────────────────────────────────────────────────

describe('llms.txt: shape', () => {
  test('plain text, one H1, a quoted summary, then H2 sections of linked lists', async () => {
    const { response, text } = await llms();
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type') ?? '', /^text\/plain/);
    const lines = text.split('\n');
    assert.equal(lines.filter((l) => /^# /.test(l)).length, 1, 'exactly one H1');
    assert.equal(lines[0], `# ${BUSINESS.name}`);
    assert.ok(lines.some((l) => l.startsWith('> ')), 'a quoted summary under the H1');
    assert.ok(lines.filter((l) => /^## /.test(l)).length >= 5, 'sections are H2 headings');
    assert.ok(llmsLinks(text).length > 100, 'the link lists are present');
    assert.ok(text.endsWith('\n') && !text.endsWith('\n\n'), 'one newline at the end');
  });

  test('the route keeps its caching and its content type: a static, plain-text file', async () => {
    assert.equal(llmsRoute.dynamic, 'force-static');
    const { response } = await llms();
    assert.equal(response.headers.get('content-type'), 'text/plain; charset=utf-8');
  });

  test('every link is an absolute URL on the studio domain', async () => {
    const { text } = await llms();
    const bad = [...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]).filter((u) => !u.startsWith(`${ORIGIN}/`) && u !== ORIGIN);
    assert.deepEqual(bad, []);
  });

  test('every link carries a short description (llmstxt.org: [title](url): description)', async () => {
    const { text } = await llms();
    const bare = llmsLinks(text).filter((l) => !l.description);
    assert.deepEqual(bare.map((l) => l.path), [], 'These links have no description. A guide needs an excerpt in its front matter; a page needs a description in src/lib/site-routes.ts.');
  });

  test('each description is one line: every item is a single line with a link and a description, one item per route', async () => {
    const { text } = await llms();
    const lines = text.split('\n');
    const items = lines.filter((l) => l.startsWith('- '));
    const strict = /^- \[[^\]\n]+\]\(https:\/\/wlcreationx\.co\.za[^\s)]*\): \S.*$/;
    assert.deepEqual(items.filter((l) => !strict.test(l)), [], 'an item is not "- [title](url): description" on one line');
    assert.equal(items.length, siteRoutes().length, 'one item per route');
    // A description that wrapped would leave a line that belongs to no item. The only plain lines are the studio facts.
    const FACT = /^(?:Founded|Address|Contact|Hours|In person|Remote|Changes|Prices are|The studio works in person)\b/;
    const stray = lines.filter((l) => l !== '' && !/^(?:#|>|- )/.test(l) && !FACT.test(l));
    assert.deepEqual(stray, [], 'These lines belong to no item and are not a studio fact. A description or title may have broken across lines.');
  });

  test('the sections come in the llmstxt.org order, and ## Optional is last', async () => {
    const { text } = await llms();
    const headings = text.split('\n').filter((l) => /^## /.test(l)).map((l) => l.slice(3));
    assert.deepEqual(headings, LLMS_SECTIONS.map((s) => s.heading));
    assert.equal(headings[headings.length - 1], 'Optional');
    assert.ok(!headings.includes(LLMS_GUIDES_HEADING), 'the guides are not a section of their own: they sit inside Optional');
  });

  test('## Optional holds the policy pages, then the guides under their own heading, and nothing else', async () => {
    const { text } = await llms();
    const optional = sectionLines(text, 'Optional');
    const guidesAt = optional.indexOf(`### ${LLMS_GUIDES_HEADING}`);
    assert.notEqual(guidesAt, -1, 'the guides are a "### Guides" block inside Optional');
    // Everything before the guides block is a policy page.
    const policies = llmsLinks(optional.slice(0, guidesAt).join('\n')).map((l) => l.path).sort();
    assert.deepEqual(policies, ['/data-protection-policy-pretoria', '/legal-terms-pretoria', '/website-cookie-guidelines-pretoria']);
    // Everything in the guides block is the library page or a guide, and every one of them is there.
    const inGuides = llmsLinks(blockLines(optional, LLMS_GUIDES_HEADING).join('\n')).map((l) => l.path).sort();
    const want = siteRoutes().filter((r) => r.section === 'guides').map((r) => r.path).sort();
    const postsOnDisk = fs.readdirSync(path.join(ROOT, 'src/content/blog')).filter((f) => f.endsWith('.mdx')).length;
    assert.ok(want.length > postsOnDisk, `${want.length} guide routes for ${postsOnDisk} posts: the library page and the History article come on top`);
    assert.deepEqual(inGuides, want);
    assert.equal(llmsLinks(optional.join('\n')).length, policies.length + want.length, 'nothing else sits under Optional');
  });

  test('the library page comes first in the guides block, ahead of the cluster headings', async () => {
    const { text } = await llms();
    const block = blockLines(sectionLines(text, 'Optional'), LLMS_GUIDES_HEADING);
    const firstLink = llmsLinks(block.join('\n'))[0];
    assert.equal(firstLink?.path, BLOG_PATH);
    assert.ok(block.findIndex((l) => l.startsWith(`- [`)) < block.findIndex((l) => /^#### /.test(l)), 'the library link comes before the first cluster heading');
  });

  test('the part above ## Optional is under 30 KB: the guides move under Optional so the facts and prices stay short (A7 6.3 item 9)', async () => {
    const { text } = await llms();
    const above = text.slice(0, text.indexOf('\n## Optional') + 1);
    assert.ok(above.includes('## Areas'), 'Optional is the last section, so the whole of the other sections is above it');
    const bytes = Buffer.byteLength(above, 'utf8');
    assert.ok(bytes < 30_000, `${bytes} bytes above ## Optional. Move text under Optional or shorten a description.`);
  });

  test('the web design page is the first link under Web design', async () => {
    const { text } = await llms();
    const links = llmsLinks(sectionLines(text, 'Web design').join('\n'));
    assert.equal(links[0]?.path, '/web-design-pretoria');
    assert.ok(links.some((l) => l.path === '/pricing/website-design-pretoria'), 'the website price page follows in the same section');
  });

  test('Guides are grouped by cluster, and a guide in no cluster is under "More guides"', async () => {
    const { text } = await llms();
    const clusterOf = (slug: string) => CLUSTERS.find((c) => c.guides.some((g) => g.slug === slug));
    let heading = '';
    let grouped = 0;
    for (const line of blockLines(sectionLines(text, 'Optional'), LLMS_GUIDES_HEADING)) {
      const cluster = /^#### (.+)$/.exec(line);
      if (cluster) {
        heading = cluster[1];
        continue;
      }
      const link = llmsLinks(line)[0];
      if (!link || !link.path.startsWith(`${BLOG_PATH}/`)) continue;
      const slug = link.path.slice(BLOG_PATH.length + 1);
      const first = clusterOf(slug);
      assert.equal(heading, first ? first.label : 'More guides', `${slug} is listed under "${heading}"`);
      grouped += 1;
    }
    const guides = siteRoutes().filter((r) => r.kind === 'guide');
    assert.equal(grouped, guides.length, 'every guide is listed under a cluster heading or "More guides"');
  });

  test('each guide line carries the guide excerpt', async () => {
    const { text } = await llms();
    const byPath = new Map(llmsLinks(text).map((l) => [l.path, l]));
    for (const route of siteRoutes().filter((r) => r.kind === 'guide')) {
      const link = byPath.get(route.path);
      assert.ok(link, `${route.path} is not in llms.txt`);
      assert.equal(link.description, route.description, route.path);
      // Brackets in a title would end the link text early, so the file writes them as parentheses.
      assert.equal(link.title, route.title.replace(/\s+/g, ' ').replace(/\[/g, '(').replace(/\]/g, ')'), route.path);
    }
  });

  test('every price page and service page carries its catalogue price, in the one format the site uses', async () => {
    const { text } = await llms();
    const byPath = new Map(llmsLinks(text).map((l) => [l.path, l]));
    const priced = siteRoutes().filter((r) => (r.section === 'web' || r.section === 'services') && r.path !== '/pricing');
    assert.ok(priced.length >= 40, `only ${priced.length} priced pages: has a section moved?`);
    for (const route of priced) {
      assert.ok(route.priceId, `${route.path} has no priceId, so llms.txt prints no price for it`);
      const link = byPath.get(route.path);
      assert.ok(link, `${route.path} is not in llms.txt`);
      assert.ok(link.description.endsWith(`${randInline(route.priceId)}.`), `${route.path}: "${link.description}" should end with ${randInline(route.priceId)}.`);
    }
    // R2,080 and from R8,980, never R2 080 (a no-break space) and never a bare R2080.
    assert.deepEqual(text.match(/\bR\d{1,3}[   ]\d{3}\b/g) ?? [], [], 'a price is written with a space instead of a comma');
    assert.deepEqual(text.match(/\bR\d{4,}\b/g) ?? [], [], 'a price is written without its comma');
  });

  test('the Areas section marks each remote page as remote and each in-person page as in person', async () => {
    const { text } = await llms();
    const byPath = new Map(llmsLinks(text).map((l) => [l.path, l]));
    const areas = AREA_PAGES.filter((a) => a.placeName !== 'Pretoria'); // the Pretoria service pages sit under Services and prices
    assert.ok(areas.length >= 40, `only ${areas.length} area pages`);
    for (const area of areas) {
      const link = byPath.get(`/${area.slug}`);
      assert.ok(link, `/${area.slug} is not in llms.txt`);
      assert.match(link.description, area.coverage === 'remote' ? /^Remote/ : /^In person/, `/${area.slug} is ${area.coverage}`);
    }
    const areaSection = llmsLinks(sectionLines(text, 'Areas').join('\n'));
    assert.equal(areaSection.length, areas.length, 'the Areas section lists exactly the area pages');
  });

  test('no "last updated" line and no date: owner decision D3 keeps new dates out of visible copy', async () => {
    const { text } = await llms();
    assert.ok(!/last\s+(?:updated|modified|changed)|\bupdated\s*:|\bmodified\s*:/i.test(text), 'llms.txt prints a "last updated" line. The honest dates are the sitemap lastmod and the JSON-LD.');
    assert.deepEqual(text.match(ISO_DAY) ?? [], [], 'llms.txt prints a date (2026-12-01 form). D3 allows none; the owner can say otherwise.');
  });
});

// ── every link is a live page ────────────────────────────────────────────────

describe('llms.txt: links', () => {
  test('every link is a page that exists and is not redirected', async () => {
    const { text } = await llms();
    const redirects = await redirectMatchers();
    const links = llmsLinks(text);
    const dead = links.filter((l) => !routeExists(l.path)).map((l) => `${l.path} has no page`);
    const moved = links.filter((l) => redirects.some((r) => r.test(l.path))).map((l) => `${l.path} is redirected by next.config.js`);
    assert.deepEqual([...dead, ...moved], []);
  });

  test('the careers page is noindex (owner decision D9), so it is not listed', async () => {
    const { text } = await llms();
    assert.ok(!text.includes('/join-our-team-pretoria'));
  });
});

// ── parity with the sitemap ──────────────────────────────────────────────────

describe('llms.txt: parity with the sitemap', () => {
  test('every sitemap URL appears in llms.txt exactly once, with no exceptions', async () => {
    const { text } = await llms();
    const counts = new Map<string, number>();
    for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) counts.set(strip(m[1]), (counts.get(strip(m[1])) ?? 0) + 1);
    const wrong = sitemap()
      .map((e) => strip(e.url))
      .filter((p) => counts.get(p) !== 1)
      .map((p) => `${p}: ${counts.get(p) ?? 0} times`);
    assert.deepEqual(wrong, [], `Each sitemap URL must appear once in llms.txt. Add the page to the registry in src/lib/site-routes.ts:\n${wrong.join('\n')}`);
  });

  test('every page llms.txt lists is in the sitemap', async () => {
    const { text } = await llms();
    const inSitemap = new Set(sitemapPaths());
    const extra = llmsLinks(text).map((l) => l.path).filter((p) => !inSitemap.has(p));
    assert.deepEqual(extra, [], `llms.txt lists pages the sitemap does not: ${extra.join(', ')}`);
  });

  test('the two outputs are the same list: same URLs, no URL twice, both built from the registry', async () => {
    const { text } = await llms();
    const fromLlms = llmsLinks(text).map((l) => l.path);
    const fromSitemap = sitemapPaths();
    assert.equal(new Set(fromLlms).size, fromLlms.length, 'llms.txt lists a URL twice');
    assert.equal(new Set(fromSitemap).size, fromSitemap.length, 'the sitemap lists a URL twice');
    assert.deepEqual([...fromLlms].sort(), [...fromSitemap].sort());
    assert.deepEqual(
      siteRoutes().map((r) => routeUrl(r.path)),
      sitemap().map((e) => e.url),
      'the sitemap is the registry, in order',
    );
    assert.equal(fromLlms.length, siteRoutes().length, 'one link per route');
  });
});

// ── the facts and the owner rules ────────────────────────────────────────────

describe('llms.txt: facts and owner rules', () => {
  test('contact, address and hours are the ones in business.ts, and Sunday is closed', async () => {
    const { text } = await llms();
    assert.ok(text.includes(BUSINESS.phoneDisplay), 'the phone number');
    assert.ok(text.includes(BUSINESS.email), 'the email address');
    assert.ok(text.includes(FULL_ADDRESS), 'the full address');
    assert.ok(text.includes(OPENING_HOURS_TEXT), `the hours "${OPENING_HOURS_TEXT}"`);
    assert.match(text, /Sunday closed/);
  });

  test('coverage follows rule 4: in person in Pretoria and Centurion, remote elsewhere, on-site by arrangement with travel agreed first', async () => {
    const { text } = await llms();
    const lines = text.split('\n');
    assert.ok(lines.some((l) => /in person/i.test(l) && /Pretoria/.test(l) && /Centurion/.test(l)), 'in person: Pretoria and Centurion');
    assert.ok(lines.some((l) => /remote/i.test(l) && /by arrangement/i.test(l) && /agreed/i.test(l)), 'remote elsewhere, on-site by arrangement, travel agreed first');
    const travelWithFigure = text.split(/(?<=[.!?])\s+/).filter((s) => /\btravel/i.test(s) && /\bR\s?\d/.test(s));
    assert.deepEqual(travelWithFigure, [], 'no travel figure');
  });

  test('client meetings are at the studio (D14): the studio facts name no meeting away from it', async () => {
    const { text } = await llms();
    const facts = sectionLines(text, 'About').filter((l) => l !== '' && !l.startsWith('- '));
    assert.ok(facts.length >= 6, 'the studio facts are the plain lines under ## About');
    assert.deepEqual(facts.filter((l) => /\bmeetings?\b/i.test(l)), [], 'The on-site example is a shoot. Meetings with clients are at the studio.');
  });

  test('one studio, no branch offices, founded 2013', async () => {
    const { text } = await llms();
    assert.match(text, /\b2013\b/);
    assert.match(text, /one studio/i);
    assert.match(text, /no branch offices/i);
  });

  test('2016 is not printed: it belongs on the About page only (rule 8)', async () => {
    const { text } = await llms();
    assert.ok(!/\b2016\b/.test(text), 'llms.txt prints 2016 (the registration year). Say "founded 2013" only; 2016 is for the About page.');
    assert.ok(!/\bregistered\b/i.test(text), 'llms.txt says "registered"');
  });

  test('no banned claim and no hype word', async () => {
    const { text } = await llms();
    const checker = await loadChecker();
    const found = [
      ...checker.CLAIM_RULES.filter((r) => r.find(text).length > 0).map((r) => r.id),
      ...checker.HYPE_RULES.filter((r) => r.find(text).length > 0).map((r) => `hype:${r.id}`),
    ];
    assert.deepEqual(found, [], `llms.txt breaks the owner rules: ${found.join(', ')}`);
  });

  test('the year says 2027, never 2026: only a -2026 slug, which is a URL and never changes, may carry it', async () => {
    const { text } = await llms();
    const { YEAR_2026 } = await loadChecker();
    const hits = text.split('\n').filter((line) => YEAR_2026.test(line));
    assert.deepEqual(hits, [], 'Say 2027 in copy. A slug that ends in -2026 stays as it is.');
  });

  test('no software brand and no native file format (D2) in the file, a copied guide title or excerpt included', async () => {
    const { text } = await llms();
    const { d2Hits } = await loadChecker();
    const hits = text
      .split('\n')
      .flatMap((line) => d2Hits(line).map((id) => `${id}: ${line.slice(0, 140)}`));
    assert.deepEqual(
      hits,
      [],
      'D2 keeps software brands and native file formats out of copy. A guide title or excerpt is copied into llms.txt word for word: reword it in the guide\'s front matter.',
    );
  });

  test('the D2 check is not blind: it catches the wording it exists for and leaves ordinary text alone', async () => {
    const { d2Hits } = await loadChecker();
    assert.deepEqual(d2Hits('AI, EPS, PDF, SVG, PNG and JPG in plain language'), ['the AI file type']);
    assert.deepEqual(d2Hits('Send the PSD and the AI file'), ['a software brand', 'the AI file type']);
    assert.deepEqual(d2Hits('Edited in Photoshop or Figma'), ['a software brand']);
    assert.deepEqual(d2Hits('You get the native files and the editable files'), ['native, editable, source or open files']);
    assert.deepEqual(d2Hits('How AI search tools read a small business website'), [], 'AI as artificial intelligence is not a file type');
    assert.deepEqual(d2Hits('Logo file formats in plain language: vector vs raster, CMYK vs RGB, which file goes where.'), []);
  });

  test('every rand amount is a catalogue price', async () => {
    const { text } = await llms();
    // R1,234 · R 1 234 · R1234 · R1,234.00, as src/lib/__tests__/guards.test.ts reads them.
    const RAND = /(?<![A-Za-z0-9])R\s?(\d{1,3}(?:[ ,  ]\d{3})+|\d{3,})(?:\.\d{2})?(?!\d)/g;
    const found = [...text.matchAll(RAND)].map((m) => Number(m[1].replace(/[^\d]/g, ''))).filter((n) => n >= 100);
    assert.ok(found.length >= 40, `only ${found.length} prices in llms.txt: has the price section moved?`);
    const catalogue = new Set(ALL_ITEMS.map((i) => i.amount).filter((a): a is number => a !== null));
    const strays = [...new Set(found.filter((n) => !catalogue.has(n)))];
    assert.deepEqual(strays, [], 'llms.txt shows amounts that are not in pricing.ts. A page gets a priceId; a guide excerpt must use catalogue prices.');
  });

  test('the file is a map, not a copy of the site: it stays well under 100 KB', async () => {
    const { text } = await llms();
    assert.ok(Buffer.byteLength(text, 'utf8') < 100_000, `${Buffer.byteLength(text, 'utf8')} bytes`);
  });
});

// ── the generator, on fixture routes ─────────────────────────────────────────

const fixture = (over: Partial<SiteRoute> & Pick<SiteRoute, 'path'>): SiteRoute => ({
  kind: 'core',
  title: 'A page',
  description: 'A plain sentence about the page.',
  section: 'services',
  ...over,
});

describe('buildLlmsTxt (the pure generator)', () => {
  test('the real registry gives the same text as the route', async () => {
    const { text } = await llms();
    assert.equal(buildLlmsTxt(siteRoutes()), text);
  });

  test('a guide in no cluster, or in a cluster that does not exist, is still listed, under "More guides"', () => {
    const text = buildLlmsTxt([
      fixture({ path: `${BLOG_PATH}/alone`, kind: 'guide', section: 'guides', title: 'Alone', description: 'No cluster holds this guide.' }),
      fixture({ path: `${BLOG_PATH}/lost`, kind: 'guide', section: 'guides', title: 'Lost', description: 'Its cluster is gone.', cluster: 'no-such-cluster' }),
    ]);
    assert.match(text, /#### More guides\n\n- \[Alone\]\(https:\/\/wlcreationx\.co\.za\/creative-industry-blog-pretoria\/alone\): No cluster holds this guide\.\n- \[Lost\]/);
    assert.deepEqual(llmsLinks(text).map((l) => l.path), [`${BLOG_PATH}/alone`, `${BLOG_PATH}/lost`]);
  });

  test('a guide in a cluster is listed under the cluster label', () => {
    const cluster = CLUSTERS[0];
    const text = buildLlmsTxt([
      fixture({ path: `${BLOG_PATH}/one`, kind: 'guide', section: 'guides', title: 'One', description: 'In a cluster.', cluster: cluster.id }),
    ]);
    assert.match(text, new RegExp(`#### ${escapeRe(cluster.label)}\\n\\n- \\[One\\]`));
    assert.ok(!text.includes('More guides'));
  });

  test('the guides are filed inside Optional, after the policy pages; Optional is left out when it would be empty', () => {
    const policy = fixture({ path: '/policy', kind: 'legal', section: 'optional', title: 'A policy', description: 'A policy page.' });
    const hub = fixture({ path: BLOG_PATH, section: 'guides', title: 'The library', description: 'The guides library.' });
    const guide = fixture({ path: `${BLOG_PATH}/one`, kind: 'guide', section: 'guides', title: 'One', description: 'A guide.' });
    const text = buildLlmsTxt([guide, hub, policy]); // the order the routes arrive in does not matter
    const headings = text.split('\n').filter((l) => /^#{2,4} /.test(l));
    assert.deepEqual(headings, ['## About', '## Optional', '### Guides', '#### More guides'], 'the studio facts always print under About');
    assert.deepEqual(llmsLinks(text).map((l) => l.path), ['/policy', BLOG_PATH, `${BLOG_PATH}/one`], 'policy page, then the library, then the guides');
    assert.ok(!buildLlmsTxt([fixture({ path: '/a' })]).includes('## Optional'), 'no policy page and no guide: no Optional heading');
    // Guides alone still get Optional, so a registry with no policy page does not lose its guides.
    assert.deepEqual(llmsLinks(buildLlmsTxt([guide])).map((l) => l.path), [`${BLOG_PATH}/one`]);
  });

  test('a line never breaks: line breaks and runs of spaces in a description or title are flattened, brackets are softened', () => {
    const text = buildLlmsTxt([
      fixture({ path: '/x', title: 'A [bracketed]\ntitle', description: 'First line.\n\nSecond   line\twith a tab.' }),
    ]);
    const item = text.split('\n').filter((l) => l.startsWith('- ['));
    assert.deepEqual(item, ['- [A (bracketed) title](https://wlcreationx.co.za/x): First line. Second line with a tab.']);
    assert.equal(llmsLinks(text).length, 1);
  });

  test('a price comes from the catalogue: a fixed price, a "from" price and a monthly price, in the comma format', () => {
    const text = buildLlmsTxt([
      fixture({ path: '/a', description: 'A logo.', priceId: 'logo-2' }),
      fixture({ path: '/b', description: 'A website', priceId: 'website' }),
      fixture({ path: '/c', description: 'A plan.', priceId: 'maintenance-essential' }),
    ]);
    const lines = text.split('\n').filter((l) => l.startsWith('- ['));
    assert.ok(lines[0].endsWith('A logo. Logo design, 2 concepts: R2,080.'), lines[0]);
    assert.ok(lines[1].endsWith('A website. Business website design: from R8,980.'), lines[1]);
    assert.ok(lines[2].endsWith('A plan. Website maintenance, Essential: R1,500/month.'), lines[2]);
  });

  test('a catalogue name joined to its tier by an em dash, an en dash or a hyphen reads the same: a comma', () => {
    assert.equal(itemName('Logo design — 2 concepts'), 'Logo design, 2 concepts');
    assert.equal(itemName('Logo design – 2 concepts'), 'Logo design, 2 concepts');
    assert.equal(itemName('Email marketing - Essential'), 'Email marketing, Essential');
    assert.equal(itemName('Flyer design (A6–A4)'), 'Flyer design (A6–A4)', 'a range with no spaces round its dash is kept');
    assert.equal(itemName('E-commerce website - Basic'), 'E-commerce website, Basic', 'a hyphen inside a word is kept');
    const text = buildLlmsTxt([
      fixture({ path: '/a', description: 'An em dash name.', priceId: 'logo-2' }),
      fixture({ path: '/b', description: 'A hyphen name.', priceId: 'email-essential' }),
    ]);
    const lines = text.split('\n').filter((l) => l.startsWith('- ['));
    assert.ok(lines[0].endsWith('Logo design, 2 concepts: R2,080.'), lines[0]);
    assert.ok(lines[1].endsWith('Email marketing, Essential: R2,850/month.'), lines[1]);
  });

  test('an unknown price id fails loudly instead of printing a made-up price', () => {
    assert.throws(() => buildLlmsTxt([fixture({ path: '/a', priceId: 'no-such-item' })]), /no-such-item/);
  });

  test('a route with an unknown section is not dropped: it goes under Optional', () => {
    const text = buildLlmsTxt([fixture({ path: '/odd', section: 'nowhere' as SiteRoute['section'] })]);
    assert.deepEqual(llmsLinks(sectionLines(text, 'Optional').join('\n')).map((l) => l.path), ['/odd']);
  });

  test('every route is printed once, whatever its section', () => {
    const routes = LLMS_SECTION_IDS.map((id, i) => fixture({ path: `/s${i}`, section: id }));
    const text = buildLlmsTxt(routes);
    assert.deepEqual(llmsLinks(text).map((l) => l.path).sort(), routes.map((r) => r.path).sort());
  });

  test('the file carries no date, whatever dates the routes have (D3)', () => {
    const text = buildLlmsTxt([fixture({ path: '/a', updated: '2026-11-30' }), fixture({ path: '/b', updated: '2026-12-01' }), fixture({ path: '/c' })]);
    assert.ok(!/last\s+updated/i.test(text));
    assert.deepEqual(text.match(ISO_DAY) ?? [], []);
  });

  test('an empty registry still gives a valid file: the H1, the summary and the studio facts', () => {
    const text = buildLlmsTxt([]);
    assert.equal(text.split('\n')[0], `# ${BUSINESS.name}`);
    assert.ok(text.includes(FULL_ADDRESS));
    assert.deepEqual(llmsLinks(text), []);
  });
});
