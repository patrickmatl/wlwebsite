/**
 * The rules linter: one suite over the source, the rendered pages and the built-HTML checker.
 *
 * The SEO and trust plan set ten hard rules and a list of owner decisions (CRITIC 6.1, 6.6). Each
 * builder checked their own pages by hand. This file keeps the breaches out for good:
 *
 *   1. banned wording in copy: a travel-free claim outside Pretoria and Centurion, file-ownership
 *      promises, "unlimited", "24/7", "free consultation", VAT statements and the owner's hype words
 *   2. the year: no "2026" in titles, descriptions, H1s, breadcrumb labels or any copy (slugs and the
 *      honest date fields are exempt, because the pattern skips them)
 *   3. markup that must not exist: Review, AggregateRating, a second LocalBusiness node
 *   4. the facts: founded 2013, one studio, the Pretoria metro plus South Africa
 *   5. hard rule 1: the area-page freeze (no new area, city or suburb page)
 *   6. every static page, rendered: FAQ schema equals the visible text, nothing hidden by opacity:0,
 *      one H1, no page-level LocalBusiness, WebSite or BreadcrumbList nodes
 *   7. scripts/check-built-schema.mjs, the same checks over the HTML `next build` writes, among them the
 *      guide-page checks (one Article node, one FAQPage of 3 to 5 questions, no date on a new guide). Its
 *      word lists and checks are imported here, so there is one definition and it is tested before a build.
 *
 * Release 3 emptied the allowlists: the guides were rewritten to the template, the History article lost the
 * other firms' names and the unused ContactCTA component was deleted. The machinery stays. A breach that has to
 * wait for a named work item goes on LEGACY with that item and a reason, and a test fails when an entry is
 * stale, so the list only shrinks: when you fix a file, delete its entry (the failure message says which).
 * A breach with no entry fails the suite. Guides are audited one by one in articles.test.ts.
 *
 * Node's built-in runner, through tsx:
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import React from 'react';
// renderToString, not renderToStaticMarkup: it writes the same <!-- --> separators between text nodes
// that the pages carry in the HTML `next build` writes, so the checker is tried on the real shape.
import { renderToString } from 'react-dom/server';
import matter from 'gray-matter';

import { AREA_PAGES } from '@/data/area-pages';
import { BUSINESS, FULL_ADDRESS, LOCAL_BUSINESS, OPENING_HOURS_TEXT } from '@/data/business';
import { ALL_ITEMS, STANDARD_INCLUSIONS } from '@/data/pricing';
import { breadcrumbName, breadcrumbTrail } from '@/lib/schema';
import { webPageNode } from '@/data/page-meta';
import { NO_VISIBLE_DATE_FROM as NO_VISIBLE_DATE_FROM_BLOG } from '@/lib/blog';
import FaqSection from '@/components/FaqSection';

// The components in this repo are written for the automatic JSX runtime. tsx compiles them with the
// classic one, so React has to be in scope to render them here (web-pillar.test.ts does the same).
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

// ── the built-HTML checker, loaded once ──────────────────────────────────────

type Violation = { code: string; message: string };
type Rule = { id: string; label?: string; find: (text: string) => unknown[] };
type Checker = {
  checkPage: (html: string, url?: string, opts?: { mode?: 'built' | 'fragment'; skip?: string[] }) => Violation[];
  checkBuild: (root: string, opts?: { ignore?: string[]; only?: string }) => { pages: number; results: Array<Violation & { url: string }> };
  urlForFile: (root: string, file: string) => string;
  travelClaims: (text: string) => Array<{ why: string; sentence: string }>;
  ownershipSentence: () => string | null;
  decodeEntities: (s: string) => string;
  htmlToText: (s: string) => string;
  CLAIM_RULES: Rule[];
  HYPE_RULES: Rule[];
  D2_RULES: Array<{ id: string; re: RegExp }>;
  d2Hits: (text: string) => string[];
  CODE_DYNAMIC: RegExp;
  YEAR_2026: RegExp;
  OUTSIDE_METRO_PLACES: string[];
  NO_VISIBLE_DATE_FROM: string;
};

const SCRIPT = path.join(ROOT, 'scripts/check-built-schema.mjs');
let checkerPromise: Promise<Checker> | undefined;
const loadChecker = () => (checkerPromise ??= import(pathToFileURL(SCRIPT).href) as Promise<Checker>);

// ── reading the source ───────────────────────────────────────────────────────

// Copy lives in the pages, components, data and guides, and in the marketing docs. The studio,
// portal and API are internal tools, pricing.ts is the catalogue that defines what may be said, and
// test files quote the banned wording on purpose.
const SCAN_DIRS = ['src/app', 'src/components', 'src/data', 'src/content', 'docs/marketing'];
const SKIP = [
  /^src\/app\/(studio|portal|api)\//,
  /^src\/components\/crm\//,
  /^src\/data\/pricing\.ts$/,
  /\.test\.tsx?$/,
];

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) walk(rel, out);
    else if (/\.(tsx?|mdx?)$/.test(entry.name) && !SKIP.some((r) => r.test(rel))) out.push(rel);
  }
  return out;
}

const FILES = SCAN_DIRS.flatMap((d) => (fs.existsSync(path.join(ROOT, d)) ? walk(d) : []));

/** What a reader can see: code and doc comments are history, not copy. */
function copyOf(rel: string): string {
  const src = read(rel);
  if (/\.tsx?$/.test(rel)) return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  return src.replace(/<!--[\s\S]*?-->/g, '');
}

/** Static page routes under src/app, the same set internal-links.test.ts walks. */
function pageRoutes(dir = path.join(ROOT, 'src/app'), base = ''): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const name = e.name;
    if (name.startsWith('[') || name.startsWith('(') || name.startsWith('_')) continue;
    if (['api', 'portal', 'studio', 'q', 'i', 'fonts'].includes(name) && base === '') continue;
    const p = `${base}/${name}`;
    if (fs.existsSync(path.join(dir, name, 'page.tsx'))) out.push(p);
    out.push(...pageRoutes(path.join(dir, name), p));
  }
  return out;
}

const mdxSlugs = fs
  .readdirSync(path.join(ROOT, 'src/content/blog'))
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => f.replace(/\.mdx$/, ''));

// ── the named allowlists ─────────────────────────────────────────────────────

type Legacy = {
  file: string;
  rule: string;
  /** For the hype rule: the words that may remain. Any other hype word in the file fails. */
  words?: string[];
  /** The work item that removes the breach. */
  item: string;
  why: string;
};

/*
  Empty after Release 3. What was on it: the guides that W15 and W16 rewrote (ownership wording, "tailored"),
  the History article that W18 rewrote (it named two other firms) and the unused ContactCTA component that W20
  deleted. The area page copy, the llms.txt lines and the legacy price pages went in Release 2. An entry is
  { file, rule, words?, item, why }, where `rule` is a CLAIM_RULES id or "hype".
*/
const LEGACY: Legacy[] = [];

/** The legal terms are a legal document. Whether their VAT clause stays is owner decision D11. */
const VAT_EXEMPT = new Set(['src/data/terms.ts']);

type Hits = Map<string, Set<string>>;

/** The banned wording in one file: rule id to the distinct matches (the hype rule maps to the words). */
function hitsOf(file: string, checker: Checker): Hits {
  const text = copyOf(file);
  const hits: Hits = new Map();
  for (const rule of checker.CLAIM_RULES) {
    if (rule.id === 'vat' && VAT_EXEMPT.has(file)) continue;
    const found = rule.find(text);
    if (found.length > 0) hits.set(rule.id, new Set(found.map((m) => String(m).replace(/\s+/g, ' ').slice(0, 80))));
  }
  const hypeText = /\.tsx?$/.test(file)
    ? text.split('\n').filter((line) => !checker.CODE_DYNAMIC.test(line)).join('\n')
    : text;
  const words = new Set<string>();
  for (const rule of checker.HYPE_RULES) if (rule.find(hypeText).length > 0) words.add(rule.id);
  if (words.size > 0) hits.set('hype', words);
  return hits;
}

// ── 1. banned wording ────────────────────────────────────────────────────────

