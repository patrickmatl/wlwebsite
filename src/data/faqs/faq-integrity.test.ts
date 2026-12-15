/**
 * FAQ, pricing hub, legal and service-area pages (work item W14).
 *
 * What this protects:
 *  - the FAQ on a page and its FAQPage JSON-LD come from one array, so no
 *    question exists only in the markup (hidden-text history), and the answers
 *    are open on the page, not collapsed;
 *  - the seven niche price pages stay at 4 to 6 specific questions, with none
 *    repeated across pages and none of the claims the catalogue does not make;
 *  - no editable-file, file-format or software wording outside a package card
 *    (hard rule 7 and D2), and no catalogue line said more than twice on a page;
 *  - every rand amount in an answer is a catalogue price, and a "from" price
 *    keeps its "from";
 *  - the plain-language terms summary is the quote terms in src/data/terms.ts,
 *    word for word, and the terms page says the same about revisions;
 *  - the cookie and privacy pages claim only what the code does;
 *  - the service-areas coverage wording, the area cards, and the hub's links.
 *
 * Run it with:  npx tsx --test src/data/faqs/faq-integrity.test.ts
 *
 * npm test runs this file too (the test script globs src/data/faqs/*.test.ts).
 */
import { describe, test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { FAQItem } from './types';
import { ALL_ITEMS, findPriceItem, STANDARD_INCLUSIONS } from '@/data/pricing';
import { AREA_PAGES } from '@/data/area-pages';
import { QUOTE_TERMS } from '@/data/terms';
import FaqSection, { faqJsonLd } from '@/components/FaqSection';
import { generateFAQSchema } from '@/lib/schema';
import { TERM_CLAUSES, clause, clauses } from './terms-clauses';
import { TERMS_SUMMARY, TERMS_SUMMARY_INTRO } from './legal-terms';
import { PRICING_HUB_FAQS } from './pricing-hub';
import { SERVICE_AREAS_FAQS, IN_PERSON_LABEL, AREA_CARD_COPY, areaCardCopy } from './service-areas';
import { EVENT_BRANDING_FAQS, EVENT_BRANDING_META_DESCRIPTION, EVENT_BRANDING_PACKAGES } from './pricing-event-branding';
import { INFOGRAPHIC_FAQS, INFOGRAPHIC_META_DESCRIPTION, INFOGRAPHIC_PACKAGES } from './pricing-infographic';
import { INTERACTIVE_PDF_FAQS, INTERACTIVE_PDF_META_DESCRIPTION, INTERACTIVE_PDF_PACKAGES } from './pricing-interactive-pdf';
import { INTERNAL_COMMS_FAQS, INTERNAL_COMMS_META_DESCRIPTION, INTERNAL_COMMS_PACKAGES } from './pricing-internal-comms';
import { INVESTOR_RELATIONS_FAQS, INVESTOR_RELATIONS_META_DESCRIPTION, INVESTOR_RELATIONS_PACKAGES } from './pricing-investor-relations';
import { PRESENTATION_FAQS, PRESENTATION_META_DESCRIPTION, PRESENTATION_PACKAGES } from './pricing-presentation';
import { ESG_REPORT_FAQS, ESG_REPORT_META_DESCRIPTION, ESG_REPORT_PACKAGES } from './pricing-esg-report';

// The pages use Next's automatic JSX runtime. tsx compiles them with the classic
// one (the tsconfig says "preserve"), which needs React in scope.
Object.assign(globalThis, { React });

const ROOT = process.cwd();

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */

const unescapeHtml = (s: string) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');

const collapse = (s: string) => s.replace(/\s+/g, ' ').trim();

/** What a visitor can read: scripts and styles removed, tags removed, entities decoded. */
function visibleText(html: string): string {
  return collapse(
    unescapeHtml(
      html
        .replace(/<script[\s\S]*?<\/script>/g, ' ')
        .replace(/<style[\s\S]*?<\/style>/g, ' ')
        .replace(/<[^>]+>/g, ' '),
    ),
  );
}

function headingTexts(html: string, tag: string): string[] {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g');
  return [...html.matchAll(re)].map((m) => collapse(unescapeHtml(m[1].replace(/<[^>]+>/g, ' '))));
}

function jsonLdNodes(html: string): Array<Record<string, unknown>> {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (m) => JSON.parse(m[1]) as Record<string, unknown>,
  );
}

function faqPages(html: string) {
  return jsonLdNodes(html).filter((n) => n['@type'] === 'FAQPage') as Array<{
    mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
  }>;
}

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

// Rand amounts in the formats the site uses (same pattern as guards.test.ts).
const RAND = /(?<![A-Za-z0-9])R\s?(\d{1,3}(?:[ ,\u00a0\u202f]\d{3})+|\d{3,})(?:\.\d{2})?(?!\d)/g;
const amountsIn = (s: string) => [...s.matchAll(RAND)].map((m) => Number(m[1].replace(/[^\d]/g, '')));
const CATALOGUE_AMOUNTS = new Set(ALL_ITEMS.map((i) => i.amount).filter((a): a is number => a !== null));

/** Claims the owner decisions and hard rules rule out. */
const BANNED: Array<[RegExp, string]> = [
  [/unlimited/i, 'an "unlimited" claim (D5)'],
  [/24\s*\/\s*7/, 'a 24/7 claim (D5)'],
  [/free (consultation|support|quote)/i, 'free consultation or support (D5, D11)'],
  [/\bVAT\b/, 'a VAT statement (D11)'],
  [/no (extra |additional )?travel (charge|cost)/i, 'a travel promise (rule 4)'],
  [/internationally|international (clients|audiences|teams)/i, 'an international claim (rule 4)'],
  [/payment methods?|\bEFT\b|credit card/i, 'a payment-method claim'],
  [/discount/i, 'a discount claim'],
  [/\bNDAs?\b|non-disclosure/i, 'an NDA claim'],
  [/government|public[- ]sector/i, 'public-sector experience (rule 5)'],
  [/translat|locali[sz]/i, 'a translation claim'],
  [/\bcompliant\b|compliance|\bGRI\b|\bJSE\b|\bSENS\b/i, 'a compliance claim (rule 7)'],
  [/Figma|Photoshop|Adobe|\bPSD\b|Illustrator|InDesign|Canva/i, 'a software brand name (D2)'],
  [/turnaround|within \d+ (working )?(days|hours|weeks)|\b\d+\s*[–-]\s*\d+ days\b/i, 'a turnaround claim (D5)'],
  [/guarantee/i, 'a guarantee (rule 5)'],
  [/\b2026\b/, '2026 in visible copy (rule 3)'],
  [
    /\b(elevate|seamless|leverage|cutting-edge|world-class|unlock|tailored|bespoke|passionate|holistic|dynamic|vibrant|robust|game-changing)\b/i,
    'a hype word',
  ],
  [/in today.s|look no further/i, 'a hype phrase'],
  [/\bAbsolutely\b/, 'a chatbot opener'],
  [
    /usually in that order|from the first slide to the last|far easier to use than|reads correctly without explanation|trace it back to its source|a clear hierarchy, short blocks/i,
    'a generic sentence that fits any agency page',
  ],
];

