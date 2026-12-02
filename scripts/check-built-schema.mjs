#!/usr/bin/env node
/**
 * Rules and structured-data check over built HTML.
 *
 *   node scripts/check-built-schema.mjs             reads .next/server/app (after `next build`)
 *   node scripts/check-built-schema.mjs <folder>    reads another folder of .html files
 *
 *   --ignore=code,code    skip those checks (codes are printed in square brackets)
 *   --only=/path          check only URLs that start with that path
 *   --quiet               print only the final count
 *
 * It prints one line per violation, "<url>  [code]  message", then a final count.
 * Exit code: 0 when there are no violations, 1 when there are some, 2 when there is
 * no HTML to read. Plain Node, no dependencies, and it never runs a build itself.
 *
 * What it checks, page by page (the plan is in seo-data-2026-12-01/analysis, CRITIC 6.3 W24,
 * A7 7.4, A2 4.4):
 *   localbusiness        exactly one LocalBusiness node, with the #business @id; no second copy
 *   business-copy        no other node that repeats the studio's address, phone or map pin
 *   review-markup        no Review, AggregateRating or rating field, ever (rule 6)
 *   faq-count            at most one FAQPage node per page
 *   faq-missing          every FAQPage question and answer is in the visible text (no schema-only questions)
 *   date-order           dateModified is not earlier than datePublished; dates are real
 *   breadcrumb-duplicate at most one BreadcrumbList, and at most one visible breadcrumb trail
 *   breadcrumb-on-404    the 404 page (/_not-found) carries no BreadcrumbList and no visible trail. The layout
 *                        turns both off by reading Next's internal "/_not-found" segment name, so this is the
 *                        check that fails if a Next upgrade renames it
 *   hidden-text          no text inside opacity:0 or max-height:0 blocks in <main> (rule 10)
 *   h1-count             exactly one <h1>
 *   year-2026            "2026" in the title, description, H1, breadcrumb or visible text (rule 3, D3)
 *   claim                banned claims in the text: travel, file ownership, unlimited, 24/7, free offers, VAT,
 *                        another design firm's name
 *   hype                 the owner's list of hype words
 *   jsonld-invalid       a JSON-LD block that is not valid JSON
 *
 * Guide pages (every page under /creative-industry-blog-pretoria except the hub itself: the MDX guides and the
 * History article, docs/ARTICLE-TEMPLATE.md and owner decision D3):
 *   blog-article         exactly one Article node, with an author, a datePublished and a dateModified
 *   blog-faq             exactly one FAQPage node, holding 3 to 5 questions (the guide's visible FAQ, hard rule 9)
 *   blog-date            a guide first published from 2026-12-01 to the end of 2026 prints no date (D3). The day
 *                        is read from the page's own Article node. Dates printed for older guides stay exempt.
 *
 * Exempt from "year-2026": slugs and URLs (they are attributes, not text), JSON-LD date fields, the
 * footer copyright line (the year is the build year; W12's checklist schedules a rebuild on 1 January),
 * and the dates a blog page shows for guides first published before 2026-12-01 (D3: "blog posts keep the
 * dates they already show").
 *
 * The same functions run inside `npm test`: src/lib/__tests__/rules.test.ts renders every static page
 * and passes the markup through checkPage(), so this file is exercised before any build exists.
 * The word lists below are the one definition of the banned wording; the tests import them. D2_RULES (software
 * brands, the AI and PSD file types, "native, editable, source or open files") is one of those lists, and the
 * one list that checkPage() does not apply: two explainer guides name tools and file formats in general. The
 * tests hold every guide's title and excerpt, llms.txt, the route registry and every other guide to it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..');

// ── text helpers ─────────────────────────────────────────────────────────────

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u{a0}', ndash: '\u{2013}', mdash: '\u{2014}',
  rsquo: '\u{2019}', lsquo: '\u{2018}', rdquo: '\u{201d}', ldquo: '\u{201c}', hellip: '\u{2026}', copy: '\u{a9}',
  middot: '\u{b7}', bull: '\u{2022}', times: '\u{d7}', trade: '\u{2122}', reg: '\u{ae}', shy: '',
};

/** An apostrophe, straight or curly, written as a code so the source holds no look-alike characters. */
const APOS = `['${String.fromCodePoint(0x2019)}]`;

/** Opening and closing quotation marks, straight and curly. */
const OPEN_QUOTE = /["'\u{201c}\u{2018}`]/u;
const CLOSE_QUOTE = /["'\u{201d}\u{2019}`]/u;

export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, body) => {
    if (body[0] === '#') {
      const code = body[1].toLowerCase() === 'x' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }
    const key = body.toLowerCase();
    return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, key) ? NAMED_ENTITIES[key] : whole;
  });
}