describe('banned claims and hype words in copy', () => {
  test('there are copy files to scan', () => {
    assert.ok(FILES.length > 200, `only ${FILES.length} files found. Is the test running from the repo root?`);
    assert.ok(FILES.includes('docs/marketing/gbp-listing.md'), 'docs/marketing is part of the scan (A8 A8)');
    assert.ok(FILES.some((f) => f.startsWith('src/content/blog/')), 'the guides are part of the scan');
  });

  test('the travel rule reads sentences: Pretoria and Centurion only, never a figure, never another place', async () => {
    const { travelClaims } = await loadChecker();
    const bad = [
      'We film in Pretoria, Centurion, Johannesburg and Sandton at no extra travel charge.',
      'There is no travel charge anywhere in Gauteng.',
      'Travel is free across South Africa.',
      'No additional travel cost for shoots in Midrand.',
      'We film on site with no travel charge.',
      'We cover the travel costs anywhere in Gauteng.',
      'We come to you in Johannesburg at no extra cost.',
    ];
    for (const text of bad) assert.equal(travelClaims(text).length, 1, `should be flagged: ${text}`);
    const fine = [
      'We film on location in Pretoria and Centurion with no extra travel charge. Anywhere else, on-site filming is by arrangement, and we cost and agree the travel with you first.',
      'Meetings and shoots in Centurion, as part of the Pretoria area, carry no travel charge.',
      'Pretoria and Centurion carry no extra travel charge. Johannesburg is by arrangement, and travel is agreed first.',
      'Elsewhere in South Africa, travel has a cost that we quote and agree with you first.',
      'Hosting is billed at no extra cost for the first year.',
    ];
    for (const text of fine) assert.deepEqual(travelClaims(text), [], `should pass: ${text}`);
  });

  test('a travel figure is banned (rule 4), a brochure for travel agents is not', async () => {
    const rule = (await loadChecker()).CLAIM_RULES.find((r) => r.id === 'travel-figure')!;
    assert.equal(rule.find('Travel costs R450 a trip outside Pretoria.').length, 1);
    assert.equal(rule.find('We charge R6 per km.').length, 1);
    assert.deepEqual(rule.find('A brochure, at R2,590, for travel agents and events.'), []);
    assert.deepEqual(rule.find('Event coverage is R9,850. Elsewhere by arrangement, with travel agreed first.'), []);
  });

  test('the ownership rule lets the catalogue sentence through and nothing like it', async () => {
    const checker = await loadChecker();
    const rule = checker.CLAIM_RULES.find((r) => r.id === 'ownership')!;
    const sentence = checker.ownershipSentence();
    assert.ok(sentence, 'could not read the ownership sentence from pricing.ts');
    assert.ok(STANDARD_INCLUSIONS.some((line) => line === sentence), 'the sentence must be a STANDARD_INCLUSIONS line, verbatim');
    assert.deepEqual(rule.find(`Standard terms: "${sentence}."`), []);
    assert.deepEqual(rule.find("startsWith('You own the artwork')"), []);
    for (const text of [
      'You own the files once the project is paid for.',
      'Every logo comes with vector files you own.',
      'The final files the client owns are delivered at handover.',
      'Print-ready vector files owned by the client.',
      'You own the site.',
      'The design belongs to your business once the project is paid for.',
    ]) {
      assert.ok(rule.find(text).length > 0, `should be flagged: ${text}`);
    }
    // Advice to a reader about what to ask any studio is not a promise by this one.
    assert.deepEqual(rule.find('Ask whether you own the final files before you sign.'), []);
  });

  test('the catalogue itself makes none of the banned claims and says the ownership sentence once', async () => {
    const checker = await loadChecker();
    const src = read('src/data/pricing.ts').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    for (const rule of checker.CLAIM_RULES) {
      if (rule.id === 'ownership' || rule.id === 'vat') continue;
      assert.deepEqual(rule.find(src), [], `pricing.ts breaks the "${rule.id}" rule`);
    }
    const lines = ALL_ITEMS.flatMap((i) => [...i.includes, i.notes ?? '']).filter((l) => /\byou own\b/i.test(l));
    assert.deepEqual(lines, [], 'item lines must not repeat the ownership promise; only STANDARD_INCLUSIONS says it');
    assert.equal(STANDARD_INCLUSIONS.filter((l) => /\byou own\b/i.test(l)).length, 1);
  });

  test('no file breaks a rule unless it is on the allowlist', async () => {
    const checker = await loadChecker();
    const label = new Map(checker.CLAIM_RULES.map((r): [string, string] => [r.id, r.label ?? r.id]));
    const unexpected: string[] = [];
    for (const file of FILES) {
      for (const [rule, found] of hitsOf(file, checker)) {
        const entry = LEGACY.find((e) => e.file === file && e.rule === rule);
        if (!entry) {
          const what = rule === 'hype' ? `hype words (${[...found].join(', ')})` : `${label.get(rule)}: "${[...found][0]}"`;
          unexpected.push(`${file}: ${what}`);
        } else if (rule === 'hype') {
          const extra = [...found].filter((w) => !(entry.words ?? []).includes(w));
          if (extra.length > 0) unexpected.push(`${file}: hype words not on the allowlist (${extra.join(', ')})`);
        }
      }
    }
    assert.deepEqual(
      unexpected,
      [],
      'These break the owner rules. Fix the copy; do not widen the allowlist for new text.\n' + unexpected.join('\n'),
    );
  });

  test('the allowlist is not stale: every entry still breaks the rule it names', async () => {
    const checker = await loadChecker();
    const stale: string[] = [];
    for (const entry of LEGACY) {
      if (!fs.existsSync(path.join(ROOT, entry.file))) {
        stale.push(`${entry.file} no longer exists. Remove its "${entry.rule}" entry (${entry.item}).`);
        continue;
      }
      const hits = hitsOf(entry.file, checker);
      const found = hits.get(entry.rule);
      if (!found) {
        stale.push(`${entry.file} no longer breaks "${entry.rule}". Remove its entry from LEGACY (${entry.item}).`);
        continue;
      }
      for (const word of entry.words ?? []) {
        if (!found.has(word)) stale.push(`${entry.file} no longer uses "${word}". Remove it from the entry's words (${entry.item}).`);
      }
    }
    assert.deepEqual(stale, [], stale.join('\n'));
  });

  test('every allowlist entry names the item that removes it', () => {
    for (const entry of LEGACY) {
      assert.ok(entry.item.trim().length > 10 && entry.why.trim().length > 10, `${entry.file} (${entry.rule}) needs an item and a reason`);
    }
  });
});

// ── 2. the year ──────────────────────────────────────────────────────────────

describe('the year says 2027, never 2026 (rule 3, D3)', () => {
  test('no copy file says 2026 as a year (slugs, ISO dates and quote numbers are not copy)', async () => {
    const { YEAR_2026 } = await loadChecker();
    const hits: string[] = [];
    for (const file of FILES) {
      const text = copyOf(file);
      for (const found of text.matchAll(new RegExp(YEAR_2026.source, 'g'))) {
        const at = found.index ?? 0;
        hits.push(`${file}: "${text.slice(Math.max(0, at - 30), at + 20).replace(/\s+/g, ' ')}"`);
      }
    }
    assert.deepEqual(hits, [], 'Say 2027 in visible copy. Honest date fields (ISO dates) and -2026 slugs are fine.\n' + hits.join('\n'));
  });

  test('every breadcrumb label shows 2027 for a -2026 slug, on every route and guide', async () => {
    const { YEAR_2026 } = await loadChecker();
    assert.equal(breadcrumbName('graphic-design-cost-pretoria-2026'), 'Graphic Design Cost Pretoria 2027');
    const paths = [
      ...pageRoutes(),
      ...mdxSlugs.map((s) => `/creative-industry-blog-pretoria/${s}`),
      '/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa',
    ];
    const bad = paths.flatMap((p) => breadcrumbTrail(p).filter((c) => YEAR_2026.test(c.name)).map((c) => `${p}: "${c.name}"`));
    assert.deepEqual(bad, [], bad.join('\n'));
    assert.ok(paths.some((p) => /-2026$/.test(p)), 'the check should cover at least one -2026 slug');
  });

  test('guide titles, SEO titles and descriptions say 2027 (front matter dates are honest data)', async () => {
    const { YEAR_2026 } = await loadChecker();
    const bad: string[] = [];
    for (const slug of mdxSlugs) {
      const { data } = matter(read(`src/content/blog/${slug}.mdx`));
      for (const key of ['title', 'seoTitle', 'excerpt', 'description', 'metaDescription']) {
        const value = data[key];
        if (typeof value === 'string' && YEAR_2026.test(value)) bad.push(`${slug}: ${key} says 2026: "${value}"`);
      }
    }
    assert.deepEqual(bad, [], bad.join('\n'));
  });

  test('every layout and page metadata (title, description, social cards) is free of 2026', async () => {
    const { YEAR_2026 } = await loadChecker();
    const files: string[] = [];
    const visit = (dir: string, base: string) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (e.isDirectory()) {
          if (e.name.startsWith('[') || e.name.startsWith('(') || e.name.startsWith('_')) continue;
          if (['api', 'portal', 'studio', 'q', 'i', 'fonts'].includes(e.name) && base === '') continue;
          visit(path.join(dir, e.name), `${base}/${e.name}`);
        } else if ((e.name === 'layout.tsx' || e.name === 'page.tsx') && !(base === '' && e.name === 'layout.tsx')) {
          files.push(`src/app${base}/${e.name}`);
        }
      }
    };
    visit(path.join(ROOT, 'src/app'), '');
    const strings = (value: unknown, out: string[] = []): string[] => {
      if (typeof value === 'string') out.push(value);
      else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
      else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out));
      return out;
    };
    let withMetadata = 0;
    const bad: string[] = [];
    for (const file of files) {
      const mod = await import(pathToFileURL(path.join(ROOT, file)).href);
      if (!mod.metadata) continue;
      withMetadata += 1;
      for (const s of strings(mod.metadata)) if (YEAR_2026.test(s)) bad.push(`${file}: "${s.slice(0, 90)}"`);
    }
    assert.ok(withMetadata > 50, `only ${withMetadata} metadata exports found`);
    assert.deepEqual(bad, [], bad.join('\n'));
  });
});