function bannedIn(text: string): string[] {
  return BANNED.filter(([re]) => re.test(text)).map(([, why]) => why);
}

/**
 * Editable-file and file-format wording. Hard rule 7 allows no editable-file
 * promise except the STANDARD_INCLUSIONS wording, and D2 allows no software
 * names. Owner decision D12 lets a package card show the catalogue "includes"
 * lines, and a few of them say "Editable ..." or name Keynote and Google Slides,
 * so on a page this is checked with the package cards taken out (withoutCards).
 */
const FILE_PROMISE = /editable|\bKeynote\b|Google Slides|\bPPTX\b/i;
const filePromiseIn = (text: string) => (FILE_PROMISE.test(text) ? ['editable-file or file-format wording (rule 7, D2)'] : []);

/** US spellings that crept into copy in the past. These pages use South African English. */
const US_SPELLING =
  /\b(analyz|organiz|anonymiz|customiz|authoriz|recogniz|summariz|minimiz|optimiz|utiliz|prioritiz|standardiz|visualiz|personaliz)\w*|\bfulfill\b|\bbehavior\w*/i;
const usSpellingIn = (text: string) => {
  const found = US_SPELLING.exec(text)?.[0];
  return found ? [`the US spelling "${found}"`] : [];
};

/** The page text with each package card's name and "includes" lines taken out. */
function withoutCards(text: string, packages: ReadonlyArray<{ name: string; features: readonly string[] }>): string {
  let out = text;
  for (const pkg of packages) {
    for (const part of [pkg.name, ...pkg.features]) out = out.split(collapse(part)).join(' ');
  }
  return collapse(out);
}

/** How many times `needle` appears in `text`, ignoring case. */
const occurrences = (text: string, needle: string) => text.toLowerCase().split(needle.toLowerCase()).length - 1;

/** The first match of `pattern` in a catalogue item's name, includes or notes. */
function catalogueSays(id: string, pattern: RegExp): boolean {
  const item = findPriceItem(id);
  assert.ok(item, `pricing.ts has no item "${id}"`);
  return [item.name, ...item.includes, item.notes ?? ''].some((s) => pattern.test(s));
}

/* ------------------------------------------------------------------ */
/* The FAQ sets                                                         */
/* ------------------------------------------------------------------ */

interface FaqSet {
  name: string;
  faqs: FAQItem[];
  min: number;
  max: number;
  /** Where the page that renders it lives. */
  page: string;
  /** Rendered with the always-open list instead of the accordion. */
  list?: boolean;
}

// A7 4.4 asks for 4 to 6 questions on a page. A question that only repeated a package card was
// cut rather than replaced with filler, so a niche page may hold 4.
interface NicheSet extends FaqSet {
  packages: ReadonlyArray<{ id: string; name: string; features: readonly string[] }>;
}

const NICHE: NicheSet[] = [
  { name: 'event branding', faqs: EVENT_BRANDING_FAQS, packages: EVENT_BRANDING_PACKAGES, min: 4, max: 6, page: '@/app/pricing/event-branding-design-pretoria/page' },
  { name: 'infographic', faqs: INFOGRAPHIC_FAQS, packages: INFOGRAPHIC_PACKAGES, min: 4, max: 6, page: '@/app/pricing/infographic-data-visualization-design-pretoria/page' },
  { name: 'interactive PDF', faqs: INTERACTIVE_PDF_FAQS, packages: INTERACTIVE_PDF_PACKAGES, min: 4, max: 6, page: '@/app/pricing/interactive-digital-publication-interactive-pdf-design-pretoria/page' },
  { name: 'internal communications', faqs: INTERNAL_COMMS_FAQS, packages: INTERNAL_COMMS_PACKAGES, min: 4, max: 6, page: '@/app/pricing/internal-communications-design-pretoria/page' },
  { name: 'investor relations', faqs: INVESTOR_RELATIONS_FAQS, packages: INVESTOR_RELATIONS_PACKAGES, min: 4, max: 6, page: '@/app/pricing/investor-relations-material-design-services-pretoria/page' },
  { name: 'presentation', faqs: PRESENTATION_FAQS, packages: PRESENTATION_PACKAGES, min: 4, max: 6, page: '@/app/pricing/presentation-design-services-pretoria/page' },
  { name: 'ESG report', faqs: ESG_REPORT_FAQS, packages: ESG_REPORT_PACKAGES, min: 4, max: 6, page: '@/app/pricing/sustainability-esg-report-design-services-pretoria/page' },
];

const OTHER: FaqSet[] = [
  { name: 'pricing hub', faqs: PRICING_HUB_FAQS, min: 5, max: 6, page: '@/app/pricing/page' },
  { name: 'service areas', faqs: SERVICE_AREAS_FAQS, min: 5, max: 6, page: '@/app/service-areas-pretoria/page' },
  { name: 'terms summary', faqs: TERMS_SUMMARY, min: 3, max: 5, page: '@/app/legal-terms-pretoria/page', list: true },
];

const ALL_SETS: FaqSet[] = [...NICHE, ...OTHER];

const PAGE_LOADERS: Record<string, () => Promise<{ default: unknown }>> = {
  '@/app/pricing/event-branding-design-pretoria/page': () => import('@/app/pricing/event-branding-design-pretoria/page'),
  '@/app/pricing/infographic-data-visualization-design-pretoria/page': () => import('@/app/pricing/infographic-data-visualization-design-pretoria/page'),
  '@/app/pricing/interactive-digital-publication-interactive-pdf-design-pretoria/page': () => import('@/app/pricing/interactive-digital-publication-interactive-pdf-design-pretoria/page'),
  '@/app/pricing/internal-communications-design-pretoria/page': () => import('@/app/pricing/internal-communications-design-pretoria/page'),
  '@/app/pricing/investor-relations-material-design-services-pretoria/page': () => import('@/app/pricing/investor-relations-material-design-services-pretoria/page'),
  '@/app/pricing/presentation-design-services-pretoria/page': () => import('@/app/pricing/presentation-design-services-pretoria/page'),
  '@/app/pricing/sustainability-esg-report-design-services-pretoria/page': () => import('@/app/pricing/sustainability-esg-report-design-services-pretoria/page'),
  '@/app/pricing/page': () => import('@/app/pricing/page'),
  '@/app/service-areas-pretoria/page': () => import('@/app/service-areas-pretoria/page'),
  '@/app/legal-terms-pretoria/page': () => import('@/app/legal-terms-pretoria/page'),
  '@/app/data-protection-policy-pretoria/page': () => import('@/app/data-protection-policy-pretoria/page'),
  '@/app/website-cookie-guidelines-pretoria/page': () => import('@/app/website-cookie-guidelines-pretoria/page'),
};

