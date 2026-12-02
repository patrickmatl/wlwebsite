#!/usr/bin/env node
/**
 * Suggests the page date registry (src/data/page-meta.ts) from git history.
 *
 *   node scripts/seed-page-meta.mjs            print a suggested PAGE_META, one line per page
 *   node scripts/seed-page-meta.mjs --diff     compare the suggestion with src/data/page-meta.ts
 *   node scripts/seed-page-meta.mjs --json     the suggestion as JSON
 *
 * READ-ONLY. It runs `git log` and `git status` and reads source files. It never writes a file, never
 * edits the registry and never runs a git command that changes anything: every git call carries
 * --no-optional-locks, so even `git status` leaves .git/index.lock alone and cannot make another
 * process's `git add` fail. A person reads the output and edits page-meta.ts by hand: the registry holds
 * dates somebody decided, and this script only offers evidence.
 *
 * What it does, for every public page that is not an MDX guide (the guides take their dates from front matter):
 *
 *   published  the first day the page's page.tsx (the file that makes the URL exist) entered the git history
 *              (`git log --follow --format=%as`, so a pure rename does not reset it). The log is cut at a copy of
 *              a sibling file and at a rename whose content is mostly new, because that is a different page. A
 *              layout.tsx or metadata.ts that was renamed from an older route does not push the date back: it
 *              only carries metadata. A page that is new and not yet committed is published today.
 *              A REPOSITORY DATE, NOT A GO-LIVE DAY: it is when this version of the page first appears in git.
 *              When page.tsx is already in the repository's first commit, the history starts there and the page
 *              may be older (the legal pages say "Last Updated: 13 December 2023"). No day is suggested then:
 *              the line has no `published`, and the page's JSON-LD carries `dateModified` alone. Guessing is
 *              not honest; the owner can supply the real day.
 *   updated    the newest commit date over the page's own files AND the shared files that carry its words (an area
 *              page's template, the price-list component, the data modules it imports). A file with uncommitted
 *              changes counts as changed today, because this build is changing it today.
 *   own        the page, or the shared component that renders it, writes its own page-level JSON-LD node: a
 *              WebPage-family node, or an Article for a standalone article route. A WebPage that only appears
 *              inside `mainEntityOfPage` points at the page and does not count.
 *
 * Own files: every .ts and .tsx file directly inside the route's folder (page.tsx, layout.tsx, content.ts and
 * siblings) and, for an area page, its data file under src/data/areas. Shared files (the area template, the
 * price-list component, a data module the page imports) move `updated` only: a template that was created on
 * one day says nothing about when a later page was first published.
 *
 * Read the output with these limits in mind (A7 section 3.4):
 *
 *   - A refactor, a rename or a lint fix moves `updated` without a difference a reader could see. Look at the commit
 *     before you keep a date. The navigation, the footer and the root layout never count, and are not read here.
 *   - A page that reads a shared data module is dated by that module's whole history, which is a ceiling, not a fact.
 *   - Never use a build time or a file modification time. A page with no honest date goes in the DATELESS list in
 *     the registry test, with a reason, and gets no `lastmod`.
 *
 * Plain Node, no dependencies. Run it from anywhere; it finds the repo from its own location. SEED_TODAY=YYYY-MM-DD
 * overrides the date used for uncommitted files (default: today, local time).
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.join(ROOT, 'src/app');
const REGISTRY = path.join(ROOT, 'src/data/page-meta.ts');

const args = new Set(process.argv.slice(2));
const AS_JSON = args.has('--json');
const AS_DIFF = args.has('--diff');

const pad = (n) => String(n).padStart(2, '0');
const now = new Date();
const TODAY = process.env.SEED_TODAY || `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
if (!/^\d{4}-\d{2}-\d{2}$/.test(TODAY)) {
  console.error(`SEED_TODAY must read YYYY-MM-DD, not "${TODAY}"`);
  process.exit(2);
}

// ── git, read-only ───────────────────────────────────────────────────────────

async function git(gitArgs) {
  // --no-optional-locks: `git status` normally refreshes the index and takes .git/index.lock. With several
  // people or agents running git in one working tree, that can make somebody else's `git add` fail with
  // "Unable to create index.lock". This script only reads, so it never asks for the lock.
  const { stdout } = await run('git', ['--no-optional-locks', ...gitArgs], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024, windowsHide: true });
  return stdout;
}

/** The day of the repository's first commit. A page already in it has no known first day: the history starts there. */
async function rootDay() {
  const out = await git(['log', '--max-parents=0', '--format=%as']);
  const days = out.split('\n').map((d) => d.trim()).filter(Boolean).sort();
  return days[0] ?? null;
}