// ── 3. markup that must not exist ────────────────────────────────────────────

describe('structured data the source may not contain', () => {
  const code = (file: string) => copyOf(file);

  test('no Review, AggregateRating or rating field anywhere in the pages (rule 6)', () => {
    const pattern = /aggregateRating|AggregateRating|reviewRating|ratingValue|bestRating|worstRating|reviewCount|reviewBody|['"]@type['"]\s*:\s*['"](?:Review|Rating)['"]/;
    const bad = FILES.filter((f) => /\.tsx?$/.test(f) && pattern.test(code(f)));
    assert.deepEqual(bad, [], `Review markup for the studio's own reviews is not allowed: ${bad.join(', ')}`);
  });

  test('only src/data/business.ts defines a LocalBusiness node; every page points at its @id', () => {
    const pattern = /['"](?:LocalBusiness|ProfessionalService)['"]/;
    const bad = FILES.filter((f) => /\.tsx?$/.test(f) && f !== 'src/data/business.ts' && pattern.test(code(f)));
    assert.deepEqual(bad, [], `Do not declare a second business node. Use { '@id': \`\${BUSINESS.url}/#business\` }: ${bad.join(', ')}`);
    assert.match(code('src/data/business.ts'), /'@type': 'LocalBusiness'/);
    assert.match(code('src/data/business.ts'), /'@id': `\$\{BUSINESS\.url\}\/#business`/);
  });

  test('the shared FAQ and card components keep their text in the first render (rule 10)', () => {
    for (const file of [
      'src/components/FAQ/FAQAccordion.tsx',
      'src/components/FaqSection.tsx',
      'src/components/RelatedServices.tsx',
      'src/components/PackageCard.tsx',
    ]) {
      const src = code(file);
      assert.ok(!/initial=\{\{/.test(src), `${file} starts text from an animated initial state`);
      assert.ok(!/\bmax-h-0\b|\bopacity-0\b/.test(src), `${file} hides text with max-h-0 or opacity-0`);
    }
  });
});

// ── 4. the facts ─────────────────────────────────────────────────────────────

describe('the studio facts (rules 4 and 8)', () => {
  test('founded 2013, one studio at the Bancor Avenue address, hours as published', () => {
    assert.equal(BUSINESS.foundedYear, 2013);
    assert.equal(LOCAL_BUSINESS.foundingDate, '2013');
    assert.match(FULL_ADDRESS, /194 Bancor Ave/);
    assert.match(FULL_ADDRESS, /Waterkloof Glen/);
    assert.equal(OPENING_HOURS_TEXT, 'Mon–Fri 08:00–17:00, Sat 08:00–15:00');
    assert.ok(!/Sun/.test(OPENING_HOURS_TEXT), 'Sunday is closed');
  });

  test('the business node serves the Pretoria metro and South Africa (remote) and nothing else', () => {
    const names = LOCAL_BUSINESS.areaServed.map((a) => a.name).sort();
    assert.deepEqual(names, ['Centurion', 'Pretoria', 'Pretoria East', 'South Africa']);
  });

  test('no copy calls 2016 the year the studio was founded or established; 2013 is the only founded year', () => {
    const founded = /\b(?:founded|established|started|opened|since)\s+(?:in\s+)?2016\b|\b2016\b[^.\n]{0,25}\b(?:founded|established)\b/i;
    const bad = FILES.filter((f) => !f.startsWith('docs/') && founded.test(copyOf(f)));
    assert.deepEqual(bad, [], bad.join(', '));
  });

  test('the careers page lists no role and stays out of search results (D9)', async () => {
    const mod = await import(pathToFileURL(path.join(ROOT, 'src/app/join-our-team-pretoria/page.tsx')).href);
    assert.equal(mod.metadata.robots.index, false, 'the careers page must be noindex');
    const src = copyOf('src/app/join-our-team-pretoria/page.tsx');
    assert.ok(!/positions\s*=|Competitive Benefits|health benefits|performance incentives|3D Artist|Animator/i.test(src), 'no invented roles or benefits');
  });

  test('every phone number in the pages is the studio number from business.ts (NAP, A7 3.11)', () => {
    // SA numbers in the shapes the site uses: +27 62 369 3769, 062 369 3769, 27623693769.
    const phone = /(?<!\d)(?:\+?27[ -]?\(?0?\)?[ -]?\d{2}[ -]?\d{3}[ -]?\d{4}|0\d{2}[ -]?\d{3}[ -]?\d{4}|27\d{9})(?!\d)/g;
    const digits = (s: string) => s.replace(/\D/g, '');
    const studio = new Set([digits(BUSINESS.phoneDisplay), digits(BUSINESS.phoneE164), BUSINESS.whatsappNumber, `0${digits(BUSINESS.phoneE164).slice(2)}`]);
    const placeholder = /^(?:0{9,11}|27000000000|0820000000)$/; // the form fields' example text
    const bad: string[] = [];
    let seen = 0;
    for (const file of FILES.filter((f) => !f.startsWith('docs/'))) {
      for (const m of copyOf(file).matchAll(phone)) {
        seen += 1;
        const d = digits(m[0]);
        if (!studio.has(d) && !placeholder.test(d)) bad.push(`${file}: ${m[0]}`);
      }
    }
    assert.ok(seen >= 5, `the number pattern found only ${seen} phone numbers, so it is not reading the site`);
    assert.deepEqual(bad, [], `A phone number that is not the studio's (use BUSINESS.phoneDisplay): ${bad.join(', ')}`);
  });

  test('the old addresses are gone from the pages (210 Albertus St, La Montagne, Chambord)', () => {
    const bad = FILES.filter((f) => !f.startsWith('docs/') && /Albertus|La Montagne|Chambord/i.test(copyOf(f)));
    assert.deepEqual(bad, [], bad.join(', '));
  });
});

// ── 4b. the guides follow the article template (hard rule 9) ─────────────────

describe('guides follow docs/ARTICLE-TEMPLATE.md (hard rule 9)', () => {
  // Every guide has the FAQ and the question headings. The 27 older guides that lacked them were rewritten in
  // Release 3 (W15, W16, W28), so there is no exception list. These are the rule-9 floor; articles.test.ts audits
  // each guide in detail (front matter, the FAQ contract, links, length, wording) and tests its own checks on fixtures.
  // Slugs that already end in a year. Their URLs stay for good. No new slug may carry a year.
  const YEAR_SLUGS = [
    'graphic-design-cost-pretoria-2026',
    'how-much-does-a-logo-cost-south-africa-2026',
    'website-design-cost-pretoria-2026',
  ];

  const guide = (slug: string) => matter(read(`src/content/blog/${slug}.mdx`));

  /** What the template asks for: an FAQ of 3 to 5 questions, and 3 question headings outside it. */
  function gaps(slug: string): string[] {
    const body = guide(slug).content.trim();
    const out: string[] = [];
    let outside = body;
    const faq = /^##\s+Frequently asked questions\s*$/im.exec(body);
    if (!faq) out.push('no "## Frequently asked questions" section');
    else {
      const rest = body.slice(faq.index + faq[0].length);
      const next = rest.search(/^##\s/m);
      const section = next === -1 ? rest : rest.slice(0, next);
      const questions = [...section.matchAll(/^###\s+(.+)$/gm)];
      if (questions.length < 3 || questions.length > 5) out.push(`the FAQ has ${questions.length} questions (3 to 5)`);
      const bare = section.split(/^###\s+.+$/m).slice(1).filter((a) => a.trim().length === 0).length;
      if (bare > 0) out.push(`${bare} FAQ question(s) have no answer`);
      outside = body.slice(0, faq.index) + (next === -1 ? '' : rest.slice(next));
    }
    const questionHeadings = [...outside.matchAll(/^#{2,3}\s+(.+\?)\s*$/gm)].length;
    if (questionHeadings < 3) out.push(`${questionHeadings} question headings outside the FAQ (at least 3)`);
    return out;
  }

  test('every guide has complete front matter and a real date', () => {
    const bad: string[] = [];
    for (const slug of mdxSlugs) {
      const { data } = guide(slug);
      for (const key of ['title', 'seoTitle', 'excerpt', 'date', 'author', 'coverImage', 'category']) {
        if (typeof data[key] !== 'string' || !data[key].trim()) bad.push(`${slug}: ${key} is missing`);
      }
      if (!Array.isArray(data.tags) || data.tags.length === 0) bad.push(`${slug}: tags are missing`);
      const date = String(data.date);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) bad.push(`${slug}: date "${date}" is not a real YYYY-MM-DD date`);
      // two days of slack for the time zone between this machine and the date the author typed
      else if (Date.parse(date) > Date.now() + 2 * 86_400_000) bad.push(`${slug}: date ${date} is in the future`);
    }
    assert.deepEqual(bad, [], bad.join('\n'));
  });

  test('every guide opens with a bold direct answer', () => {
    const bad = mdxSlugs.filter((slug) => !(guide(slug).content.trim().split('\n').find((l) => l.trim()) ?? '').trim().startsWith('**'));
    assert.deepEqual(bad, [], `Open with the answer in bold (2 to 4 sentences): ${bad.join(', ')}`);
  });

  test('every guide has an FAQ of 3 to 5 questions and three question headings outside it', () => {
    const bad = mdxSlugs.flatMap((s) => gaps(s).map((g) => `${s}: ${g}`));
    assert.deepEqual(bad, [], 'docs/ARTICLE-TEMPLATE.md asks for these, and no guide is exempt.\n' + bad.join('\n'));
  });

  test('no new slug carries a year; the three that do keep their URLs', () => {
    const withYear = mdxSlugs.filter((s) => /(?:^|-)(?:19|20)\d{2}(?:-|$)/.test(s));
    assert.deepEqual(withYear.sort(), [...YEAR_SLUGS].sort(), 'Do not put the year in a new slug. Titles say 2027.');
  });

  test('no guide carries the catalogue ownership sentence: D2 keeps it to price and service pages', async () => {
    const sentence = (await loadChecker()).ownershipSentence();
    assert.ok(sentence);
    const bad = mdxSlugs.filter((s) => read(`src/content/blog/${s}.mdx`).includes(sentence as string));
    assert.deepEqual(bad, [], bad.join(', '));
  });
});

// ── 5. hard rule 1: the area-page freeze ─────────────────────────────────────

describe('no new area, city or suburb page (hard rule 1, the A28 freeze)', () => {
  // The domain had a manual action for thin templated city pages. Until the 8-week review the
  // number of area pages can go down, never up, and no route outside the registry may be named
  // after a place. Raising this number needs the owner's written yes, in the same commit.
  const FROZEN_AT = 55;
  const SUBURBS = ['menlyn', 'hatfield', 'brooklyn', 'waterkloof', 'lynnwood', 'faerie-glen', 'irene', 'garsfontein', 'montana', 'arcadia', 'sunnyside', 'silverton', 'mamelodi', 'moreleta-park', 'bryanston', 'bedfordview'];

  test(`the registry holds at most ${FROZEN_AT} area pages`, () => {
    assert.ok(AREA_PAGES.length <= FROZEN_AT, `${AREA_PAGES.length} area pages: the freeze allows ${FROZEN_AT}. Do not add an area page.`);
    assert.equal(new Set(AREA_PAGES.map((a) => a.slug)).size, AREA_PAGES.length, 'duplicate area slugs');
  });

  test('no route outside the registry is named after a city or suburb', async () => {
    const { OUTSIDE_METRO_PLACES } = await loadChecker();
    const places = [...OUTSIDE_METRO_PLACES.map((p) => p.toLowerCase().replace(/\s+/g, '-')), ...SUBURBS];
    const slugs = new Set(AREA_PAGES.map((a) => a.slug));
    const bad = pageRoutes()
      .filter((r) => r.split('/').length === 2 && !slugs.has(r.slice(1)))
      .filter((r) => places.some((p) => new RegExp(`(^|[/-])${p}($|-)`).test(r)));
    assert.deepEqual(bad, [], `These look like new area pages. The freeze stands: ${bad.join(', ')}`);
  });

  test('the templated city and service routes stay deleted', () => {
    for (const dir of ['src/app/[city]', 'src/app/service-areas-pretoria/[locationId]', 'src/app/digital-marketing-services-pretoria/[serviceId]']) {
      assert.ok(!fs.existsSync(path.join(ROOT, dir)), `${dir} is back. Templated city pages caused the manual action.`);
    }
  });
});

// ── 6. every static page, rendered ───────────────────────────────────────────

/**
 * Render a page component to HTML, inside the audio provider the root layout supplies. A redirect-only
 * page throws NEXT_REDIRECT and returns null.
 */
async function renderUncached(route: string): Promise<string | null> {
  const mod = await import(pathToFileURL(path.join(ROOT, 'src/app', route, 'page.tsx')).href);
  const { AudioPlaybackProvider } = await import('@/components/AudioContext');
  const Page = mod.default as (props: object) => unknown;
  try {
    const element = Page.constructor.name === 'AsyncFunction' ? await Page({}) : React.createElement(Page as React.ComponentType, {});
    return renderToString(React.createElement(AudioPlaybackProvider, null, element as React.ReactElement));
  } catch (err) {
    const e = err as { message?: string; digest?: string };
    if (String(e.message).includes('NEXT_REDIRECT') || String(e.digest).startsWith('NEXT_REDIRECT')) return null;
    throw new Error(`${route} did not render: ${e.message}`);
  }
}

/** Each route is rendered once for the whole file: the sweep and the whole-page checks read the same markup. */
const renderedRoutes = new Map<string, Promise<string | null>>();
const renderRoute = (route: string): Promise<string | null> => {
  let html = renderedRoutes.get(route);
  if (!html) {
    html = renderUncached(route);
    renderedRoutes.set(route, html);
  }
  return html;
};

describe('every static page, rendered to HTML', () => {
  // Pages that break a structural rule on the rendered page and are allowed to, for now. Each entry fails the
  // suite when it goes stale, so it only shrinks. Empty after Release 2: the price pages that started at
  // opacity:0 or kept a hand-typed FAQPage were rebuilt.
  const SWEEP_LEGACY: Array<{ route: string; code: string; item: string }> = [];

  // Claims and hype are checked per file above; the sweep is for what only the rendered page shows.
  const SKIP_IN_SWEEP = ['claim', 'hype'];

  type Swept = Array<{ route: string; html: string | null; violations: Violation[] }>;
  let sweptOnce: Promise<Swept> | undefined;
  const sweep = () =>
    (sweptOnce ??= (async () => {
      const checker = await loadChecker();
      const results: Swept = [];
      for (const route of ['/', ...pageRoutes()]) {
        const html = await renderRoute(route);
        results.push({ route, html, violations: html === null ? [] : checker.checkPage(html, route, { mode: 'fragment', skip: SKIP_IN_SWEEP }) });
      }
      return results;
    })());

  test('every route renders, or is a redirect-only page', async () => {
    const results = await sweep();
    const notRendered = results.filter((r) => r.html === null).map((r) => r.route);
    const redirectOnly = pageRoutes().filter((r) => /redirect\(|permanentRedirect\(/.test(read(`src/app${r}/page.tsx`)));
    assert.deepEqual(notRendered.sort(), redirectOnly.sort(), 'a page that is not a redirect failed to render');
    assert.ok(results.length - notRendered.length > 90, 'fewer pages rendered than expected');
    assert.ok(results.filter((r) => r.html && /FAQPage/.test(r.html)).length > 15, 'the sweep should reach the FAQ pages');
  });

  test('no rendered page breaks a structural rule unless it is on the allowlist', async () => {
    const results = await sweep();
    const unexpected: string[] = [];
    for (const { route, violations } of results) {
      for (const v of violations) {
        if (!SWEEP_LEGACY.some((e) => e.route === route && e.code === v.code)) unexpected.push(`${route}  [${v.code}]  ${v.message}`);
      }
    }
    assert.deepEqual(unexpected, [], unexpected.join('\n'));
  });

  test('the sweep allowlist is not stale', async () => {
    const results = await sweep();
    const stale = SWEEP_LEGACY.filter((e) => !results.find((r) => r.route === e.route)?.violations.some((v) => v.code === e.code));
    assert.deepEqual(
      stale.map((e) => `${e.route} no longer fails [${e.code}]. Remove it from SWEEP_LEGACY.`),
      [],
    );
  });

  test('no page other than About prints 2016, the registration year (rule 8)', async () => {
    const results = await sweep();
    const bad = results
      .filter((r) => r.html !== null && r.route !== '/about-graphic-design-company-pretoria' && /(^|[^\d])2016([^\d]|$)/.test(r.html.replace(/<script[\s\S]*?<\/script>/g, '')))
      .map((r) => r.route);
    assert.deepEqual(bad, [], `2016 is for the About page only: ${bad.join(', ')}`);
  });
});

// ── 6b. the rebuilt pages, in the shape the built site gives them ────────────

/** The title and description Next would put in the head: the page's metadata, else its layout's. */
async function headFor(route: string): Promise<{ title: string; description: string }> {
  const dir = path.join(ROOT, 'src/app', route === '/' ? '' : route);
  for (const file of ['page.tsx', 'layout.tsx']) {
    const full = path.join(dir, file);
    if (!fs.existsSync(full)) continue;
    const meta = (await import(pathToFileURL(full).href)).metadata as
      | { title?: string | { absolute?: string; default?: string }; description?: string }
      | undefined;
    if (!meta?.title) continue;
    const t = meta.title;
    // The root layout's template is "%s | WL CreationX"; `absolute` skips it.
    const title = typeof t === 'string' ? `${t} | WL CreationX` : (t.absolute ?? t.default ?? 'WL CreationX');
    return { title, description: meta.description ?? '' };
  }
  return { title: 'WL CreationX | Graphic Design Company Pretoria', description: '' };
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** The JSON-LD types that describe the page itself. A URL gets one: its own node, or the registry's, never both. */
const PAGE_LEVEL_TYPES = ['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'ProfilePage', 'ItemPage', 'QAPage'];

/** The page-level nodes in the HTML: a script holds one node, a list of them, or an @graph. */
function pageLevelNodes(html: string): string[] {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((m) => {
      const parsed = JSON.parse(m[1]) as unknown;
      const list = (Array.isArray(parsed) ? parsed : [parsed]) as Array<Record<string, unknown>>;
      return list.flatMap((node) => (Array.isArray(node['@graph']) ? (node['@graph'] as Array<Record<string, unknown>>) : [node]));
    })
    .map((node) => String(node['@type']))
    .filter((type) => PAGE_LEVEL_TYPES.includes(type));
}

/**
 * One page the way the built site serves it: the root layout's LocalBusiness and WebSite nodes, the
 * breadcrumb trail and its BreadcrumbList (which the layout builds from the URL), the WebPage node
 * PageMetaJsonLd adds for a page that writes none of its own, the page inside <main>, and the real
 * footer after it. The head comes from the page's own metadata.
 */
async function composeBuilt(route: string, pageHtml: string): Promise<string> {
  const { default: Footer } = await import('@/components/Footer');
  const { title, description } = await headFor(route);
  const ld = (node: unknown) => `<script type="application/ld+json">${JSON.stringify(node)}</script>`;
  const trail = breadcrumbTrail(route === '/' ? '' : route);
  const list = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUSINESS.url}/` },
      ...trail.map((c, i) => ({ '@type': 'ListItem', position: i + 2, name: c.name, item: `${BUSINESS.url}${c.path}` })),
    ],
  };
  const nav = `<nav aria-label="Breadcrumb"><a href="/">Home</a>${trail.map((c) => `<span>${escapeHtml(c.name)}</span>`).join('')}</nav>`;
  const footer = renderToString(React.createElement(Footer as React.ComponentType<{ areaLinks: unknown[] }>, { areaLinks: [] }));
  return (
    `<!DOCTYPE html><html lang="en"><head><title>${escapeHtml(title)}</title>` +
    `<meta name="description" content="${escapeHtml(description)}"/></head><body>` +
    ld({ '@context': 'https://schema.org', ...LOCAL_BUSINESS, description: 'The studio.' }) +
    ld({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${BUSINESS.url}/#website`, url: BUSINESS.url, name: BUSINESS.name, publisher: { '@id': `${BUSINESS.url}/#business` } }) +
    (trail.length > 0 ? ld(list) : '') +
    (webPageNode(route) ? ld(webPageNode(route)) : '') +
    `<main>${pageHtml}</main>${trail.length > 0 ? nav : ''}${footer}</body></html>`
  );
}

describe('every static page, checked whole (layout nodes, head, footer and all)', () => {
  // Whole means: exactly one LocalBusiness and one WebSite node, one BreadcrumbList, the title and description,
  // every banned claim and hype word in the page and the footer, and the guide-page checks on the History article.
  // Release 3 emptied the allowlists, so no page is left out: the price pages, the area pages and the contact page
  // are in. A page that only redirects renders nothing, so it is the one kind that is skipped.
  const redirectOnly = (route: string) => /redirect\(|permanentRedirect\(/.test(read(`src/app${route === '/' ? '' : route}/page.tsx`));
  const ROUTES = ['/', ...pageRoutes()].filter((route) => !redirectOnly(route));

  test('the list covers the money pages, the area pages, the guides hub and the History article', () => {
    assert.ok(ROUTES.length > 90, `only ${ROUTES.length} routes`);
    for (const route of [
      '/',
      '/web-design-pretoria',
      '/get-in-touch-pretoria',
      '/pricing/website-design-pretoria',
      '/pricing/print-design-pretoria',
      '/graphic-design-centurion',
      '/creative-industry-blog-pretoria',
      '/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa',
      '/legal-terms-pretoria',
    ]) {
      assert.ok(ROUTES.includes(route), `${route} is not checked whole`);
    }
  });

  for (const route of ROUTES) {
    test(`${route} passes every check`, async () => {
      const { checkPage } = await loadChecker();
      const html = await renderRoute(route);
      assert.ok(html, `${route} did not render`);
      const built = await composeBuilt(route, html);
      const found = checkPage(built, route, { mode: 'built' });
      assert.deepEqual(found, [], found.map((v) => `[${v.code}] ${v.message}`).join('\n'));
      // The layout mounts PageMetaJsonLd for every page. A page that writes its own WebPage-family node must be
      // marked `own` in src/data/page-meta.ts, or the URL carries two page nodes.
      const nodes = pageLevelNodes(built);
      assert.ok(nodes.length <= 1, `${route} carries ${nodes.length} page-level nodes (${nodes.join(', ')}): mark it own in src/data/page-meta.ts, or remove the node the page writes`);
    });
  }

  test('the check for a second page node sees one: the registry node and a node the page writes itself', () => {
    const own = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': 'x#webpage' };
    const script = (node: unknown) => `<script type="application/ld+json">${JSON.stringify(node)}</script>`;
    assert.deepEqual(pageLevelNodes(script(own) + script(own)), ['WebPage', 'WebPage']);
    assert.deepEqual(pageLevelNodes(script([own, { '@type': 'Service' }, { '@type': 'FAQPage' }])), ['WebPage']);
    assert.deepEqual(pageLevelNodes(script({ '@graph': [{ '@type': 'AboutPage' }, { '@type': 'Service' }] })), ['AboutPage']);
    assert.deepEqual(pageLevelNodes(script({ '@type': 'Article' })), []);
  });
});

describe('FaqSection puts the same array in the markup and the schema', () => {
  const faqs = [
    { question: "What's in the price?", answer: 'Two rounds of changes, built into the quote. "Final" files & fonts follow at handover.' },
    { question: 'Do you work outside Pretoria?', answer: 'Yes, remotely, by video call and email. On-site work elsewhere is by arrangement <first>.' },
    { question: 'How do I start?', answer: 'Send a short brief.' },
  ];

  for (const variant of ['accordion', 'list'] as const) {
    test(`${variant}: every question and answer in the JSON-LD is in the visible text`, async () => {
      const { checkPage } = await loadChecker();
      const html = renderToString(React.createElement(FaqSection, { heading: 'Questions', faqs, variant }));
      const found = checkPage(html, '/x', { mode: 'fragment', skip: ['h1-count'] });
      assert.deepEqual(found, [], JSON.stringify(found));
      const ld = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)![1]);
      assert.deepEqual(
        ld.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => [q.name, q.acceptedAnswer.text]),
        faqs.map((f) => [f.question, f.answer]),
      );
    });
  }

  test('a question that exists only in the schema is caught', async () => {
    const { checkPage } = await loadChecker();
    const html = renderToString(React.createElement(FaqSection, { heading: 'Questions', faqs: faqs.slice(0, 2), variant: 'list' }));
    const ld = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)![1]);
    ld.mainEntity.push({ '@type': 'Question', name: 'Do you guarantee page one?', acceptedAnswer: { '@type': 'Answer', text: 'Yes.' } });
    const tampered = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
    const found = checkPage(tampered, '/x', { mode: 'fragment', skip: ['h1-count'] });
    assert.deepEqual(found.map((v) => v.code), ['faq-missing']);
  });
});

// ── 7. scripts/check-built-schema.mjs ────────────────────────────────────────

describe('the built-HTML checker (scripts/check-built-schema.mjs)', () => {
  const LB = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://wlcreationx.co.za/#business',
    name: 'WL CreationX',
    address: { '@type': 'PostalAddress', streetAddress: '194 Bancor Ave' },
  };
  const SITE = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': 'https://wlcreationx.co.za/#website', name: 'WL CreationX' };

  const doc = (o: { title?: string; head?: string; body?: string; ld?: unknown[]; main?: boolean } = {}) =>
    '<!DOCTYPE html><html lang="en"><head><meta charSet="utf-8"/>' +
    `<title>${o.title ?? 'Web Design Pretoria 2027 | WL CreationX'}</title>${o.head ?? ''}</head><body>` +
    (o.ld ?? [LB, SITE]).map((j) => `<script type="application/ld+json">${typeof j === 'string' ? j : JSON.stringify(j)}</script>`).join('') +
    (o.main === false ? '' : '<main>') +
    (o.body ?? '<h1>Web design in Pretoria</h1><p>Plain words.</p>') +
    (o.main === false ? '' : '</main>') +
    '</body></html>';

  const codes = async (html: string, url = '/web-design-pretoria', mode: 'built' | 'fragment' = 'built') => {
    const { checkPage } = await loadChecker();
    return checkPage(html, url, { mode }).map((v) => v.code);
  };

  test('a clean page has no violations', async () => {
    assert.deepEqual(await codes(doc()), []);
  });

  test('the script describes every check it can print, and prints every check it describes', () => {
    const src = fs.readFileSync(SCRIPT, 'utf8');
    const from = src.indexOf('What it checks, page by page');
    const to = src.indexOf('Exempt from "year-2026"');
    assert.ok(from > 0 && to > from, 'the header list of checks moved');
    const documented = new Set([...src.slice(from, to).matchAll(/^ \*   ([a-z][a-z0-9-]+) +\S/gm)].map((m) => m[1]));
    const printed = new Set([...src.matchAll(/\badd\('([a-z][a-z0-9-]+)'/g)].map((m) => m[1]));
    assert.ok(documented.size >= 15 && printed.size >= 15, `read ${documented.size} documented and ${printed.size} printed codes`);
    assert.deepEqual([...printed].filter((c) => !documented.has(c)).sort(), [], 'codes the script prints but its header does not describe');
    assert.deepEqual([...documented].filter((c) => !printed.has(c)).sort(), [], 'codes its header describes but the script never prints');
    for (const code of ['blog-article', 'blog-faq', 'blog-date']) assert.ok(documented.has(code), `${code} is not documented`);
  });

  test('localbusiness: exactly one node with the #business id, one WebSite node, no copies', async () => {
    assert.deepEqual(await codes(doc({ ld: [SITE] })), ['localbusiness']);
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, { ...LB, '@id': undefined, name: 'WL CreationX Johannesburg' }] })), ['localbusiness']);
    assert.deepEqual(await codes(doc({ ld: [{ ...LB, '@id': 'https://wlcreationx.co.za/#x' }, SITE] })), ['localbusiness']);
    assert.deepEqual(await codes(doc({ ld: [LB] })), ['localbusiness']);
    const service = { '@type': 'Service', name: 'Web design', provider: { '@id': 'https://wlcreationx.co.za/#business' } };
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, service] })), []);
    const embedded = { '@type': 'Service', name: 'Web design', provider: { '@type': 'LocalBusiness', name: 'WL CreationX', geo: { '@type': 'GeoCoordinates', latitude: -25.78 } } };
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, embedded] })), ['localbusiness']);
    const org = { '@type': 'Organization', name: 'WL CreationX', address: { '@type': 'PostalAddress' }, telephone: '+27 62 369 3769' };
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, org] })), ['business-copy']);
    const publisher = { '@type': 'Article', publisher: { '@type': 'Organization', name: 'WL CreationX' } };
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, publisher] })), []);
  });

  test('localbusiness in a page fragment: the layout supplies it, so the page must not', async () => {
    assert.deepEqual(await codes(doc({ ld: [], main: false }), '/x', 'fragment'), []);
    assert.deepEqual(await codes(doc({ ld: [LB], main: false }), '/x', 'fragment'), ['localbusiness']);
  });

  test('review-markup: no Review, AggregateRating or rating field', async () => {
    const rated = { '@type': 'Service', name: 'x', aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '40' } };
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, rated] })), ['review-markup']);
    const review = { '@type': 'Service', name: 'x', review: [{ '@type': 'Review', reviewBody: 'Great' }] };
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, review] })), ['review-markup']);
    const nested = { '@type': 'WebPage', mainEntity: { '@type': 'Thing', reviewRating: { '@type': 'Rating', ratingValue: 5 } } };
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, nested] })), ['review-markup']);
  });

  const faqNode = (items: Array<[string, string]>) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  });

  test('faq-missing: every FAQPage question and answer must be in the visible text', async () => {
    const body = '<h1>x</h1><h3>What is included?</h3><p>Two rounds of changes.</p>';
    assert.deepEqual(await codes(doc({ body, ld: [LB, SITE, faqNode([['What is included?', 'Two rounds of changes.']])] })), []);
    assert.deepEqual(
      await codes(doc({ body, ld: [LB, SITE, faqNode([['What is included?', 'Two rounds of changes.'], ['Is it free?', 'Yes.']])] })),
      ['faq-missing'],
    );
    assert.deepEqual(
      await codes(doc({ body, ld: [LB, SITE, faqNode([['What is included?', 'Unlimited rounds of changes.']])] })),
      ['faq-missing'],
    );
  });

  test('faq-missing: entities, inline tags and no-break spaces do not matter, a hidden answer does', async () => {
    const q = "What's the price?";
    const a = 'From R8,980 for three pages & one design.';
    const shown = '<h1>x</h1><h3>What&#x27;s the price?</h3><p>From R8,980 for <strong>three</strong> pages &amp; one design.</p>';
    assert.deepEqual(await codes(doc({ body: shown, ld: [LB, SITE, faqNode([[q, a]])] })), []);
    const nbsp = '<h1>x</h1><h3>What&#x27;s the price?</h3><p>From R8,980&nbsp;for three pages &amp; one design.</p>';
    assert.deepEqual(await codes(doc({ body: nbsp, ld: [LB, SITE, faqNode([[q, a]])] })), []);
    const hidden = '<h1>x</h1><h3>What&#x27;s the price?</h3><div style="opacity:0;transform:translateY(20px)"><p>From R8,980 for three pages &amp; one design.</p></div>';
    // opacity:0 is reported once, as hidden-text; the answer is in the markup, so it is not "missing"
    assert.deepEqual(await codes(doc({ body: hidden, ld: [LB, SITE, faqNode([[q, a]])] })), ['hidden-text']);
    const clipped = '<h1>x</h1><h3>What&#x27;s the price?</h3><div class="grid grid-rows-[0fr]" inert=""><div><p>From R8,980 for three pages &amp; one design.</p></div></div>';
    assert.deepEqual(await codes(doc({ body: clipped, ld: [LB, SITE, faqNode([[q, a]])] })), [], 'a closed accordion answer is clipped, not hidden');
    const display = '<h1>x</h1><h3>What&#x27;s the price?</h3><p style="display:none">From R8,980 for three pages &amp; one design.</p>';
    assert.deepEqual(await codes(doc({ body: display, ld: [LB, SITE, faqNode([[q, a]])] })), ['faq-missing']);
    // React streams a finished Suspense boundary as <div hidden id="S:0"> and moves it into place: that is content
    const streamed = '<h1>x</h1><h3>What&#x27;s the price?</h3><div hidden="" id="S:0"><p>From R8,980 for three pages &amp; one design.</p></div>';
    assert.deepEqual(await codes(doc({ body: streamed, ld: [LB, SITE, faqNode([[q, a]])] })), []);
    const attr = '<h1>x</h1><h3>What&#x27;s the price?</h3><div hidden=""><p>From R8,980 for three pages &amp; one design.</p></div>';
    assert.deepEqual(await codes(doc({ body: attr, ld: [LB, SITE, faqNode([[q, a]])] })), ['faq-missing']);
  });

  test('faq-count: one FAQPage node per page', async () => {
    const body = '<h1>x</h1><p>A?</p><p>B.</p>';
    assert.deepEqual(await codes(doc({ body, ld: [LB, SITE, faqNode([['A?', 'B.']]), faqNode([['A?', 'B.']])] })), ['faq-count']);
  });

  test('date-order: dateModified is not before datePublished and both are real dates', async () => {
    const page = (published: string, modified: string) => ({ '@type': 'WebPage', datePublished: published, dateModified: modified });
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, page('2026-11-27', '2026-12-01')] })), []);
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, page('2026-12-01', '2026-11-27')] })), ['date-order']);
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, page('2026-13-45', '2026-12-01')] })), ['date-order']);
  });

  test('breadcrumb-duplicate: one BreadcrumbList and one visible trail, supplied by the layout', async () => {
    const list = { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home' }] };
    const nav = '<nav aria-label="Breadcrumb"><a href="/">Home</a> Pricing</nav>';
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, list], body: `<h1>x</h1>${nav}` })), []);
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, list, list] })), ['breadcrumb-duplicate']);
    assert.deepEqual(await codes(doc({ body: `<h1>x</h1>${nav}${nav}` })), ['breadcrumb-duplicate']);
    assert.deepEqual(await codes(doc({ ld: [list], body: `<h1>x</h1>${nav}`, main: false }), '/x', 'fragment'), ['breadcrumb-duplicate', 'breadcrumb-duplicate']);
  });

  test('breadcrumb-on-404: the 404 page has no BreadcrumbList and no visible trail', async () => {
    const list = { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home' }] };
    const nav = '<nav aria-label="Breadcrumb"><a href="/">Home</a> Not found</nav>';
    const on404 = (o: Parameters<typeof doc>[0]) => codes(doc(o), '/_not-found');
    assert.deepEqual(await on404({ body: '<h1>This page could not be found</h1>' }), []);
    assert.deepEqual(await on404({ ld: [LB, SITE, list], body: '<h1>x</h1>' }), ['breadcrumb-on-404']);
    assert.deepEqual(await on404({ body: `<h1>x</h1>${nav}` }), ['breadcrumb-on-404']);
    assert.deepEqual(await on404({ ld: [LB, SITE, list], body: `<h1>x</h1>${nav}` }), ['breadcrumb-on-404', 'breadcrumb-on-404']);
    // A real page keeps its one list and its one trail.
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, list], body: `<h1>x</h1>${nav}` }), '/pricing/seo-pretoria'), []);
    // The same check, read from a built file the way `npm run check:built` reads it.
    const { checkBuild } = await loadChecker();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wl-404-'));
    try {
      fs.writeFileSync(path.join(dir, '_not-found.html'), doc({ ld: [LB, SITE, list], body: `<h1>x</h1>${nav}` }));
      fs.writeFileSync(path.join(dir, 'index.html'), doc({ ld: [LB, SITE, list], body: `<h1>x</h1>${nav}` }));
      const { pages, results } = checkBuild(dir);
      assert.equal(pages, 2);
      assert.deepEqual(
        results.map((r) => [r.url, r.code]),
        [['/_not-found', 'breadcrumb-on-404'], ['/_not-found', 'breadcrumb-on-404']],
      );
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  test('hidden-text: nothing in <main> sits inside opacity:0 or max-height:0 (rule 10)', async () => {
    assert.deepEqual(await codes(doc({ body: '<h1>x</h1><div style="opacity:0;transform:none"><p>Package prices</p></div>' })), ['hidden-text']);
    assert.deepEqual(await codes(doc({ body: '<h1>x</h1><div style="max-height: 0px"><p>Answer text</p></div>' })), ['hidden-text']);
    assert.deepEqual(await codes(doc({ body: '<h1>x</h1><div class="overflow-hidden max-h-0"><p>Answer text</p></div>' })), ['hidden-text']);
    assert.deepEqual(await codes(doc({ body: '<h1>x</h1><div style="opacity:1"><p>Visible</p></div><div aria-hidden="true" style="opacity:0">decorative</div>' })), []);
    // The navigation sits outside <main>: its animation states are not page copy.
    const html = doc({ body: '<h1>x</h1>' }).replace('<main>', '<div style="opacity:0"><a>Pricing</a></div><main>');
    assert.deepEqual(await codes(html), []);
  });

  test('h1-count: exactly one <h1>', async () => {
    assert.deepEqual(await codes(doc({ body: '<p>No heading</p>' })), ['h1-count']);
    assert.deepEqual(await codes(doc({ body: '<h1>One</h1><h1>Two</h1>' })), ['h1-count']);
  });

  test('year-2026: title, description, H1, breadcrumb and visible text; slugs, dates and the footer year are exempt', async () => {
    assert.deepEqual(await codes(doc({ title: 'Graphic Design Cost 2026 | WL CreationX' })), ['year-2026']);
    assert.deepEqual(await codes(doc({ head: '<meta name="description" content="Prices for 2026."/>' })), ['year-2026']);
    assert.deepEqual(await codes(doc({ head: '<meta property="og:title" content="Prices 2026"/>' })), ['year-2026']);
    assert.deepEqual(await codes(doc({ body: '<h1>Website prices 2026</h1>' })), ['year-2026']);
    assert.deepEqual(await codes(doc({ body: '<h1>x</h1><nav aria-label="Breadcrumb"><a>Home</a> Graphic Design Cost Pretoria 2026</nav>' })), ['year-2026']);
    const list = { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Cost 2026' }] };
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, list] })), ['year-2026']);
    assert.deepEqual(await codes(doc({ body: '<h1>x</h1><p>Our 2026 price list.</p>' })), ['year-2026']);
    // exempt: a slug in a link, an honest date field, the footer year, and a date a blog page shows
    const page = { '@type': 'WebPage', datePublished: '2026-11-27', dateModified: '2026-12-01' };
    assert.deepEqual(
      await codes(doc({ ld: [LB, SITE, page], body: '<h1>x</h1><a href="/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026">Cost guide</a><footer>&copy; <!-- -->2026<!-- --> WL CreationX. All rights reserved.</footer>' })),
      [],
    );
    // The guides hub lists older guides with the dates they have always shown (D3). It is a blog page and not a guide.
    const hub = '/creative-industry-blog-pretoria';
    const post = '<h1>x</h1><span>25 August 2026</span><p>Body.</p>';
    assert.deepEqual(await codes(doc({ body: post }), hub), []);
    assert.deepEqual(await codes(doc({ body: post }), '/pricing/some-page'), ['year-2026']);
    assert.deepEqual(await codes(doc({ body: '<h1>x</h1><span>25 August 2026</span><p>Prices for 2026.</p>' }), hub), ['year-2026']);
  });

  describe('guide pages: blog-article, blog-faq and blog-date (docs/ARTICLE-TEMPLATE.md, rule 9, D3)', () => {
    const GUIDE = '/creative-industry-blog-pretoria/some-guide';
    const article = (extra: Record<string, unknown> = {}) => ({
      '@type': 'Article',
      headline: 'A guide',
      author: { '@type': 'Organization', name: 'WL CreationX Team' },
      datePublished: '2026-11-30T00:00:00.000Z',
      dateModified: '2026-12-01T00:00:00.000Z',
      ...extra,
    });
    const questions = (n: number): Array<[string, string]> => Array.from({ length: n }, (_, i) => [`Question ${i + 1}?`, `Answer ${i + 1}.`]);
    /** A guide page as the build writes it: layout nodes, an Article, an FAQPage of `n` questions and their text. */
    const guidePage = (o: { nodes?: unknown[]; n?: number; extra?: string } = {}) => {
      const n = o.n ?? 3;
      const body = '<h1>A guide</h1>' + questions(n).map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('') + (o.extra ?? '');
      return doc({ body, ld: [LB, SITE, ...(o.nodes ?? [article()]), ...(n > 0 ? [faqNode(questions(n))] : [])] });
    };

    test('a guide with one Article (author and both dates) and an FAQPage of 3 to 5 questions is clean', async () => {
      for (const n of [3, 4, 5]) assert.deepEqual(await codes(guidePage({ n }), GUIDE), [], `${n} questions`);
      // The History article names the studio by @id instead of by name: that is an author too.
      const history = article({ author: { '@id': 'https://wlcreationx.co.za/#business' } });
      assert.deepEqual(await codes(guidePage({ nodes: [history] }), '/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa'), []);
    });

    test('blog-faq: no FAQPage, or one with fewer than 3 or more than 5 questions', async () => {
      assert.deepEqual(await codes(guidePage({ n: 0 }), GUIDE), ['blog-faq']);
      assert.deepEqual(await codes(guidePage({ n: 2 }), GUIDE), ['blog-faq']);
      assert.deepEqual(await codes(guidePage({ n: 6 }), GUIDE), ['blog-faq']);
    });

    test('blog-article: exactly one Article, and it needs an author, a datePublished and a dateModified', async () => {
      assert.deepEqual(await codes(guidePage({ nodes: [] }), GUIDE), ['blog-article']);
      assert.deepEqual(await codes(guidePage({ nodes: [article(), article()] }), GUIDE), ['blog-article']);
      assert.deepEqual(await codes(guidePage({ nodes: [article({ author: undefined })] }), GUIDE), ['blog-article']);
      assert.deepEqual(await codes(guidePage({ nodes: [article({ datePublished: undefined })] }), GUIDE), ['blog-article']);
      assert.deepEqual(await codes(guidePage({ nodes: [article({ dateModified: undefined })] }), GUIDE), ['blog-article']);
      // A page that is only a WebPage with dates is not an article, and a BlogPosting is one.
      assert.deepEqual(await codes(guidePage({ nodes: [{ '@type': 'WebPage', datePublished: '2026-11-30', dateModified: '2026-12-01' }] }), GUIDE), ['blog-article']);
      assert.deepEqual(await codes(guidePage({ nodes: [article({ '@type': 'BlogPosting' })] }), GUIDE), []);
    });

    test('the guides hub is a blog page and not a guide: no Article and no FAQ is required of it', async () => {
      assert.deepEqual(await codes(doc({ body: '<h1>Design, Branding and Web Guides</h1>' }), '/creative-industry-blog-pretoria'), []);
      assert.deepEqual(await codes(doc({ body: '<h1>Design, Branding and Web Guides</h1>' }), '/creative-industry-blog-pretoria/'), []);
      // Nor is any other page: the checks are for the guides route only.
      assert.deepEqual(await codes(doc({ body: '<h1>Pricing</h1>' }), '/pricing'), []);
    });

    test('blog-date: a guide first published from 2026-12-01 prints no date; an older guide keeps the date it shows', async () => {
      const printed = '<span>December 01, 2026</span>';
      const fresh = article({ datePublished: '2026-12-01T00:00:00.000Z', dateModified: '2026-12-01T00:00:00.000Z' });
      assert.deepEqual(await codes(guidePage({ nodes: [fresh] }), GUIDE), [], 'no date printed');
      assert.deepEqual(await codes(guidePage({ nodes: [fresh], extra: printed }), GUIDE), ['blog-date']);
      assert.deepEqual(await codes(guidePage({ nodes: [fresh], extra: '<span>1 December 2026</span>' }), GUIDE), ['blog-date']);
      const late = article({ datePublished: '2026-12-31T00:00:00.000Z', dateModified: '2026-12-31T00:00:00.000Z' });
      assert.deepEqual(await codes(guidePage({ nodes: [late], extra: '<span>December 31, 2026</span>' }), GUIDE), ['blog-date']);
      // November 2026 and earlier: D3 lets blog posts keep the dates they already show.
      assert.deepEqual(await codes(guidePage({ extra: '<span>November 30, 2026</span>' }), GUIDE), []);
      // 2027 shows again, and a 2027 date is not a 2026 date.
      const next = article({ datePublished: '2027-01-05T00:00:00.000Z', dateModified: '2027-01-05T00:00:00.000Z' });
      assert.deepEqual(await codes(guidePage({ nodes: [next], extra: '<span>January 05, 2027</span>' }), GUIDE), []);
      // The year rule still reads the rest of the page: copy that says 2026 is reported once, as the year.
      assert.deepEqual(await codes(guidePage({ nodes: [fresh], extra: '<p>Prices for 2026.</p>' }), GUIDE), ['year-2026']);
    });

    test('the cut-off day is the one in src/lib/blog.ts, so the page and the build check agree', async () => {
      const { NO_VISIBLE_DATE_FROM } = await loadChecker();
      assert.equal(NO_VISIBLE_DATE_FROM, NO_VISIBLE_DATE_FROM_BLOG);
    });
  });

  test('claim and hype: the owner rules over the built text', async () => {
    const { ownershipSentence } = await loadChecker();
    const one = (text: string) => codes(doc({ body: `<h1>x</h1><p>${text}</p>` }));
    assert.deepEqual(await one('We film in Pretoria and Sandton with no extra travel charge.'), ['claim']);
    assert.deepEqual(await one('We film in Pretoria and Centurion with no extra travel charge. Elsewhere is by arrangement.'), []);
    assert.deepEqual(await one('You own the files.'), ['claim']);
    assert.deepEqual(await one('Unlimited revisions.'), ['claim']);
    assert.deepEqual(await one('24/7 support.'), ['claim']);
    assert.deepEqual(await one('Book a free consultation.'), ['claim']);
    assert.deepEqual(await one('Prices exclude VAT.'), ['claim']);
    assert.deepEqual(await one('We are cheaper than Juicy Designs.'), ['claim']);
    assert.deepEqual(await one('A seamless process.'), ['hype']);
    assert.deepEqual(await one(`Every project: ${ownershipSentence()}.`), []);
    assert.deepEqual(await one('Avoid empty words such as &quot;world-class&quot;.'), []);
    // two list items are two sentences, not one
    const list = doc({ body: '<h1>x</h1><ul><li>Pretoria and Centurion: no extra travel charge</li><li>Johannesburg: by arrangement</li></ul>' });
    assert.deepEqual(await codes(list), []);
    // the terms page states the VAT position in its legal text
    assert.deepEqual(await codes(doc({ body: '<h1>x</h1><p>We are not a registered VAT vendor.</p>' }), '/legal-terms-pretoria'), []);
  });

  test('jsonld-invalid: a block that is not JSON is reported', async () => {
    assert.deepEqual(await codes(doc({ ld: [LB, SITE, '{"@type": "Service", }'] })), ['jsonld-invalid']);
  });

  test('framework pages are found by file, and index.html is the home page', async () => {
    const { urlForFile } = await loadChecker();
    const root = path.join(os.tmpdir(), 'x');
    assert.equal(urlForFile(root, path.join(root, 'index.html')), '/');
    assert.equal(urlForFile(root, path.join(root, 'pricing', 'website-design-pretoria.html')), '/pricing/website-design-pretoria');
    assert.equal(urlForFile(root, path.join(root, 'pricing.html')), '/pricing');
  });

  test('run with plain node: one line per violation, a final count, and the exit code says whether it passed', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wl-built-'));
    try {
      fs.mkdirSync(path.join(dir, 'pricing'), { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), doc({ title: 'Graphic Design Company in Pretoria | WL CreationX' }));
      fs.writeFileSync(path.join(dir, 'pricing', 'good.html'), doc());
      const clean = spawnSync(process.execPath, [SCRIPT, dir], { encoding: 'utf8' });
      assert.equal(clean.status, 0, clean.stderr + clean.stdout);
      assert.equal(clean.stdout.trim(), '0 violation(s) on 0 of 2 page(s)');

      fs.writeFileSync(path.join(dir, 'pricing', 'bad.html'), doc({ title: 'Prices 2026', ld: [LB], body: '<h1>One</h1><h1>Two</h1><p>24/7 support</p>' }));
      const dirty = spawnSync(process.execPath, [SCRIPT, dir], { encoding: 'utf8' });
      assert.equal(dirty.status, 1);
      const lines = dirty.stdout.trim().split('\n');
      assert.match(lines[lines.length - 1], /^\d+ violation\(s\) on 1 of 3 page\(s\)$/);
      const body = lines.slice(0, -1);
      assert.ok(body.length >= 4 && body.every((l) => /^\/\S+ {2}\[[a-z0-9-]+\] {2}\S/.test(l)), dirty.stdout);
      assert.ok(body.some((l) => l.startsWith('/pricing/bad  [year-2026]')));
      assert.ok(body.some((l) => l.includes('[localbusiness]') || l.includes('[h1-count]')));

      const filtered = spawnSync(process.execPath, [SCRIPT, dir, '--ignore=year-2026,localbusiness,h1-count,claim'], { encoding: 'utf8' });
      assert.equal(filtered.status, 0, filtered.stdout);

      const missing = spawnSync(process.execPath, [SCRIPT, path.join(dir, 'nowhere')], { encoding: 'utf8' });
      assert.equal(missing.status, 2);
      assert.match(missing.stderr, /next build/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