const PAGE_FILES: Record<string, string> = Object.fromEntries(
  Object.keys(PAGE_LOADERS).map((key) => [key, `src/${key.replace('@/', '')}.tsx`]),
);

const rendered = new Map<string, string>();

async function renderPage(key: string): Promise<string> {
  const cached = rendered.get(key);
  if (cached) return cached;
  const mod = await PAGE_LOADERS[key]();
  const html = renderToStaticMarkup(React.createElement(mod.default as React.ComponentType));
  rendered.set(key, html);
  return html;
}

const readSource = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

/** Source without comments, so a comment that explains a rule does not trip a check for it. */
const readCode = (rel: string) =>
  readSource(rel)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');

/* ------------------------------------------------------------------ */
/* FAQ data                                                             */
/* ------------------------------------------------------------------ */

describe('FAQ data', () => {
  for (const set of ALL_SETS) {
    describe(set.name, () => {
      test(`has ${set.min} to ${set.max} questions`, () => {
        assert.ok(
          set.faqs.length >= set.min && set.faqs.length <= set.max,
          `${set.name} has ${set.faqs.length} questions, expected ${set.min} to ${set.max}`,
        );
      });

      test('every question is a question and every answer is short plain text', () => {
        for (const faq of set.faqs) {
          assert.match(faq.question, /\?$/, `"${faq.question}" does not end in a question mark`);
          assert.ok(faq.answer.trim().length > 0, `"${faq.question}" has no answer`);
          assert.ok(!/<[a-z/][^>]*>/i.test(faq.answer + faq.question), `"${faq.question}" contains markup`);
          assert.ok(!/undefined|NaN|\[object/.test(faq.answer), `"${faq.question}" printed a broken value`);
          assert.ok(words(faq.answer) <= 120, `"${faq.question}" runs to ${words(faq.answer)} words, keep it under 120`);
        }
      });

      test('no claim the catalogue, the terms or the rules do not allow', () => {
        for (const faq of set.faqs) {
          const text = `${faq.question} ${faq.answer}`;
          const hits = [...bannedIn(text), ...usSpellingIn(text)];
          assert.deepEqual(hits, [], `"${faq.question}" contains ${hits.join(', ')}`);
        }
      });

      // Owner decision D12 puts the catalogue "includes" lines on the package cards. An answer
      // that repeats an editable-file promise or a file format would also go into the FAQPage
      // JSON-LD, where answer engines quote it, so no answer may say it.
      test('no editable-file promise, file format or software name in a question or an answer', () => {
        for (const faq of set.faqs) {
          const hits = filePromiseIn(`${faq.question} ${faq.answer}`);
          assert.deepEqual(hits, [], `"${faq.question}" contains ${hits.join(', ')}`);
        }
      });

      test('every rand amount is a catalogue price, and "from" stays "from"', () => {
        for (const faq of set.faqs) {
          const text = `${faq.question} ${faq.answer}`;
          for (const amount of amountsIn(text)) {
            assert.ok(CATALOGUE_AMOUNTS.has(amount), `"${faq.question}" shows R${amount}, which is not in pricing.ts`);
          }
          // An amount written after "from" must be a catalogue "from" price.
          for (const m of text.matchAll(/\bfrom R\s?(\d{1,3}(?:[ ,\u00a0\u202f]\d{3})+|\d{3,})/gi)) {
            const amount = Number(m[1].replace(/[^\d]/g, ''));
            const fromItem = ALL_ITEMS.some((i) => i.amount === amount && i.unit === 'from');
            assert.ok(fromItem, `"${faq.question}" says "from R${amount}" but no catalogue "from" price is R${amount}`);
          }
        }
      });
    });
  }

  test('no question is repeated anywhere, so no page carries a template question', () => {
    const seen = new Map<string, string>();
    for (const set of ALL_SETS) {
      for (const faq of set.faqs) {
        const key = faq.question.trim().toLowerCase();
        const where = seen.get(key);
        assert.equal(where, undefined, `"${faq.question}" is on both ${where} and ${set.name}`);
        seen.set(key, set.name);
      }
    }
  });

  test('no answer is repeated between the niche pages', () => {
    const seen = new Map<string, string>();
    for (const set of NICHE) {
      for (const faq of set.faqs) {
        const key = collapse(faq.answer).toLowerCase();
        const where = seen.get(key);
        assert.equal(where, undefined, `the answer to "${faq.question}" is also on ${where}`);
        seen.set(key, set.name);
      }
    }
  });

  test('meta descriptions come from the catalogue, name the service and stay short', () => {
    const metas: Array<[string, string]> = [
      ['event branding', EVENT_BRANDING_META_DESCRIPTION],
      ['infographic', INFOGRAPHIC_META_DESCRIPTION],
      ['interactive PDF', INTERACTIVE_PDF_META_DESCRIPTION],
      ['internal communications', INTERNAL_COMMS_META_DESCRIPTION],
      ['investor relations', INVESTOR_RELATIONS_META_DESCRIPTION],
      ['presentation', PRESENTATION_META_DESCRIPTION],
      ['ESG report', ESG_REPORT_META_DESCRIPTION],
    ];
    for (const [name, meta] of metas) {
      // 160 characters is about where a search result cuts a description off.
      assert.ok(meta.length <= 160, `${name} description is ${meta.length} characters, keep it to 160`);
      assert.ok(meta.includes('Pretoria'), `${name} description does not say where the studio is`);
      assert.deepEqual(bannedIn(meta), [], `${name} description contains a banned claim`);
      assert.deepEqual(filePromiseIn(meta), [], `${name} description makes an editable-file promise`);
      for (const amount of amountsIn(meta)) {
        assert.ok(CATALOGUE_AMOUNTS.has(amount), `${name} description shows R${amount}, which is not in pricing.ts`);
      }
    }
  });

  test('package cards are the catalogue items, with their includes unchanged', () => {
    const packageSets = [
      EVENT_BRANDING_PACKAGES, INFOGRAPHIC_PACKAGES, INTERACTIVE_PDF_PACKAGES, INTERNAL_COMMS_PACKAGES,
      INVESTOR_RELATIONS_PACKAGES, PRESENTATION_PACKAGES, ESG_REPORT_PACKAGES,
    ];
    for (const pkgs of packageSets) {
      assert.ok(pkgs.length === 3 || pkgs.length === 4, 'a price page shows three or four packages');
      for (const pkg of pkgs) {
        const item = findPriceItem(pkg.id);
        assert.ok(item, `package ${pkg.id} is not in pricing.ts`);
        // OWNER-DECISIONS row 10: a card may leave out lines that name an editable file, a file type or a
        // program (and the "PowerPoint" in a name), and nothing else.
        const unprinted = /editable|pptx|keynote|google slides|powerpoint/i;
        assert.equal(pkg.name, item.name.replace(/^PowerPoint p/, 'P'));
        assert.deepEqual(pkg.features.filter((l) => !unprinted.test(l)), item.includes.filter((l) => !unprinted.test(l)));
        assert.ok(pkg.features.every((l) => item.includes.includes(l)), `${pkg.id} prints a line the catalogue does not carry`);
        assert.ok(pkg.features.length > 0, `${pkg.id} lists nothing it includes`);
        assert.ok(!/unlimited|all final files included/i.test(pkg.features.join(' ')), `${pkg.id} carries an old claim`);
        assert.equal(
          pkg.price.startsWith('From '),
          item.unit === 'from',
          `${pkg.id}: a "from" price must read "From", and a fixed price must not`,
        );
      }
    }
  });

  test('copy that quotes the catalogue is backed by it (update the copy if pricing.ts changes)', () => {
    // [item id, what the copy says about it]. If pricing.ts changes one of these,
    // the page copy that repeats it needs the same change.
    const backed: Array<[string, RegExp]> = [
      ['event-branding', /event identity and key visual/i],
      ['event-branding', /backdrop, banner, signage and name-badge artwork/i],
      ['event-branding', /programme or invitation design/i],
      ['event-branding-full', /signage, stage and wayfinding artwork/i],
      ['event-branding-premium', /full environmental branding/i],
      ['event-branding-premium', /print-ready artwork/i],
      ['data-visualisation', /charts built from your data/i],
      ['data-visualisation', /one consistent visual system/i],
      ['infographic-storytelling', /up to 12 infographics or data visuals/i],
      ['infographic-storytelling', /advanced animation and interactive options/i],
      ['interactive-pdf-starter', /up to 8 pages/i],
      ['interactive-pdf', /up to 24 pages/i],
      ['interactive-pdf', /working navigation and internal links/i],
      ['interactive-pdf', /clickable contents page and cross-references/i],
      ['interactive-pdf', /file size optimised for email and web/i],
      ['interactive-pdf-enterprise', /extended page count/i],
      ['interactive-pdf-enterprise', /embedded media and forms/i],
      ['interactive-pdf-enterprise', /full interactive navigation/i],
      ['internal-memo', /memo or notice/i],
      ['internal-newsletter', /multi-page staff newsletter/i],
      ['internal-campaign', /posters, screens, email and intranet artwork/i],
      ['investor-relations', /results presentation or investor deck design/i],
      ['investor-relations', /financial charts and data tables styled/i],
      ['ir-shareholder-report', /data visualisation throughout/i],
      ['powerpoint', /custom powerpoint template/i],
      ['powerpoint', /1 final concept/i],
      ['powerpoint', /5 template slides/i],
      ['powerpoint', /additional slides can be added/i],
      ['presentation-professional', /up to 25 custom slides/i],
      ['presentation-professional', /2 revision rounds/i],
      ['presentation-executive', /up to 40 slides/i],
      ['esg-report-basic', /up to 12 pages/i],
      ['esg-report', /up to 24 pages/i],
      ['esg-report', /print-ready artwork plus a screen-optimised PDF/i],
      ['esg-integrated', /print-ready and digital versions/i],
    ];

    const stale = backed.filter(([id, re]) => !catalogueSays(id, re)).map(([id, re]) => `${id}: ${re}`);
    assert.deepEqual(stale, [], 'page copy repeats wording that pricing.ts no longer has');
  });

  test('hub card notes are the catalogue notes', () => {
    const notes: Array<[string, RegExp]> = [
      ['website', /page count and functionality/i],
      ['app-native-mvp', /only after discovery/i],
      ['signage', /varies with the size of the board/i],
      ['banner-ad-set', /Animated HTML5 versions are quoted separately/i],
      ['invitation-suite', /how many pieces the suite needs/i],
      ['merch-artwork', /Additional designs are quoted per design/i],
      ['annual-report', /client supplies final copy and signed-off figures/i],
      ['book-layout', /Minimum 24 pages/i],
      ['magazine-layout', /Minimum 12 pages/i],
      ['google-ads-starter', /Management fee only/i],
      ['google-ads-starter', /advertising spend is paid by the client directly to Google/i],
      ['copywriting', /roughly 400.500 words/i],
      ['transcription', /Poor recordings are quoted separately/i],
      ['custom-hourly', /One-hour minimum, then billed in half-hour steps/i],
      ['custom-hourly', /estimate is agreed before work starts/i],
      ['custom-hourly', /time log supplied with the invoice/i],
      ['bundle-startup', /Basic website \(5 pages\)/i],
      ['bundle-startup', /Social media templates/i],
      ['bundle-startup', /Brand style guide/i],
      ['bundle-startup', /Email signature/i],
      ['photo-product', /up to 15 products/i],
      ['photo-product-business', /up to 25 products/i],
      ['photo-product-premium', /styled and lifestyle set-ups/i],
      ['corporate-video-starter', /1-minute/i],
      ['video-corporate', /full-day two-camera shoot/i],
      ['video-edit-only', /you supply the footage/i],
      ['social-video-pack', /footage you supply/i],
      ['transcription', /speaker labels/i],
      ['copy-editing', /grammar, consistency and tone edit of copy you already have/i],
      ['company-profile', /2 unique options/i],
      ['company-profile', /print-ready files/i],
      ['book-layout', /cover design included/i],
    ];
    const stale = notes.filter(([id, re]) => !catalogueSays(id, re)).map(([id, re]) => `${id}: ${re}`);
    assert.deepEqual(stale, [], 'hub copy repeats wording that pricing.ts no longer has');
  });
});

/* ------------------------------------------------------------------ */
/* FaqSection                                                           */
/* ------------------------------------------------------------------ */

describe('FaqSection', () => {
  const sample: FAQItem[] = [
    { question: 'Is a quote final?', answer: 'Yes, once you accept it.' },
    { question: 'Can I use <b> in an answer?', answer: 'An answer with </script><script>alert(1)</script> inside is still safe.' },
  ];

  test('renders nothing for an empty list, so a page never shows an empty heading', () => {
    assert.equal(renderToStaticMarkup(React.createElement(FaqSection, { heading: 'Questions', faqs: [] })), '');
  });

  for (const variant of ['accordion', 'list'] as const) {
    test(`${variant}: the visible questions, the visible answers and the JSON-LD are one list`, () => {
      const html = renderToStaticMarkup(React.createElement(FaqSection, { heading: 'Questions', faqs: sample, variant }));
      const h2s = headingTexts(html, 'h2');
      assert.deepEqual(h2s, ['Questions']);
      assert.deepEqual(headingTexts(html, 'h3'), sample.map((f) => f.question));

      const text = visibleText(html);
      for (const faq of sample) assert.ok(text.includes(collapse(faq.answer)), `"${faq.question}" has no visible answer`);

      const pages = faqPages(html);
      assert.equal(pages.length, 1, 'exactly one FAQPage node');
      assert.deepEqual(
        pages[0].mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
        sample.map((f) => [f.question, f.answer]),
      );
      assert.ok(!/opacity-0|opacity:\s*0(?![.\d])|max-h-0|display:\s*none/.test(html), 'nothing is hidden');
    });
  }

  test('the JSON-LD cannot close its own script tag', () => {
    const json = faqJsonLd(sample);
    assert.ok(!json.includes('</script>'));
    assert.equal(JSON.parse(json).mainEntity[1].acceptedAnswer.text, sample[1].answer);
  });
});

// Sixteen places put the raw output of generateFAQSchema() into a <script> element (the home page,
// the price pages, the guides and PriceListPage), and only FaqSection wrapped it. So the two safety
// checks are tested on the helper itself: a page that calls it directly gets them too.
describe('generateFAQSchema, called directly', () => {
  const hostile: FAQItem[] = [
    { question: 'Is a quote final?', answer: 'Yes, once you accept it.' },
    { question: 'Can I use <b> in an answer?', answer: 'An answer with </script><script>alert(1)</script> inside is still safe.' },
  ];

  test('no "<" is left in the string, so an answer cannot close the script tag', () => {
    const json = generateFAQSchema(hostile);
    assert.ok(!json.includes('<'), 'a "<" would let an answer close the tag early');
    assert.ok(!/<\/script/i.test(json));
  });

  test('the text still reads back exactly: the escape is JSON, not a change to the words', () => {
    const parsed = JSON.parse(generateFAQSchema(hostile)) as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    assert.deepEqual(
      parsed.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      hostile.map((f) => [f.question, f.answer]),
    );
  });

  test('injected the way the pages inject it, it stays inside one script element', () => {
    const html = renderToStaticMarkup(
      React.createElement('script', { type: 'application/ld+json', dangerouslySetInnerHTML: { __html: generateFAQSchema(hostile) } }),
    );
    assert.equal((html.match(/<script/g) ?? []).length, 1, 'a second script element opened');
    assert.equal((html.match(/<\/script>/g) ?? []).length, 1, 'the element closed early');
    const pages = faqPages(html);
    assert.equal(pages.length, 1);
    assert.equal(pages[0].mainEntity[1].acceptedAnswer.text, hostile[1].answer);
  });

  test('an empty list throws, so no page can publish an FAQPage with no questions', () => {
    assert.throws(() => generateFAQSchema([]), /the list is empty/);
  });

  test('ordinary text comes out exactly as plain JSON.stringify writes it', () => {
    const plain: FAQItem[] = [{ question: 'Is a quote final?', answer: 'Yes, once you accept it. From R8,980 & up.' }];
    assert.equal(
      generateFAQSchema(plain),
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: 'Is a quote final?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, once you accept it. From R8,980 & up.' } },
        ],
      }),
    );
  });
});