/** Repo-relative paths with changes that are not committed (modified, added, untracked), forward slashes. */
async function dirtyFiles() {
  const out = await git(['status', '--porcelain=v1', '-z', '--untracked-files=all']);
  const entries = out.split('\0').filter(Boolean);
  const dirty = new Set();
  for (let i = 0; i < entries.length; i += 1) {
    const status = entries[i].slice(0, 2);
    dirty.add(entries[i].slice(3).replace(/\\/g, '/'));
    // A rename or a copy is followed by the old path as its own entry.
    if (status[0] === 'R' || status[0] === 'C') i += 1;
  }
  return dirty;
}

const historyCache = new Map();

/** A rename below this similarity (percent) is treated as a different file. */
const MIN_RENAME_SIMILARITY = 80;

/**
 * Commit dates of one file, oldest and newest, or null when git has no commit for it.
 *
 * `git log --follow` carries a file's history across a rename, so a moved page keeps its first day. It also
 * reports a COPY: the area pages' page.tsx files are eleven near-identical lines, so git "follows" a new one
 * back into the sibling it was copied from and reports that sibling's first day. A copy is a new page. The log is
 * read with --name-status and cut at the newest copy, and at a rename whose content is mostly different.
 */
function history(file) {
  if (!historyCache.has(file)) {
    historyCache.set(
      file,
      git(['log', '--follow', '--name-status', '--format=@%as', '--', file]).then((out) => {
        const commits = []; // newest first
        for (const line of out.split('\n')) {
          if (line.startsWith('@')) commits.push({ day: line.slice(1).trim(), status: '' });
          else if (line.trim() && commits.length > 0 && !commits[commits.length - 1].status) commits[commits.length - 1].status = line.split('\t')[0];
        }
        const kept = [];
        let cut = false;
        for (const c of commits) {
          kept.push(c.day);
          const similarity = Number(c.status.slice(1));
          if (c.status.startsWith('C') || (c.status.startsWith('R') && similarity < MIN_RENAME_SIMILARITY)) {
            cut = true;
            break;
          }
        }
        return kept.length > 0 ? { first: kept[kept.length - 1], last: kept[0], commits: kept.length, cut } : null;
      }),
    );
  }
  return historyCache.get(file);
}

/** At most `limit` jobs at a time, so a few hundred `git log` calls do not start at once. */
async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next;
        next += 1;
        results[i] = await fn(items[i], i);
      }
    }),
  );
  return results;
}

// ── which pages exist ────────────────────────────────────────────────────────

const text = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(ROOT, file));

const APP_AREAS = new Set(['api', 'portal', 'studio', 'q', 'i', 'fonts']);