/** One space between words: no-break spaces, zero-width characters and line breaks all count as spacing. */
export function normalise(text) {
  return String(text)
    .replace(/[\u{a0}\u{202f}\u{2009}\u{200a}]/gu, ' ')
    .replace(/[\u{200b}\u{200c}\u{200d}\u{feff}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Tags out, entities decoded. Inline tags join text without a space, block tags separate it. */
export function htmlToText(html) {
  const withBreaks = String(html)
    .replace(/<\s*(?:br|\/p|\/div|\/li|\/h[1-6]|\/tr|\/ul|\/ol|p|div|li|h[1-6]|tr)\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '');
  return normalise(decodeEntities(withBreaks));
}

// ── the banned wording: the one definition, shared with rules.test.ts ───────

/** Places outside the Pretoria metro. A travel-free claim may never sit in a sentence with one. */
export const OUTSIDE_METRO_PLACES = [
  'Johannesburg', 'Joburg', 'Sandton', 'Midrand', 'Randburg', 'Fourways', 'Rosebank', 'Roodepoort', 'Soweto',
  'Germiston', 'Benoni', 'Boksburg', 'Kempton Park', 'Krugersdorp', 'Alberton', 'Edenvale', 'Bedfordview',
  'Brakpan', 'Ekurhuleni', 'East Rand', 'West Rand', 'Vaal', 'Vereeniging', 'Gauteng', 'Cape Town', 'Durban',
  'Bloemfontein', 'Polokwane', 'Nelspruit', 'Mbombela', 'Gqeberha', 'Port Elizabeth', 'East London',
  'Kimberley', 'Pietermaritzburg', 'Stellenbosch', 'Rustenburg', 'Potchefstroom', 'Witbank',
];

const TRAVEL_FREE_SOURCES = [
  String.raw`\b(?:no|zero|without|free\s+of)\s+(?:extra\s+|additional\s+|further\s+)?travel(?:l?ing)?\s+(?:charge|charges|cost|costs|fee|fees)\b`,
  String.raw`\bno\s+(?:extra\s+|additional\s+)?(?:cost|charge|fee)s?\s+for\s+travel(?:l?ing)?\b`,
  String.raw`\btravel(?:l?ing)?\s+(?:is|are)\s+(?:free|included|on\s+us)\b`,
  String.raw`\bfree\s+travel\b`,
  String.raw`\bwe\s+(?:cover|absorb|waive|pay)\s+(?:the\s+|your\s+|all\s+)?travel(?:l?ing)?\b`,
  String.raw`\bat\s+no\s+(?:extra\s+|additional\s+)?(?:travel\s+)?(?:cost|charge)\b`,
];
const TRAVEL_FREE = new RegExp(TRAVEL_FREE_SOURCES.join('|'), 'gi');
// "at no extra cost" says nothing about travel unless the sentence is about going somewhere.
const GOING_SOMEWHERE = /\b(?:travel(?:l?ing)?|on[- ]site|on[- ]location|site visits?|come to you|visit you|call-?outs?)\b/i;
const OUTSIDE_RE = new RegExp(`\\b(?:${OUTSIDE_METRO_PLACES.join('|')})\\b`, 'i');
const METRO_RE = /\b(?:Pretoria|Centurion)\b/i;

/** The sentence a match sits in. Tags, code string boundaries and blank lines also end a sentence. */
export function sentenceAround(text, index, length = 0) {
  const boundary = /[.!?](?=\s|$)|[<>]|\n\s*\n|["'`]\s*,\s*["'`]/g;
  let start = 0;
  let end = text.length;
  boundary.lastIndex = 0;
  let m;
  while ((m = boundary.exec(text))) {
    const at = m.index + (/[.!?]/.test(m[0][0]) ? 1 : m[0].length);
    if (at <= index) start = at;
    else if (m.index >= index + length) {
      end = m.index + (/[.!?]/.test(m[0][0]) ? 1 : 0);
      break;
    }
  }
  return text.slice(start, end);
}

/**
 * Rule 4. "No extra travel charge" and its cousins are allowed for Pretoria and Centurion only. A
 * sentence that makes the promise must name Pretoria or Centurion and must not name any other place.
 * Returns one entry per offending sentence.
 */
export function travelClaims(text) {
  const flat = text.replace(/\r?\n(?!\s*\n)/g, ' ');
  const out = [];
  TRAVEL_FREE.lastIndex = 0;
  let m;
  while ((m = TRAVEL_FREE.exec(flat))) {
    const sentence = normalise(sentenceAround(flat, m.index, m[0].length));
    if (!/travel/i.test(m[0]) && !GOING_SOMEWHERE.test(sentence)) continue;
    const outside = OUTSIDE_RE.exec(sentence);
    if (outside) out.push({ rule: 'travel', match: m[0], why: `travel promise next to ${outside[0]}`, sentence });
    else if (!METRO_RE.test(sentence)) out.push({ rule: 'travel', match: m[0], why: 'travel promise not tied to Pretoria or Centurion', sentence });
  }
  return out;
}

const TRAVEL_COST_WORDS = new RegExp(
  [
    String.raw`\btravel(?:l?ing)?\s+(?:costs?|charges?|fees?|expenses?|allowance)\b`,
    String.raw`\bcost\s+of\s+travel(?:l?ing)?\b`,
    String.raw`\b(?:mileage|per\s+km|per\s+kilomet(?:re|er))\b`,
  ].join('|'),
  'gi',
);

/** Rule 4: never a travel figure. A sentence about the cost of travel may not carry a rand amount. */
export function travelFigures(text) {
  const flat = text.replace(/\r?\n(?!\s*\n)/g, ' ');
  const out = new Set();
  TRAVEL_COST_WORDS.lastIndex = 0;
  let m;
  while ((m = TRAVEL_COST_WORDS.exec(flat))) {
    const sentence = normalise(sentenceAround(flat, m.index, m[0].length));
    if (/\bR\s?\d/.test(sentence)) out.add(sentence);
  }
  return [...out];
}

const OWNERSHIP_CACHE = new Map();

/** The one sentence about file ownership the site may use, read from the catalogue so it cannot drift. */
export function ownershipSentence(repo = REPO) {
  if (OWNERSHIP_CACHE.has(repo)) return OWNERSHIP_CACHE.get(repo);
  let found = null;
  try {
    const src = fs.readFileSync(path.join(repo, 'src/data/pricing.ts'), 'utf8');
    const m = /(['"`])(You own the artwork[^'"`\n]*)\1/.exec(src);
    found = m ? m[2] : null;
  } catch {
    found = null;
  }
  OWNERSHIP_CACHE.set(repo, found);
  return found;
}

const OWN_ADJ = String.raw`(?:(?:final|finished|completed|vector|source|design|native|print-ready|editable|original|entire|whole)\s+)*`;
// Reader advice ("check whether you own the final files") is not a promise by the studio.
const NOT_ADVICE = String.raw`(?<!\b(?:whether|if|check|checks|ask|ensure|confirm|see)\s+)`;
const OWNERSHIP_SOURCES = [
  String.raw`${NOT_ADVICE}\byou\s+own\s+(?:the\s+|your\s+)?${OWN_ADJ}(?:files?|site|website|artwork|logos?|copyright|designs?|brand|assets?)\b`,
  String.raw`\bfiles?\s+(?:that\s+)?(?:you|the\s+client|your\s+business|clients)\s+(?:own|owns|keep|keeps|retain|retains)\b`,
  String.raw`\bowned\s+by\s+(?:the\s+client|your\s+business)\b|\b(?:the\s+)?client\s+owns\b`,
  String.raw`\byou(?:${APOS}ll|\s+will)\s+own\b`,
  String.raw`\bbelongs?\s+to\s+(?:you|your\s+business|your\s+company|the\s+client)\b`,
];

/**
 * The phrase rules for copy. Each has an id (used in allowlists), a label and `find(text)`, which
 * returns the matches. The catalogue's own ownership sentence is removed before the ownership rule
 * looks, because D2 allows exactly that sentence, word for word, on price and service pages.
 */
export const CLAIM_RULES = [
  {
    id: 'travel',
    label: 'a travel-free claim outside Pretoria and Centurion (rule 4)',
    find: (text) => travelClaims(text).map((c) => c.sentence),
  },
  {
    id: 'travel-figure',
    label: 'a travel figure (rule 4: travel is costed and agreed first, and no figure is stated)',
    find: (text) => travelFigures(text),
  },
  {
    id: 'ownership',
    label: 'a file or site ownership promise (rule 7, D2): only the catalogue sentence may say it',
    find: (text) => {
      let rest = text;
      const sentence = ownershipSentence();
      if (sentence) rest = rest.split(sentence).join(' ');
      // Code that looks the catalogue line up by its first words is not copy.
      rest = rest.replace(/(['"`])You own the artwork\1/g, ' ');
      const hits = [];
      for (const source of OWNERSHIP_SOURCES) {
        for (const m of rest.matchAll(new RegExp(source, 'gi'))) hits.push(m[0]);
      }
      return hits;
    },
  },
  {
    id: 'unlimited',
    label: 'an "unlimited" claim the catalogue does not make (D5)',
    find: (text) => [...text.matchAll(/\bunlimited\b/gi)].map((m) => m[0]),
  },
  {
    id: '24/7',
    label: 'a 24/7 claim (D5)',
    find: (text) => [...text.matchAll(/\b24\s*\/\s*7\b|\b24\s*hours?\s+(?:a|per|each)\s+day\b|\baround[- ]the[- ]clock\b/gi)].map((m) => m[0]),
  },
  {
    id: 'free-offer',
    label: '"free consultation" or "free support" (D5, D11)',
    find: (text) => [...text.matchAll(/\bfree\s+(?:design\s+)?(?:consultations?|support)\b/gi)].map((m) => m[0]),
  },
  {
    id: 'vat',
    label: 'a VAT statement (D11)',
    find: (text) => [...text.matchAll(/\bVAT\b/g)].map((m) => m[0]),
  },
  {
    id: 'other-firms',
    label: "another design firm's name on a WL page (rule 7; D10 is the owner's veto for the history article)",
    find: (text) => [...text.matchAll(/\b(?:Juicy Designs?|Druff|WebDevine|Orange Juice Design|Studio Muti|Plumeria(?: Marketing)?|Agency ?Scout)\b/gi)].map((m) => m[0]),
  },
];

/** The owner's list of hype words and phrases, plus three the plan already removed elsewhere. */
export const HYPE_RULES = [
  ['elevate', String.raw`\belevat(?:e|es|ed|ing)\b`],
  ['seamless', String.raw`\bseamless(?:ly)?\b`],
  ['leverage', String.raw`\bleverag(?:e|es|ed|ing)\b`],
  ['cutting-edge', String.raw`\bcutting[- ]edge\b`],
  ['world-class', String.raw`\bworld[- ]class\b`],
  ['unlock', String.raw`\bunlock(?:s|ed|ing)?\b`],
  ['tailored', String.raw`\btailored\b`],
  ['bespoke', String.raw`\bbespoke\b`],
  ['passionate', String.raw`\bpassionate\b`],
  ['holistic', String.raw`\bholistic(?:ally)?\b`],
  ['dynamic', String.raw`\bdynamic\b`],
  ['vibrant', String.raw`\bvibrant\b`],
  ['robust', String.raw`\brobust\b`],
  ['game-changing', String.raw`\bgame[- ]chang(?:er|ers|ing)\b`],
  ["in today's digital landscape", String.raw`\bin\s+today${APOS}?s\s+(?:digital|fast[- ]paced|competitive|modern)\s+(?:landscape|world|age|market|economy)\b`],
  ['look no further', String.raw`\blook\s+no\s+further\b`],
  ['industry-leading', String.raw`\bindustry[- ]leading\b`],
  ['state-of-the-art', String.raw`\bstate[- ]of[- ]the[- ]art\b`],
  ['best-in-class', String.raw`\bbest[- ]in[- ]class\b`],
].map(([id, source]) => ({
  id,
  source,
  // A word set between quotation marks is being quoted (a guide that tells readers to avoid "world-class"),
  // or it is a whole string literal in code, so it is not the studio's own copy.
  find: (text) =>
    [...text.matchAll(new RegExp(source, 'gi'))]
      .filter((m) => {
        const before = text[m.index - 1] || '';
        const after = text[m.index + m[0].length] || '';
        return !(OPEN_QUOTE.test(before) && CLOSE_QUOTE.test(after));
      })
      .map((m) => m[0]),
}));

/** Lines of source code that use "dynamic" as a Next.js or code word. Rendered text never needs this. */
export const CODE_DYNAMIC = /next\/dynamic|export\s+const\s+dynamic\b|\bdynamic\s*=|\bdynamic\s*\(|dynamicParams|\.dynamic\b|import\s+dynamic\b/;

/** "2026" as a year in copy: not part of a slug, an ISO date, a quote number or a longer number. */
export const YEAR_2026 = /(?<![\d/-])2026(?![\d-])/;

const FILE_TYPES = 'EPS|SVG|PDF|PNG|JPE?G|GIF|TIFF?|PSD';

/**
 * Owner decision D2: no software brand names, no AI or PSD file types and no "native, editable, source or open
 * files". llms.txt copies each guide's title and excerpt word for word and is read without the guide around it,
 * so those two fields are held to this list. "AI" as artificial intelligence is not a file type and is left alone.
 * checkPage() does not apply this list, because two explainer guides name tools and file formats in general (an
 * owner call, see articles.test.ts); the tests apply it to everything else.
 */
export const D2_RULES = [
  { id: 'native, editable, source or open files', re: /\b(?:native|editable|source|open)\s+files?\b/i },
  { id: 'a software brand', re: /\b(?:figma|photoshop|illustrator|indesign|psd)\b/i },
  {
    id: 'the AI file type',
    re: new RegExp(
      `\\.ai\\b|\\bAI\\s+(?:files?|format)\\b|\\bAI\\s*(?:,|/|and|or)\\s*(?:${FILE_TYPES})\\b|\\b(?:${FILE_TYPES})\\s*(?:,|/|and|or)\\s*AI\\b`,
    ),
  },
];

/** The ids of the D2 rules a text breaks. */
export function d2Hits(text) {
  return D2_RULES.filter((rule) => rule.re.test(text)).map((rule) => rule.id);
}

/**
 * Owner decision D3: a guide first published from this day to the end of 2026 prints no date, because the
 * date would read 2026. src/lib/blog.ts holds the same constant (NO_VISIBLE_DATE_FROM); rules.test.ts keeps them equal.
 */
export const NO_VISIBLE_DATE_FROM = '2026-12-01';
const hidesDate = (day) => day >= NO_VISIBLE_DATE_FROM && day.startsWith('2026-');

/** A guide's FAQ holds 3 to 5 questions (docs/ARTICLE-TEMPLATE.md). */
export const GUIDE_FAQ_MIN = 3;
export const GUIDE_FAQ_MAX = 5;

export function claimHits(text, { skip = [] } = {}) {
  const out = [];
  for (const rule of CLAIM_RULES) {
    if (skip.includes(rule.id)) continue;
    for (const match of rule.find(text)) out.push({ rule: rule.id, match });
  }
  return out;
}

export function hypeHits(text) {
  const out = [];
  for (const rule of HYPE_RULES) for (const match of rule.find(text)) out.push({ rule: rule.id, match });
  return out;
}

// ── a small, tolerant HTML reader ────────────────────────────────────────────

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const INLINE = new Set([
  'a', 'abbr', 'b', 'bdi', 'bdo', 'cite', 'code', 'data', 'del', 'em', 'font', 'i', 'ins', 'kbd', 'label', 'mark',
  'q', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var',
]);
const ATTR_RE = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const TAG_RE = /<([a-zA-Z][a-zA-Z0-9:-]*)((?:\s+[^\s"'<>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/y;

function parseAttrs(source) {
  const attrs = {};
  ATTR_RE.lastIndex = 0;
  let m;
  while ((m = ATTR_RE.exec(source))) attrs[m[1].toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? '');
  return attrs;
}

function tokenize(html) {
  const tokens = [];
  const n = html.length;
  let i = 0;
  const pushText = (text) => {
    if (!text) return;
    const last = tokens[tokens.length - 1];
    if (last && last.t === 'text') last.text += text;
    else tokens.push({ t: 'text', text });
  };
  while (i < n) {
    const lt = html.indexOf('<', i);
    if (lt === -1) {
      pushText(html.slice(i));
      break;
    }
    if (lt > i) pushText(html.slice(i, lt));
    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt + 4);
      i = end === -1 ? n : end + 3;
      continue;
    }
    if (html.startsWith('<!', lt) || html.startsWith('<?', lt)) {
      const end = html.indexOf('>', lt);
      i = end === -1 ? n : end + 1;
      continue;
    }
    if (html.startsWith('</', lt)) {
      const close = /^<\/([a-zA-Z][a-zA-Z0-9:-]*)\s*>/.exec(html.slice(lt, lt + 80));
      if (close) {
        tokens.push({ t: 'end', name: close[1].toLowerCase() });
        i = lt + close[0].length;
      } else {
        pushText('<');
        i = lt + 1;
      }
      continue;
    }
    TAG_RE.lastIndex = lt;
    const open = TAG_RE.exec(html);
    if (!open) {
      pushText('<');
      i = lt + 1;
      continue;
    }
    const name = open[1].toLowerCase();
    const attrs = parseAttrs(open[2]);
    i = lt + open[0].length;
    if (name === 'script' || name === 'style' || name === 'title' || name === 'textarea') {
      const closer = new RegExp(`</${name}\\s*>`, 'ig');
      closer.lastIndex = i;
      const found = closer.exec(html);
      const body = html.slice(i, found ? found.index : n);
      if (name === 'script') tokens.push({ t: 'script', attrs, text: body });
      else if (name === 'title') tokens.push({ t: 'title', text: body });
      i = found ? found.index + found[0].length : n;
      continue;
    }
    tokens.push({ t: 'start', name, attrs });
    if (VOID.has(name) || open[3] === '/') tokens.push({ t: 'end', name, synthetic: true });
  }
  return tokens;
}

/** Inline opacity:0 and max-height:0 (the hidden-text patterns) and the other ways an element is not shown. */
function hiding(attrs) {
  const style = String(attrs.style || '').toLowerCase().replace(/\s+/g, '');
  const classes = String(attrs.class || '').split(/\s+/);
  const clipped =
    /(?:^|;)opacity:0(?:\.0+)?(?:;|$)/.test(style) ||
    /(?:^|;)max-height:0(?:px)?(?:;|$)/.test(style) ||
    classes.includes('max-h-0') ||
    classes.includes('opacity-0') ||
    classes.includes('invisible');
  // React streams a finished Suspense boundary as <div hidden id="S:0"> and a script moves it into place,
  // so that block is page content that has not been moved yet, not hidden text.
  const streamed = 'hidden' in attrs && /^S:\d+/.test(String(attrs.id || ''));
  const gone =
    ('hidden' in attrs && !streamed) ||
    /(?:^|;)display:none(?:;|$)/.test(style) ||
    /(?:^|;)visibility:hidden(?:;|$)/.test(style);
  return { clipped, gone };
}

/**
 * What a page contains: its head data, its JSON-LD, its text, and the text that is hidden.
 * `blocks` is every piece of text (hidden or not), one entry per block-level element, so a
 * sentence rule never reads across two list items. `assumeMain` treats the whole input as the
 * page's <main>, for markup that is a page component's output with no layout around it.
 */
export function parsePage(html, { assumeMain = false } = {}) {
  const tokens = tokenize(html);
  const page = {
    title: '',
    metas: {},
    h1s: [],
    breadcrumbTexts: [],
    jsonld: [],
    jsonldErrors: [],
    textNodes: [],
    blocks: [],
    visibleText: '',
    allText: '',
    hiddenInMain: [],
    hasMain: false,
    noindex: false,
  };
  const stack = [];
  const visibleParts = [];
  let block = [];
  let h1Buffer = null;
  let navBuffer = null;
  let hiddenBuffer = null;
  let mainDepth = assumeMain ? 1 : 0;
  let sawMain = false;

  const space = () => {
    if (block.length > 0) {
      page.blocks.push(normalise(decodeEntities(block.join(''))));
      block = [];
    }
    visibleParts.push(' ');
    if (h1Buffer) h1Buffer.push(' ');
    if (navBuffer) navBuffer.push(' ');
    if (hiddenBuffer) hiddenBuffer.parts.push(' ');
  };

  for (const tok of tokens) {
    if (tok.t === 'title') {
      if (!page.title) page.title = normalise(decodeEntities(tok.text));
      continue;
    }
    if (tok.t === 'script') {
      const type = String(tok.attrs.type || '').toLowerCase();
      if (type === 'application/ld+json') {
        try {
          page.jsonld.push(JSON.parse(tok.text));
        } catch (err) {
          page.jsonldErrors.push(`${err.message} in: ${normalise(tok.text).slice(0, 80)}`);
        }
      }
      continue;
    }
    if (tok.t === 'start') {
      const { name, attrs } = tok;
      if (name === 'meta') {
        const key = (attrs.name || attrs.property || '').toLowerCase();
        if (key) page.metas[key] = normalise(attrs.content || '');
        if (key === 'robots' && /noindex/i.test(attrs.content || '')) page.noindex = true;
      }
      if (name === 'br' || (!INLINE.has(name) && !VOID.has(name))) space();
      const hide = hiding(attrs);
      const parent = stack[stack.length - 1];
      const frame = {
        name,
        gone: hide.gone || (parent ? parent.gone : false),
        clipped: hide.clipped || (parent ? parent.clipped : false),
        decorative: attrs['aria-hidden'] === 'true' || (parent ? parent.decorative : false),
        isMain: name === 'main',
        isH1: name === 'h1',
        isNav: name === 'nav' && /breadcrumb/i.test(attrs['aria-label'] || ''),
        isHiddenRoot: false,
      };
      if (frame.isMain) {
        mainDepth += 1;
        sawMain = true;
      }
      if (frame.isH1) h1Buffer = [];
      if (frame.isNav) navBuffer = [];
      if (frame.clipped && !(parent && parent.clipped) && !frame.decorative && mainDepth > 0) {
        frame.isHiddenRoot = true;
        hiddenBuffer = { parts: [] };
      }
      if (!VOID.has(name)) stack.push(frame);
      continue;
    }
    if (tok.t === 'end') {
      if (tok.synthetic) continue;
      let at = stack.length - 1;
      while (at >= 0 && stack[at].name !== tok.name) at -= 1;
      if (at < 0) continue;
      while (stack.length > at) {
        const frame = stack.pop();
        if (!INLINE.has(frame.name)) space();
        if (frame.isMain) mainDepth -= 1;
        if (frame.isH1 && h1Buffer) {
          page.h1s.push(normalise(decodeEntities(h1Buffer.join(''))));
          h1Buffer = null;
        }
        if (frame.isNav && navBuffer) {
          page.breadcrumbTexts.push(normalise(decodeEntities(navBuffer.join(''))));
          navBuffer = null;
        }
        if (frame.isHiddenRoot && hiddenBuffer) {
          const text = normalise(decodeEntities(hiddenBuffer.parts.join('')));
          if (text.length >= 3) page.hiddenInMain.push(text);
          hiddenBuffer = null;
        }
      }
      continue;
    }
    if (tok.t === 'text') {
      const parent = stack[stack.length - 1];
      const text = tok.text;
      block.push(text);
      if (!(parent && parent.gone)) visibleParts.push(text);
      if (h1Buffer) h1Buffer.push(text);
      if (navBuffer) navBuffer.push(text);
      if (hiddenBuffer) hiddenBuffer.parts.push(text);
      const decoded = normalise(decodeEntities(text));
      if (decoded) page.textNodes.push({ text: decoded, gone: Boolean(parent && parent.gone) });
    }
  }
  space();
  page.blocks = page.blocks.filter(Boolean);
  page.hasMain = sawMain;
  page.allText = page.blocks.join(' ');
  page.visibleText = normalise(decodeEntities(visibleParts.join('')));
  return page;
}

// ── JSON-LD helpers ──────────────────────────────────────────────────────────

/** Every object inside a JSON-LD value, however deeply it is nested. */
export function jsonldNodes(value, out = []) {
  if (Array.isArray(value)) value.forEach((v) => jsonldNodes(v, out));
  else if (value && typeof value === 'object') {
    out.push(value);
    Object.values(value).forEach((v) => jsonldNodes(v, out));
  }
  return out;
}

export function typesOf(node) {
  const t = node['@type'];
  if (Array.isArray(t)) return t.map(String);
  return t ? [String(t)] : [];
}

const hasType = (node, ...names) => typesOf(node).some((t) => names.includes(t));
const BUSINESS_ID = /#business$/;
const REVIEW_TYPES = ['Review', 'AggregateRating', 'Rating', 'EmployerAggregateRating', 'CriticReview', 'UserReview'];
const REVIEW_FIELDS = ['aggregateRating', 'review', 'reviews', 'reviewRating', 'ratingValue', 'reviewCount', 'ratingCount', 'bestRating', 'worstRating'];

function isBusinessCopy(node) {
  if (hasType(node, 'LocalBusiness', 'ProfessionalService')) return true;
  const types = typesOf(node);
  const organisation = types.some((t) => ['Organization', 'Corporation', 'Store'].includes(t));
  return organisation && ('address' in node || 'geo' in node || 'telephone' in node);
}

const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December';
const DATE_TEXT = new RegExp(
  `^(?:(?:Published|Updated|Last updated|Posted)\\s*:?\\s*)?(?:\\d{1,2}\\s+(?:${MONTHS})\\s+2026|(?:${MONTHS})\\s+\\d{1,2},?\\s+2026|\\d{4}-\\d{2}-\\d{2})$`,
  'i',
);
const BLOG_PREFIX = '/creative-industry-blog-pretoria';

/** Pages that exist for the framework, not for visitors. */
const FRAMEWORK_PAGES = /^\/(?:_not-found|_global-error|404|500)(?:\/|$)/;

function excerpt(text, at = 0, width = 70) {
  const from = Math.max(0, at - 20);
  return normalise(text.slice(from, from + width));
}

/**
 * Check one page. `mode: 'built'` means the whole page with the root layout (it must carry exactly
 * one LocalBusiness and one WebSite node). `mode: 'fragment'` means only what a page component renders
 * (the layout supplies those nodes and the breadcrumbs, so the page must carry none).
 * `skip` is a list of check codes to leave out. Returns [{ code, message }].
 */
export function checkPage(html, urlPath = '/', { mode = 'built', skip = [] } = {}) {
  const page = parsePage(html, { assumeMain: mode === 'fragment' });
  const out = [];
  const on = (code) => !skip.includes(code);
  const add = (code, message) => {
    if (on(code)) out.push({ code, message });
  };
  const isBlog = urlPath === BLOG_PREFIX || urlPath.startsWith(`${BLOG_PREFIX}/`);
  // A guide page: the MDX guides and the History article. The hub (the route itself) lists guides and is not one.
  const isGuide = isBlog && urlPath !== BLOG_PREFIX && urlPath !== `${BLOG_PREFIX}/` && !FRAMEWORK_PAGES.test(urlPath);

  // JSON-LD
  for (const err of page.jsonldErrors) add('jsonld-invalid', err);
  const nodes = page.jsonld.flatMap((block) => jsonldNodes(block));

  const business = nodes.filter((n) => hasType(n, 'LocalBusiness'));
  if (mode === 'built') {
    if (business.length !== 1) add('localbusiness', `${business.length} LocalBusiness nodes (expected exactly 1)`);
    else if (!BUSINESS_ID.test(String(business[0]['@id'] || ''))) add('localbusiness', 'the LocalBusiness node has no @id ending #business');
    const sites = nodes.filter((n) => hasType(n, 'WebSite'));
    if (sites.length !== 1) add('localbusiness', `${sites.length} WebSite nodes (expected exactly 1, from the root layout)`);
  } else if (business.length > 0) {
    add('localbusiness', `the page emits ${business.length} LocalBusiness node(s); point at {"@id": ".../#business"} instead`);
  }
  for (const node of nodes) {
    if (!isBusinessCopy(node)) continue;
    const isTheBusiness = BUSINESS_ID.test(String(node['@id'] || ''));
    if (isTheBusiness) continue;
    if (hasType(node, 'LocalBusiness')) continue; // counted above
    add('business-copy', `a ${typesOf(node).join('/')} node repeats the studio's details (address, phone or map pin); reference the #business @id instead`);
  }

  const reviewNodes = nodes.filter((n) => typesOf(n).some((t) => REVIEW_TYPES.includes(t)) || REVIEW_FIELDS.some((f) => f in n));
  if (reviewNodes.length > 0) {
    const names = [...new Set(reviewNodes.flatMap((n) => [...typesOf(n), ...REVIEW_FIELDS.filter((f) => f in n)]))];
    add('review-markup', `Review or rating markup is not allowed for the studio's own reviews (${names.join(', ')})`);
  }

  const faqNodes = nodes.filter((n) => hasType(n, 'FAQPage'));
  if (faqNodes.length > 1) add('faq-count', `${faqNodes.length} FAQPage nodes (build one, from the array the page shows)`);
  const visible = page.visibleText;
  // A schema string is plain text or HTML. It is on the page if either reading of it is.
  const shown = (text) => {
    const plain = normalise(text);
    const html = htmlToText(text);
    return plain.length > 0 && (visible.includes(plain) || visible.includes(html));
  };
  const missing = [];
  for (const faq of faqNodes) {
    const entities = Array.isArray(faq.mainEntity) ? faq.mainEntity : faq.mainEntity ? [faq.mainEntity] : [];
    for (const q of entities) {
      const name = String(q?.name ?? '');
      const answer = String(q?.acceptedAnswer?.text ?? '');
      const label = (normalise(name) || '(empty)').slice(0, 60);
      if (!shown(name)) missing.push(`question "${label}"`);
      else if (!shown(answer)) missing.push(`answer to "${label}"`);
    }
  }
  if (missing.length > 0) {
    const shown = missing.slice(0, 3).join('; ');
    add('faq-missing', `${missing.length} FAQPage item(s) are not in the visible text: ${shown}${missing.length > 3 ? '; ...' : ''}`);
  }

  // A guide is an article with an author and honest dates, and it carries its visible FAQ (3 to 5 questions) as markup.
  // `publishedDay` is read from the page's own Article node, so the date rule below needs no list of guides.
  let publishedDay = '';
  if (isGuide) {
    const articles = nodes.filter((n) => hasType(n, 'Article', 'BlogPosting', 'NewsArticle'));
    if (articles.length !== 1) {
      add('blog-article', `${articles.length} Article nodes on a guide (expected exactly 1)`);
    } else {
      const article = articles[0];
      const lacking = ['author', 'datePublished', 'dateModified'].filter((key) => !article[key]);
      if (lacking.length > 0) add('blog-article', `the Article node has no ${lacking.join(', ')}`);
      publishedDay = String(article.datePublished ?? '').slice(0, 10);
    }
    if (faqNodes.length === 0) {
      add('blog-faq', `a guide with no FAQPage node (docs/ARTICLE-TEMPLATE.md: a visible FAQ of ${GUIDE_FAQ_MIN} to ${GUIDE_FAQ_MAX} questions)`);
    } else if (faqNodes.length === 1) {
      const questions = Array.isArray(faqNodes[0].mainEntity) ? faqNodes[0].mainEntity.length : faqNodes[0].mainEntity ? 1 : 0;
      if (questions < GUIDE_FAQ_MIN || questions > GUIDE_FAQ_MAX) {
        add('blog-faq', `the FAQPage holds ${questions} question(s) (a guide's FAQ has ${GUIDE_FAQ_MIN} to ${GUIDE_FAQ_MAX})`);
      }
    }
  }

  for (const node of nodes) {
    if (!('datePublished' in node) && !('dateModified' in node)) continue;
    const published = node.datePublished === undefined ? null : Date.parse(node.datePublished);
    const modified = node.dateModified === undefined ? null : Date.parse(node.dateModified);
    if ((published !== null && Number.isNaN(published)) || (modified !== null && Number.isNaN(modified))) {
      add('date-order', `unreadable date (datePublished ${node.datePublished}, dateModified ${node.dateModified})`);
    } else if (published !== null && modified !== null && modified < published) {
      add('date-order', `dateModified ${node.dateModified} is earlier than datePublished ${node.datePublished}`);
    }
  }

  const lists = nodes.filter((n) => hasType(n, 'BreadcrumbList'));
  const trailCount = page.breadcrumbTexts.length;
  if (mode === 'built') {
    if (lists.length > 1) add('breadcrumb-duplicate', `${lists.length} BreadcrumbList nodes (the root layout supplies the one)`);
    if (trailCount > 1) add('breadcrumb-duplicate', `${trailCount} visible breadcrumb trails (the root layout supplies the one)`);
    // A URL that matches no page has nothing to trail back from. If the layout stops recognising the
    // framework's 404 render (a renamed segment in a Next upgrade), a trail and a BreadcrumbList return
    // on every 404 and nothing else fails.
    if (FRAMEWORK_PAGES.test(urlPath)) {
      if (lists.length > 0) add('breadcrumb-on-404', `${lists.length} BreadcrumbList node(s) on a page that matches no route (showsBreadcrumb in src/lib/schema.ts)`);
      if (trailCount > 0) add('breadcrumb-on-404', `${trailCount} visible breadcrumb trail(s) on a page that matches no route (showsBreadcrumb in src/lib/schema.ts)`);
    }
  } else {
    if (lists.length > 0) add('breadcrumb-duplicate', 'the page emits its own BreadcrumbList; the root layout supplies it');
    if (trailCount > 0) add('breadcrumb-duplicate', 'the page renders its own breadcrumb trail; the root layout supplies it');
  }

  // Hidden text (rule 10) and headings
  if (page.hiddenInMain.length > 0) {
    add('hidden-text', `${page.hiddenInMain.length} block(s) of text in <main> sit inside opacity:0 or max-height:0 (first: "${page.hiddenInMain[0].slice(0, 60)}")`);
  }
  if (page.h1s.length !== 1) add('h1-count', `${page.h1s.length} <h1> elements (expected exactly 1)`);

  // The year (rule 3, D3): title, description, headings, breadcrumbs, then the visible text
  const headFields = {
    title: page.title,
    description: page.metas.description || '',
    'og:title': page.metas['og:title'] || '',
    'og:description': page.metas['og:description'] || '',
    'twitter:title': page.metas['twitter:title'] || '',
  };
  for (const [field, value] of Object.entries(headFields)) {
    if (YEAR_2026.test(value)) add('year-2026', `${field} says 2026: "${value.slice(0, 80)}"`);
  }
  for (const h1 of page.h1s) if (YEAR_2026.test(h1)) add('year-2026', `H1 says 2026: "${h1.slice(0, 80)}"`);
  for (const crumb of page.breadcrumbTexts) if (YEAR_2026.test(crumb)) add('year-2026', `breadcrumb says 2026: "${crumb.slice(0, 80)}"`);
  for (const list of lists) {
    for (const item of Array.isArray(list.itemListElement) ? list.itemListElement : []) {
      if (YEAR_2026.test(String(item?.name ?? ''))) add('year-2026', `BreadcrumbList name says 2026: "${item.name}"`);
    }
  }
  const shownYear = [];
  const alreadyReported = [...page.h1s, ...page.breadcrumbTexts].filter((t) => YEAR_2026.test(t));
  for (const node of page.textNodes) {
    if (!YEAR_2026.test(node.text)) continue;
    if (node.text.includes('\u{a9}')) continue; // the footer's copyright line carries the build year
    if (isBlog && DATE_TEXT.test(node.text)) {
      // D3: blog posts keep the dates they show, except a guide first published from 2026-12-01
      if (hidesDate(publishedDay)) add('blog-date', `a guide first published ${publishedDay} prints a date (D3: new guides show none while it would read 2026): "${excerpt(node.text)}"`);
      continue;
    }
    if (alreadyReported.some((t) => t.includes(node.text))) continue; // said once, as the H1 or the breadcrumb
    shownYear.push(node.text);
  }
  if (shownYear.length > 0) add('year-2026', `visible text says 2026: "${excerpt(shownYear[0], shownYear[0].search(YEAR_2026))}"`);

  // Claims and hype in the text (the source suite checks the files; this checks what was built)
  const copyBlocks = [page.title, page.metas.description || '', page.metas['og:description'] || '', ...page.blocks].filter(Boolean);
  const vatExempt = urlPath === '/legal-terms-pretoria';
  const seen = new Set();
  for (const text of copyBlocks) {
    if (on('claim')) {
      for (const hit of claimHits(text, { skip: vatExempt ? ['vat'] : [] })) {
        const rule = CLAIM_RULES.find((r) => r.id === hit.rule);
        const line = `${rule.label}: "${normalise(String(hit.match)).slice(0, 90)}"`;
        if (!seen.has(line)) {
          seen.add(line);
          add('claim', line);
        }
      }
    }
    if (on('hype')) {
      for (const hit of hypeHits(text)) {
        const line = `hype word "${hit.rule}": "${hit.match}"`;
        if (!seen.has(line)) {
          seen.add(line);
          add('hype', line);
        }
      }
    }
  }

  return out;
}

// ── running over a build ─────────────────────────────────────────────────────

function* htmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

/** .next/server/app/pricing/x.html is /pricing/x; index.html is /. */
export function urlForFile(root, file) {
  const rel = path.relative(root, file).split(path.sep).join('/').replace(/\.html$/, '');
  if (rel === 'index') return '/';
  return `/${rel.replace(/\/index$/, '')}`;
}

/**
 * A route file that only calls redirect() builds to Next's error shell with the redirect in its payload. A
 * visitor never receives it, because next.config.js redirects the address first (gate_redirects and the
 * redirect tests cover that), so there is no page here to check.
 */
const REDIRECT_STUB = /<html id="__next_error__"[\s\S]*NEXT_REDIRECT;/;

export function checkBuild(root, { ignore = [], only = '' } = {}) {
  const results = [];
  let pages = 0;
  for (const file of htmlFiles(root)) {
    const url = urlForFile(root, file);
    if (only && !url.startsWith(only)) continue;
    const html = fs.readFileSync(file, 'utf8');
    if (REDIRECT_STUB.test(html)) continue;
    pages += 1;
    const skip = [...ignore];
    if (FRAMEWORK_PAGES.test(url)) skip.push('h1-count', 'faq-missing');
    for (const v of checkPage(html, url, { mode: 'built', skip })) results.push({ url, ...v });
  }
  return { pages, results };
}

function main(argv) {
  const flags = argv.filter((a) => a.startsWith('--'));
  const positional = argv.filter((a) => !a.startsWith('--'));
  const flag = (name) => flags.find((f) => f.startsWith(`--${name}=`))?.slice(name.length + 3);
  const root = path.resolve(positional[0] || path.join(REPO, '.next/server/app'));
  const ignore = (flag('ignore') || '').split(',').map((s) => s.trim()).filter(Boolean);
  const quiet = flags.includes('--quiet');

  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    console.error(`No built HTML at ${root}. Run \`next build\` first (this script never builds).`);
    return 2;
  }
  const { pages, results } = checkBuild(root, { ignore, only: flag('only') || '' });
  if (pages === 0) {
    console.error(`No .html files under ${root}. Run \`next build\` first.`);
    return 2;
  }
  if (!quiet) for (const v of results) console.log(`${v.url}  [${v.code}]  ${v.message}`);
  const bad = new Set(results.map((v) => v.url)).size;
  console.log(`${results.length} violation(s) on ${bad} of ${pages} page(s)`);
  return results.length === 0 ? 0 : 1;
}

/** True when this file was started from the command line, not imported (by the tests, for example). */
function isMain() {
  if (!process.argv[1]) return false;
  try {
    return fs.realpathSync.native(fileURLToPath(import.meta.url)) === fs.realpathSync.native(path.resolve(process.argv[1]));
  } catch {
    return import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
  }
}

if (isMain()) process.exitCode = main(process.argv.slice(2));