/* ------------------------------------------------------------------ */
/* The pages                                                            */
/* ------------------------------------------------------------------ */

describe('pages render their FAQ from one list', () => {
  for (const set of ALL_SETS) {
    describe(set.name, () => {
      let html = '';
      before(async () => {
        html = await renderPage(set.page);
      });

      test('exactly one FAQPage node, and it matches the visible questions and answers', () => {
        const pages = faqPages(html);
        assert.equal(pages.length, 1, `${set.name} page has ${pages.length} FAQPage nodes`);
        assert.deepEqual(
          pages[0].mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
          set.faqs.map((f) => [f.question, f.answer]),
        );
        const h3 = headingTexts(html, 'h3');
        for (const faq of set.faqs) assert.ok(h3.includes(faq.question), `"${faq.question}" is not a visible heading`);
        const text = visibleText(html);
        for (const faq of set.faqs) assert.ok(text.includes(collapse(faq.answer)), `"${faq.question}" has no visible answer`);
      });

      test('nothing is hidden with zero opacity or zero height', () => {
        assert.ok(!/opacity:\s*0(?![.\d])|opacity-0|max-h-0|display:\s*none/.test(html));
      });

      // This domain has had a hidden-text manual action (A7 4.4): the answers sit open in the page.
      test('the answers are open on the page: no accordion toggle and no inert panel', () => {
        assert.ok(!/aria-expanded|\binert\b|grid-rows-\[0fr\]/.test(html), `${set.name} page collapses its answers`);
      });
    });
  }

  test('the page source has no second FAQ source', () => {
    for (const set of ALL_SETS) {
      const file = PAGE_FILES[set.page];
      assert.ok(!/^\s*['"]use client['"]/.test(readSource(file)), `${file} is a client component again`);
      const src = readCode(file);
      assert.equal((src.match(/<FaqSection/g) ?? []).length, 1, `${file} must render exactly one FaqSection`);
      assert.ok(!/FAQPage|generateFAQSchema|application\/ld\+json/.test(src), `${file} writes its own FAQ schema`);
      assert.ok(!/FAQAccordion/.test(src), `${file} renders its own accordion`);
    }
  });
});

describe('the seven niche price pages', () => {
  for (const set of NICHE) {
    test(`${set.name}: visible copy has none of the old claims`, async () => {
      const text = visibleText(await renderPage(set.page));
      const hits = [...bannedIn(text), ...usSpellingIn(text)];
      assert.deepEqual(hits, [], `${set.name} page shows ${hits.join(', ')}`);
    });

    // Owner decision D12 lets a package card show the catalogue "includes" lines, some of which say
    // "Editable ..." or name Keynote and Google Slides. Nothing else on the page may (rule 7, D2),
    // and the same wording is not in the questions, the answers or the description either.
    test(`${set.name}: editable-file and file-format wording appears on the package cards only`, async () => {
      const text = visibleText(await renderPage(set.page));
      const outsideCards = withoutCards(text, set.packages);
      assert.deepEqual(filePromiseIn(outsideCards), [], `${set.name} page makes a file promise outside its cards`);
    });

    // The sibling graphic design price page follows "Say each point once". A catalogue line is on
    // its package card, and may be repeated once more where a question needs it, but not a third time.
    test(`${set.name}: no catalogue line is said more than twice`, async () => {
      const text = visibleText(await renderPage(set.page));
      for (const pkg of set.packages) {
        for (const line of pkg.features) {
          if (line.length < 24) continue;
          const count = occurrences(text, collapse(line));
          assert.ok(count <= 2, `"${line}" appears ${count} times on the ${set.name} page`);
        }
      }
    });

    test(`${set.name}: the FAQ comes after the page body`, async () => {
      const html = await renderPage(set.page);
      assert.ok(
        html.indexOf('id="faq"') > html.indexOf('aria-label="Service Detail"'),
        `${set.name}: the FAQ sits above the page body`,
      );
    });

    test(`${set.name}: one H1, packages from the catalogue, no hand-typed prices`, async () => {
      const html = await renderPage(set.page);
      assert.equal(headingTexts(html, 'h1').length, 1);
      const text = visibleText(html);
      const shown = amountsIn(text);
      assert.ok(shown.length >= 3, `${set.name} page shows ${shown.length} prices`);
      for (const amount of shown) assert.ok(CATALOGUE_AMOUNTS.has(amount), `R${amount} is not in pricing.ts`);
      const src = readCode(PAGE_FILES[set.page]);
      assert.ok(!/(^|[^A-Za-z0-9])R ?\d{3,}/m.test(src), `${set.name} page types an amount`);
      assert.ok(!/Unlimited|All final files included|\d revision round/.test(src), `${set.name} page carries an old package line`);
    });
  }
});

/* ------------------------------------------------------------------ */
/* Pricing hub                                                          */
/* ------------------------------------------------------------------ */

describe('pricing hub', () => {
  let html = '';
  before(async () => {
    html = await renderPage('@/app/pricing/page');
  });

  const links = () => new Set([...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]));

  test('links every real price page, including the three that were missing', () => {
    const dir = path.join(ROOT, 'src/app/pricing');
    const real = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .filter((name) => {
        const page = path.join(dir, name, 'page.tsx');
        return fs.existsSync(page) && !/redirect\(|permanentRedirect\(/.test(fs.readFileSync(page, 'utf8'));
      });
    assert.ok(real.length >= 29, `found only ${real.length} price pages`);
    const have = links();
    const missing = real.filter((name) => !have.has(`/pricing/${name}`));
    assert.deepEqual(missing, [], 'price pages the hub does not link to');
    for (const slug of [
      'copywriting-services-pretoria-johannesburg',
      'copy-editing-services-pretoria-johannesburg',
      'transcription-services-pretoria-johannesburg',
    ]) {
      assert.ok(have.has(`/pricing/${slug}`), `the hub still misses /pricing/${slug}`);
    }
  });

  test('links the logo and company profile pages and the nine newest service lines', () => {
    const have = links();
    for (const href of [
      '/logo-design-pretoria',
      '/company-profile-design-pretoria',
      '/mobile-app-development-pretoria',
      '/wedding-and-event-invitation-design-pretoria',
      '/signage-design-pretoria',
      '/corporate-gift-and-merchandise-artwork-pretoria',
      '/banner-design-pretoria',
      '/cv-design-pretoria',
      '/book-layout-design-pretoria',
      '/manuscript-editing-and-proofreading-pretoria',
      '/video-editing-services-pretoria',
    ]) {
      assert.ok(have.has(href), `the hub does not link to ${href}`);
      const route = path.join(ROOT, 'src/app', href, 'page.tsx');
      assert.ok(fs.existsSync(route), `${href} is not a real route`);
    }
  });

  test('every price shown is a catalogue price, and the list of what every project includes is verbatim', () => {
    const text = visibleText(html);
    for (const amount of amountsIn(text)) assert.ok(CATALOGUE_AMOUNTS.has(amount), `R${amount} is not in pricing.ts`);
    for (const line of STANDARD_INCLUSIONS) assert.ok(text.includes(collapse(line)), `missing: ${line}`);
    assert.deepEqual(bannedIn(text), []);
    assert.deepEqual(filePromiseIn(text), [], 'the hub makes an editable-file promise');
    assert.deepEqual(usSpellingIn(text), []);
    assert.ok(!/\bVAT\b/.test(text), 'the hub states VAT');
  });

  // A2 anchor policy (3.6): the hub gives the web design pillar one text link, "Web design in Pretoria".
  test('links the web design pillar with the anchor "Web design in Pretoria"', () => {
    const anchors = [...html.matchAll(/<a [^>]*href="\/web-design-pretoria"[^>]*>([\s\S]*?)<\/a>/g)].map((m) =>
      collapse(m[1].replace(/<[^>]+>/g, ' ')),
    );
    assert.deepEqual(anchors, ['Web design in Pretoria']);
  });

  // The six lines are in the box on the page, word for word. The FAQ answer states them too, because the
  // FAQPage markup repeats the answer away from the page, where "the box on this page" would tell an answer
  // engine nothing. D2 allows the wording on a price page. The general FAQ test keeps the answer under 120 words.
  test('the FAQ about what every design price includes states the standard lines itself and is not a pointer', () => {
    const faq = PRICING_HUB_FAQS.find((f) => /included in every design price/i.test(f.question));
    assert.ok(faq, 'the hub FAQ about what every design price includes is gone');
    // The catalogue joins one line with a dash. The answer, like the homepage and About page, prints a colon there.
    for (const line of STANDARD_INCLUSIONS) {
      assert.ok(faq.answer.includes(line.replace(/\s+—\s+/g, ': ')), `the FAQ leaves out: ${line}`);
    }
    assert.ok(!faq.answer.includes('—'), 'a dash is in the answer');
    assert.ok(!/on this page|the box/i.test(faq.answer), 'the answer points at the page instead of answering');
    assert.ok(/Included with every design project/.test(headingTexts(html, 'h2').join(' | ')), 'the box heading is gone');
  });
});

/* ------------------------------------------------------------------ */
/* Terms, privacy and cookie pages                                      */
/* ------------------------------------------------------------------ */

describe('terms summary', () => {
  test('QUOTE_TERMS still splits into numbered clauses', () => {
    assert.ok(TERM_CLAUSES.length >= 10, 'terms.ts lost clauses');
    assert.ok(TERM_CLAUSES.every((c) => c.length > 20 && !/^\d+\)/.test(c)));
    // Joining the clauses back, numbered, gives terms.ts again (apart from cross-references).
    const rebuilt = TERM_CLAUSES.map((c, i) => `${i + 1}) ${c}`).join(' ');
    assert.equal(rebuilt, QUOTE_TERMS.replace(/\s*\(see \d+\)/g, ''));
  });

  test('every summary answer is the clause text from terms.ts, unchanged', () => {
    const expected: Array<[string, string]> = [
      ['What do I pay to start a project?', clause(4)],
      ['Can the price on a quote change?', clauses(1, 2)],
      ['How many rounds of changes are included?', clause(5)],
      ['What happens if I cancel?', clause(6)],
    ];
    assert.deepEqual(
      TERMS_SUMMARY.map((f) => [f.question, f.answer]),
      expected,
    );
    for (const faq of TERMS_SUMMARY) {
      assert.ok(!/\(see \d+\)/.test(faq.answer), 'a cross-reference to a clause number is left in');
      assert.ok(QUOTE_TERMS.includes(faq.answer.split(' ').slice(0, 6).join(' ')), `"${faq.question}" does not start like a clause of terms.ts`);
    }
  });

  test('the summary leaves out VAT (D11) and ownership (rule 7, D2)', () => {
    for (const faq of TERMS_SUMMARY) {
      assert.ok(!/\bVAT\b/i.test(faq.question + faq.answer), `"${faq.question}" mentions VAT`);
      assert.ok(!/assign copyright|own the artwork|native working files/i.test(faq.answer), `"${faq.question}" states ownership`);
    }
  });

  // The summary covers clauses 1, 2, 4, 5 and 6. The numbered sections below it are a separate text,
  // so the intro must not call them "the full terms" or say the answers are the whole of the quote terms.
  test('the intro claims no more than that the answers repeat clauses from the quote terms', () => {
    assert.match(TERMS_SUMMARY_INTRO, /repeat clauses from the terms printed on every quote/);
    assert.ok(!/same wording|word for word|full terms|four answers|follow/i.test(TERMS_SUMMARY_INTRO), TERMS_SUMMARY_INTRO);
  });
});

describe('legal pages', () => {
  // [page, how many numbered sections it has today]. A section may be added, but not lost.
  const LEGAL: Array<[string, number]> = [
    ['@/app/legal-terms-pretoria/page', 15],
    ['@/app/data-protection-policy-pretoria/page', 14],
    ['@/app/website-cookie-guidelines-pretoria/page', 7],
  ];

  for (const [key, minSections] of LEGAL) {
    describe(key.replace('@/app/', '').replace('/page', ''), () => {
      let html = '';
      before(async () => {
        html = await renderPage(key);
      });

      test('numbered sections run 1, 2, 3 with no gaps', () => {
        const numbers = headingTexts(html, 'h2')
          .map((h) => /^(\d+)\. /.exec(h)?.[1])
          .filter((n): n is string => Boolean(n))
          .map(Number);
        assert.ok(numbers.length >= minSections, `found ${numbers.length} numbered sections, expected at least ${minSections}`);
        assert.deepEqual(numbers, numbers.map((_, i) => i + 1));
      });

      test('no visible date, and no www host', () => {
        const text = visibleText(html);
        assert.ok(!/last updated|updated:/i.test(text), 'a "last updated" line is back');
        assert.ok(!/\b13 December 2023\b|\b2026\b/.test(text));
        assert.ok(!/www\.wlcreationx/i.test(text), 'the www host is back');
      });

      test('South African English, no compliance advice, no unverified process claim', () => {
        const text = visibleText(html);
        assert.deepEqual(usSpellingIn(text), []);
        assert.ok(!/we regularly review|regularly review our|renewed consent|as required by law/i.test(text));
      });

      test('the source types no section number and no address', () => {
        const src = readCode(PAGE_FILES[key]);
        assert.ok(!/title: '\d+\./.test(src), 'a section number is typed into a title');
        assert.ok(!/lastUpdated/.test(src));
        assert.ok(!/194 Bancor/.test(src), 'the address is typed instead of read from business.ts');
      });
    });
  }

  test('the terms page puts the summary first and keeps every legal section', async () => {
    const html = await renderPage('@/app/legal-terms-pretoria/page');
    const h2s = headingTexts(html, 'h2');
    assert.equal(h2s[0], 'Plain-language summary');
    assert.ok(h2s.length >= 17, `expected the summary, a terms heading and 15 sections, found ${h2s.length} headings`);
    assert.ok(!/Last Updated/i.test(visibleText(html)));
  });

  // Without its own heading, the opening paragraph of the terms fell under the last question of the summary.
  test('the terms page has a heading of its own after the summary', async () => {
    const h2s = headingTexts(await renderPage('@/app/legal-terms-pretoria/page'), 'h2');
    assert.equal(h2s[1], 'Terms of service');
  });

  test('the terms page does not call the terms of service "the full terms" of the quote', async () => {
    const text = visibleText(await renderPage('@/app/legal-terms-pretoria/page'));
    assert.ok(!/full terms follow|the full terms/i.test(text), 'the page says the full terms follow');
  });

  // The summary says two revision rounds are included (quote clause 5). Section 7 below it said the
  // number "will be specified in the service agreement", so the page said two things about revisions.
  test('the terms page says one thing about revisions, in the words of quote clause 5', async () => {
    const text = visibleText(await renderPage('@/app/legal-terms-pretoria/page'));
    assert.ok(occurrences(text, collapse(clause(5))) >= 2, 'section 7 no longer repeats quote clause 5');
    assert.ok(!/number of revisions included will be specified/i.test(text), 'the old revisions line is back');
  });

  // The Payment Terms section used to retype the deposit and cancellation clauses and lose words from them
  // ("for the booking slot we held", "promptly"). It now prints quote clauses 4 and 6 as terms.ts words them,
  // so the summary above it and the quote cannot say something different.
  test('the terms page says one thing about the deposit and about cancelling, in the words of quote clauses 4 and 6', async () => {
    const text = visibleText(await renderPage('@/app/legal-terms-pretoria/page'));
    for (const n of [4, 6]) {
      assert.ok(occurrences(text, collapse(clause(n))) >= 2, `the Payment Terms section no longer repeats quote clause ${n}`);
    }
  });

  test('the privacy page names the site by its real host', async () => {
    const text = visibleText(await renderPage('@/app/data-protection-policy-pretoria/page'));
    assert.ok(/our website \(wlcreationx\.co\.za\)/.test(text));
  });

  // Nothing in the repo shows security assessments or staff training, so the page does not claim them.
  test('the privacy page claims no security assessments or staff training', async () => {
    const text = visibleText(await renderPage('@/app/data-protection-policy-pretoria/page'));
    assert.ok(!/security assessments|staff training/i.test(text));
  });

  // The cookie page says what the site's code does and no more (rules 5 and 7, D18: no analytics).
  test('the cookie page lists the sign-in cookie and the embedded map, and names no analytics, advertising or social platform', async () => {
    const text = visibleText(await renderPage('@/app/website-cookie-guidelines-pretoria/page'));
    assert.match(text, /sign-in cookie/i);
    assert.match(text, /embedded Google Map/i);
    for (const banned of [
      /Google Analytics|analytics/i,
      /advertising networks|marketing cookies|track visitors across/i,
      /social media platforms/i,
      /in accordance with South African data protection|POPIA/i,
      /user behaviou?r|performance measurement/i,
    ]) {
      assert.ok(!banned.test(text), `the cookie page says ${banned}`);
    }
  });

  // If code that sets a cookie, loads analytics or embeds another third party is added, this fails, and
  // the cookie policy must be edited in the same change. The one embed today is the Google Map in
  // FindUs.tsx, which the policy names in its section on third-party cookies.
  test('the cookie page still matches what the code sets', () => {
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) return walk(full);
        return /\.(ts|tsx|js|jsx|mjs)$/.test(e.name) && !/\.test\./.test(e.name) ? [full] : [];
      });
    // The code folders, plus the files at the top of src (src/middleware.ts could set a cookie too).
    const topLevel = fs
      .readdirSync(path.join(ROOT, 'src'), { withFileTypes: true })
      .filter((e) => e.isFile() && /\.(ts|tsx|js|mjs)$/.test(e.name) && !/\.test\./.test(e.name))
      .map((e) => path.join(ROOT, 'src', e.name));
    const files = [...topLevel, ...['src/app', 'src/components', 'src/lib'].flatMap((d) => walk(path.join(ROOT, d)))];
    const rel = (f: string) => path.relative(ROOT, f).split(path.sep).join('/');

    const setters = files
      .filter((f) => /\bjar\.set\(|\.cookies\.set\(|cookies\(\)\.set\(|document\.cookie/.test(fs.readFileSync(f, 'utf8')))
      .map(rel)
      .sort();
    assert.deepEqual(
      setters,
      ['src/app/api/studio/route.ts', 'src/lib/server/auth.ts'],
      'a file that sets a cookie was added or removed: update the cookie policy',
    );

    const thirdParty = files
      .filter((f) =>
        /gtag\(|googletagmanager|GoogleAnalytics|next\/third-parties|\bfbq\(|react-google-recaptcha|recaptcha\/api|<iframe/i.test(
          fs.readFileSync(f, 'utf8'),
        ),
      )
      .map(rel);
    assert.deepEqual(
      thirdParty,
      ['src/components/FindUs.tsx'],
      'analytics, captcha or embed code was added or removed: update the cookie policy',
    );
  });
});

/* ------------------------------------------------------------------ */
/* Service areas                                                        */
/* ------------------------------------------------------------------ */

describe('service areas page', () => {
  let html = '';
  before(async () => {
    html = await renderPage('@/app/service-areas-pretoria/page');
  });

  test('uses the "In person, Pretoria metro" label and never "on-site" for a place outside the metro', () => {
    const text = visibleText(html);
    assert.ok(text.includes(IN_PERSON_LABEL), 'the in-person label is missing');
    assert.ok(!/on-?site in gauteng/i.test(text), 'a card still says on-site in Gauteng');
    assert.ok(!/nationwide/i.test(text));
    assert.ok(!/home base|our neighbourhood/i.test(text));
  });

  test('has a card for the web design pillar, and keeps the price page card', () => {
    const links = new Set([...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]));
    assert.ok(links.has('/web-design-pretoria'), 'no card for /web-design-pretoria');
    assert.ok(links.has('/pricing/website-design-pretoria'));
  });

  // Every word the page prints is checked, the area cards included. The cards print each area page's
  // description through areaCardCopy, which swaps in this page's own wording for the few descriptions
  // that break a rule when shown here (src/data/faqs/service-areas.ts). Nothing is stripped out first.
  const BREACHES: Array<[RegExp, string]> = [
    [
      /comes? to (you|your)|your office|at your (office|premises)|we (will )?(visit|travel to) you/i,
      'a visit outside the Pretoria metro as a matter of course (rule 4)',
    ],
    [/in-house/i, 'an unverified team claim (rule 5)'],
    [/rankings?\b/i, 'a ranking promise (rule 5)'],
    [/working remotely with/i, 'wording that implies existing clients (rule 5)'],
    [
      /artwork is yours|\byou own\b|own the (files|artwork|site|website)|yours to (own|keep)/i,
      'an ownership promise (rule 7, D2)',
    ],
    [/welcome at the studio|during opening hours|walk-?ins?\b|drop[- ]?in/i, 'drop-in wording (D13: by arrangement)'],
    [/no (extra |additional )?travel (charge|cost)|free travel|travel is free/i, 'a travel promise (rule 4)'],
    [/workshops/i, 'workshops'],
  ];

  test('nothing on the page, area cards included, promises a visit, a team, a ranking or file ownership', () => {
    const text = visibleText(html);
    const hits = BREACHES.filter(([re]) => re.test(text)).map(([, why]) => why);
    assert.deepEqual(hits, []);
    assert.deepEqual([...bannedIn(text), ...usSpellingIn(text)], []);
  });

  test('the cards use this page\'s own wording where an area page\'s description breaks a rule', () => {
    const text = visibleText(html);
    for (const [slug, copy] of Object.entries(AREA_CARD_COPY)) {
      const area = AREA_PAGES.find((a) => a.slug === slug);
      assert.ok(area, `AREA_CARD_COPY has an entry for ${slug}, which is not an area page`);
      assert.equal(areaCardCopy(area), copy);
      assert.ok(text.includes(collapse(copy)), `no card shows the page's own wording for ${slug}`);
      if (collapse(area.metaDescription) !== collapse(copy)) {
        assert.ok(!text.includes(collapse(area.metaDescription)), `the card for ${slug} still shows the area page's own description`);
      }
      assert.ok(!BREACHES.some(([re]) => re.test(copy)), `the wording for ${slug} breaks a rule`);
      for (const amount of amountsIn(copy)) assert.ok(CATALOGUE_AMOUNTS.has(amount), `${slug} shows R${amount}, which is not in pricing.ts`);
    }
  });

  // Midrand and Johannesburg have a hand-written card at the top of the page. They used to appear a
  // second time in the list of remote cities, with the area page's own description.
  test('an area with a hand-written card is not listed a second time from its page data', () => {
    const text = visibleText(html);
    for (const slug of ['graphic-design-midrand', 'graphic-design-johannesburg']) {
      const area = AREA_PAGES.find((a) => a.slug === slug);
      assert.ok(area, `${slug} is not an area page`);
      assert.equal(occurrences(text, collapse(area.metaDescription)), 0, `${slug} is listed a second time`);
    }
  });

  test('a card says "In person" only for Pretoria, Pretoria East and Centurion', () => {
    for (const area of AREA_PAGES.filter((a) => a.coverage === 'in-person')) {
      assert.match(area.placeName, /^(Pretoria|Pretoria East|Centurion)$/, `${area.slug} is marked in person but is named ${area.placeName}`);
    }
  });

  test('the page description and its social description fit a search result', async () => {
    const mod = (await import('@/app/service-areas-pretoria/page')) as unknown as {
      metadata: { description?: string | null; openGraph?: { description?: string | null } };
    };
    for (const description of [mod.metadata.description, mod.metadata.openGraph?.description]) {
      assert.ok(description && description.length <= 160, `the description is ${description?.length} characters, keep it to 160`);
    }
  });

  test('the coverage answers follow rule 4', () => {
    const byQuestion = new Map(SERVICE_AREAS_FAQS.map((f) => [f.question, f.answer]));
    const inPerson = byQuestion.get('Where do you meet clients in person?') ?? '';
    assert.match(inPerson, /Pretoria metro/);
    assert.match(inPerson, /Centurion and Pretoria East/);
    assert.match(inPerson, /remotely by default/);
    const onSite = byQuestion.get('Can you work on site outside the Pretoria metro?') ?? '';
    assert.match(onSite, /by arrangement/i);
    assert.match(onSite, /cost/);
    assert.match(onSite, /agree/);
    assert.ok(amountsIn(onSite).length === 0, 'a travel figure is stated');
    assert.match(byQuestion.get('Do you have an office outside Pretoria?') ?? '', /one studio/);
  });
});