/** Static page routes under src/app. Dynamic routes, route groups, private folders and app areas are not pages here. */
function pageRoutes(dir = APP, base = '') {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    if (/^[[(_@]/.test(name)) continue;
    if (base === '' && APP_AREAS.has(name)) continue;
    const route = `${base}/${name}`;
    if (fs.existsSync(path.join(dir, name, 'page.tsx'))) found.push(route);
    found.push(...pageRoutes(path.join(dir, name), route));
  }
  return found;
}

/**
 * Files that are a page's own: every .ts and .tsx file directly inside its folder (page.tsx, layout.tsx,
 * content.ts and siblings) and, for an area page, its data file src/data/areas/<slug>.ts. The homepage
 * owns src/app/page.tsx only: the other files in src/app (the root layout, the 404, the sitemap) are site-wide.
 */
function ownFiles(route) {
  if (route === '/') return ['src/app/page.tsx'];
  const dir = `src/app${route}`;
  const files = fs
    .readdirSync(path.join(ROOT, dir), { withFileTypes: true })
    .filter((e) => e.isFile() && /\.tsx?$/.test(e.name) && !/\.test\.tsx?$/.test(e.name))
    .map((e) => `${dir}/${e.name}`)
    .sort();
  const area = areaSlug(files);
  if (area && exists(`src/data/areas/${area}.ts`)) files.push(`src/data/areas/${area}.ts`);
  return files;
}

/** The slug an area page loads its words by: getAreaPage('graphic-design-centurion'). */
function areaSlug(files) {
  const match = /getAreaPage\(\s*['"]([^'"]+)['"]\s*\)/.exec(files.filter((f) => exists(f)).map(text).join('\n'));
  return match ? match[1] : null;
}

/**
 * Shared modules that carry a page's words. They move `updated` and never `published`.
 * Found by what the page imports, from a short list of known template and content modules. The
 * catalogue (pricing.ts) and the business facts are left out on purpose: a price or phone change is
 * dated in the registry by a person, not by every page that mentions one.
 */
const TEMPLATES = [
  [/@\/components\/AreaLandingPage/, ['src/components/AreaLandingPage.tsx']],
  [/@\/components\/PriceListPage/, ['src/components/PriceListPage.tsx', 'src/data/price-list.ts']],
  [/@\/components\/WebDesignPillar/, ['src/components/WebDesignPillar.tsx']],
  [/@\/components\/HomeContent/, ['src/components/HomeContent.tsx']],
  [/@\/components\/FaqSection/, ['src/components/FaqSection.tsx']],
];
const DATA_IMPORT = /from\s+['"]@\/data\/([A-Za-z0-9/_-]+)['"]/g;
// page-meta is the registry this script suggests: a page that reads its days from it (the History article does) did not
// change when the registry did, and the registry writes the WebPage type for other pages, so it never marks a page own.
const NOT_CONTENT = new Set(['pricing', 'business', 'reviews', 'guide-clusters', 'area-pages', 'page-meta']);

function sharedFiles(own) {
  const shared = new Set();
  const source = own.filter((f) => f.startsWith('src/app/')).map(text).join('\n');
  for (const [pattern, files] of TEMPLATES) {
    if (pattern.test(source)) files.filter(exists).forEach((f) => shared.add(f));
  }
  for (const match of source.matchAll(DATA_IMPORT)) {
    if (NOT_CONTENT.has(match[1])) continue;
    const file = `src/data/${match[1]}.ts`;
    if (exists(file)) shared.add(file);
  }
  // An area page with no data file of its own keeps its words inline in area-pages.ts.
  if (areaSlug(own) && !own.some((f) => f.startsWith('src/data/areas/'))) shared.add('src/data/area-pages.ts');
  return [...shared].sort();
}

/** A JSON-LD node of the WebPage family (the type PageMetaJsonLd would otherwise add a second one of). */
const WEBPAGE_FAMILY = /['"]@type['"]\s*:\s*['"](?:WebPage|AboutPage|ContactPage|CollectionPage|ProfilePage|ItemPage|QAPage)['"]/;
/** An article node. On a standalone article route (a folder under the guides) it is the page's own node. */
const ARTICLE_NODE = /['"]@type['"]\s*:\s*['"](?:Article|BlogPosting|NewsArticle)['"]/;
const BLOG_ROOT = '/creative-industry-blog-pretoria';

/**
 * The source with every `mainEntityOfPage: { ... }` object taken out. That object only points at the page an
 * article belongs to ({ '@type': 'WebPage', '@id': url }), so it is a reference, not a node the page writes. Left in,
 * it would make an Article look like a WebPage. Braces are counted, so a template literal with ${...} inside is fine.
 * (page-meta.test.ts keeps a copy of this function: the two must stay the same.)
 */
function withoutPageRefs(source) {
  const key = /mainEntityOfPage\s*:\s*\{/g;
  let out = '';
  let from = 0;
  let match;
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

/** True when the page's own files, or the shared component behind it, write a page-level node. */
function writesPageNode(route, files) {
  const sources = files.map((f) => withoutPageRefs(text(f)));
  if (sources.some((s) => WEBPAGE_FAMILY.test(s))) return true;
  return route.startsWith(`${BLOG_ROOT}/`) && sources.some((s) => ARTICLE_NODE.test(s));
}

function noindexed(files) {
  return files.some((f) => /robots\s*:\s*\{[^}]*index\s*:\s*false|noindex/i.test(text(f)));
}

function redirectOnly(route) {
  return /redirect\(|permanentRedirect\(/.test(text(`src/app${route === '/' ? '' : route}/page.tsx`));
}

// ── build the suggestion ─────────────────────────────────────────────────────

async function suggest() {
  const dirty = await dirtyFiles();
  const skipped = [];
  const routes = [];
  if (exists('src/app/page.tsx')) routes.push('/');
  for (const route of pageRoutes()) {
    if (redirectOnly(route)) {
      skipped.push({ route, why: 'only redirects' });
      continue;
    }
    if (noindexed(ownFiles(route))) {
      skipped.push({ route, why: 'noindex, not in the sitemap' });
      continue;
    }
    routes.push(route);
  }

  const root = await rootDay();

  const entries = await mapLimit(routes, 8, async (route) => {
    const own = ownFiles(route);
    const shared = sharedFiles(own);
    const all = [...own, ...shared];
    const dated = await Promise.all(all.map(async (file) => ({ file, h: await history(file), dirty: dirty.has(file) })));

    // The file that makes the URL exist decides `published`. A layout.tsx or metadata.ts renamed from an older route
    // keeps its old first day (a pure rename), but it holds metadata only: it says nothing about when this page appeared.
    const pageFile = route === '/' ? 'src/app/page.tsx' : `src/app${route}/page.tsx`;
    const pageDated = dated.find((d) => d.file === pageFile);

    const lasts = dated.filter((d) => d.h).map((d) => d.h.last);
    const dirtyNames = dated.filter((d) => d.dirty).map((d) => d.file);
    const anyDirty = dirtyNames.length > 0;

    // undefined = no honest first day: page.tsx is already in the repository's first commit, so the history starts
    // there and the page may be older. The registry line then has no `published`.
    const firstDay = pageDated?.h?.first;
    const atBoundary = Boolean(firstDay && root && firstDay <= root);
    const published = atBoundary ? undefined : (firstDay ?? TODAY);

    const updatedDays = [...lasts, ...(anyDirty ? [TODAY] : [])].sort();
    const updated = updatedDays.length > 0 ? updatedDays[updatedDays.length - 1] : (published ?? TODAY);
    // A day that rests on the run day alone: `updated` because only uncommitted files are newer than the commits, and
    // `published` because page.tsx is new and has no commit yet. Run on a later day without committing, both move.
    const rollsWithToday = (anyDirty && updated === TODAY && !lasts.some((d) => d >= TODAY)) || (published === TODAY && !firstDay);

    // The page writes its own page-level node when its files, or the shared component behind it, say so.
    const writesOwnNode = writesPageNode(route, all);

    const newest = dated.filter((d) => d.h).sort((a, b) => (a.h.last < b.h.last ? 1 : -1))[0];
    const base = (f) => (own.includes(f) ? path.basename(f) : f);
    const evidence = [
      pageDated?.h
        ? `page.tsx first ${pageDated.h.first}${pageDated.h.cut ? ' (history cut at a copy or a rewrite)' : ''}${atBoundary ? ` = the repository's first commit day, so no published day` : ''}`
        : 'page.tsx has no commits yet',
      newest ? `last commit ${newest.h.last} (${base(newest.file)})` : null,
      anyDirty ? `uncommitted: ${dirtyNames.map(base).join(', ')}` : null,
    ].filter(Boolean);

    const group = route.startsWith('/pricing/')
      ? 'price'
      : shared.includes('src/components/AreaLandingPage.tsx')
        ? 'area'
        : 'core';
    return { route, group, published, updated, own: writesOwnNode, rollsWithToday, evidence: evidence.join('; ') };
  });

  entries.sort((a, b) => (a.route < b.route ? -1 : 1));
  return { entries, skipped, today: TODAY, root };
}

// ── output ───────────────────────────────────────────────────────────────────

const GROUPS = [
  ['core', 'Core pages'],
  ['price', 'Price pages (/pricing/*)'],
  ['area', 'Area and service pages (src/data/area-pages.ts, src/data/areas)'],
];

function printRegistry({ entries, skipped, today }) {
  const lines = [];
  lines.push(`// Suggested from git history on ${today}. Read it, check the commits behind the dates you doubt, then edit src/data/page-meta.ts.`);
  for (const [key, title] of GROUPS) {
    const group = entries.filter((e) => e.group === key);
    if (group.length === 0) continue;
    lines.push('', `  // ${title}`);
    for (const e of group) {
      const flag = e.own ? ', own: true' : '';
      const published = e.published ? `published: '${e.published}', ` : '';
      lines.push(`  '${e.route}': { ${published}updated: '${e.updated}'${flag} }, // ${e.evidence}`);
    }
  }
  if (skipped.length > 0) {
    lines.push('', '// Not listed (not in the sitemap):');
    for (const s of skipped) lines.push(`//   ${s.route}: ${s.why}`);
  }
  console.log(lines.join('\n'));
}

/** The registry as it stands, read from the source text (one entry per line). */
function readRegistry() {
  if (!fs.existsSync(REGISTRY)) return null;
  const map = new Map();
  // `published` is optional: a page whose first day is not known has none.
  const line = /^\s*'(\/[^']*)':\s*\{\s*(?:published:\s*'(\d{4}-\d{2}-\d{2})',\s*)?updated:\s*'(\d{4}-\d{2}-\d{2})'(,\s*own:\s*true)?\s*\}/;
  for (const l of fs.readFileSync(REGISTRY, 'utf8').split('\n')) {
    const m = line.exec(l);
    if (m) map.set(m[1], { published: m[2], updated: m[3], own: Boolean(m[4]) });
  }
  return map;
}

function printDiff({ entries, skipped, today, root }) {
  const registry = readRegistry();
  if (!registry) {
    console.log(`src/data/page-meta.ts does not exist yet. Run without --diff to print a first suggestion (${today}).`);
    return;
  }
  const byRoute = new Map(entries.map((e) => [e.route, e]));
  const problems = { missing: [], stale: [], published: [], older: [], newer: [], own: [] };
  for (const e of entries) {
    const have = registry.get(e.route);
    if (!have) {
      problems.missing.push(`${e.route}  suggested published ${e.published ?? '(none: first day unknown)'}, updated ${e.updated}`);
      continue;
    }
    // Git cannot date a page that is already in the first commit. A registry day other than that boundary day is
    // one somebody decided (the owner confirmed a go-live day), so it is not a difference. The boundary day itself
    // is where the history starts, not a page event: it is reported.
    const decided = e.published === undefined && have.published !== undefined && have.published !== root;
    if (have.published !== e.published && !decided) {
      problems.published.push(`${e.route}  registry ${have.published ?? '(none)'}, git ${e.published ?? '(none: first day unknown)'}  (${e.evidence})`);
    }
    if (have.updated < e.updated) problems.older.push(`${e.route}  registry updated ${have.updated}, git evidence ${e.updated}  (${e.evidence})`);
    if (have.updated > e.updated) problems.newer.push(`${e.route}  registry updated ${have.updated}, git evidence only ${e.updated}`);
    if (have.own !== e.own) problems.own.push(`${e.route}  registry own: ${have.own}, source says ${e.own}`);
  }
  for (const route of registry.keys()) {
    if (!byRoute.has(route)) {
      const why = skipped.find((s) => s.route === route)?.why;
      problems.stale.push(`${route}  ${why ? `(${why})` : 'has no page'}`);
    }
  }
  const sections = [
    ['No registry entry (add one)', problems.missing],
    ['Registry entry with no page (remove it)', problems.stale],
    ['updated is OLDER than the files say (a page changed after its date; usually move it forward)', problems.older],
    ['published differs from the first day git shows for page.tsx (check by hand; a day the owner confirmed is fine)', problems.published],
    ['own flag differs from what the source says', problems.own],
    ['updated is NEWER than git shows (fine when a person decided it)', problems.newer],
  ];
  for (const [title, list] of sections) {
    console.log(`\n${title}: ${list.length}`);
    for (const item of list) console.log(`  ${item}`);
  }
  console.log(`\nRoutes read: ${entries.length}. Registry entries: ${registry.size}. Uncommitted files count as changed on ${today}.`);
  const rolling = entries.filter((e) => {
    const have = registry.get(e.route);
    return e.rollsWithToday && have && (have.updated < e.updated || (e.published !== undefined && have.published !== e.published));
  });
  if (rolling.length > 0) {
    console.log(
      `\nNote: ${rolling.length} page(s) above rest only on uncommitted files or a page with no commit yet, which this script dates ${today}, the day it runs.\n` +
        `The registry holds the day the change was made. If that was an earlier day (the clock may have passed midnight since the edit), run\n` +
        `  SEED_TODAY=YYYY-MM-DD node scripts/seed-page-meta.mjs --diff\n` +
        `with that day, and leave those dates as they are. Once the work is committed the commit date replaces this guess.`,
    );
  }
}

try {
  const result = await suggest();
  if (AS_JSON) console.log(JSON.stringify(result, null, 2));
  else if (AS_DIFF) printDiff(result);
  else printRegistry(result);
} catch (error) {
  console.error('seed-page-meta: could not read the git history. Run it in a full checkout with git installed (a deploy build has no .git folder).');
  console.error(String(error && error.message ? error.message : error).split('\n')[0]);
  process.exit(2);
}
