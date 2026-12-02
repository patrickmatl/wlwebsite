/**
 * The guides hub (/creative-industry-blog-pretoria) and the history article.
 *
 * The hub is built from CLUSTERS, with one blurb per cluster in src/data/guide-hub.ts. These tests keep it
 * a hub and not a card dump again (the audit flagged "128 words" because the 79 cards were links):
 *
 *  - a cluster with no blurb, or a blurb with no cluster, fails here before it fails the build;
 *  - the introduction, the blurbs and the FAQ stay inside the word counts the plan set;
 *  - the server HTML is complete: every guide, excerpt and service link is in it, nothing is hidden or
 *    filtered by script, each card shows the date its guide already showed, and a guide that must not show a
 *    date (owner decision D3) shows none;
 *  - the FAQ and its FAQPage JSON-LD come from one array;
 *  - the hub's CollectionPage reads its dates from the registry in src/data/page-meta.ts.
 *
 * The history article is a static route with no MDX file, so it has its own checks: question headings, no
 * visible date, dates read from the registry, no design firm named (hard rule 7, owner decision D10), a length
 * of 600 to 1,000 words above the Sources list (hard rule 9), and a Sources list in which every source is
 * cited, every citation points at a source and the order matches first use.
 * Whether a fact is true is not something a test can know. Every fact was checked against the page it cites
 * when the article was written (see the header of its content.ts). A person should re-check after any edit.
 */
import { test, describe, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import matter from 'gray-matter';

import { BUSINESS, OPENING_HOURS_TEXT } from '../../data/business';
import { CLUSTERS, guideHref } from '../../data/guide-clusters';
import {
  CLUSTER_BLURBS,
  GUIDE_HUB_FAQS,
  HUB_DESCRIPTION,
  HUB_H1,
  HUB_INTRO,
  HUB_PATH,
  HUB_STUDIO_HEADING,
  HUB_STUDIO_NOTE,
  HUB_TITLE,
  HUB_URL,
  START_HERE,
  START_HERE_INTRO,
  STATIC_GUIDES,
  blurbFor,
  formatCardDate,
  guideCount,
} from '../../data/guide-hub';
import { pageDates } from '../../data/page-meta';
import {
  BYLINE,
  CLOSING,
  CLOSING_HEADING,
  DESCRIPTION as HISTORY_DESCRIPTION,
  FAQ_HEADING,
  H1 as HISTORY_H1,
  HISTORY_FAQS,
  LEAD,
  MODIFIED_ON,
  PAGE_PATH as HISTORY_PATH,
  PAGE_URL as HISTORY_URL,
  PUBLISHED_AT,
  SECTIONS,
  SLUG as HISTORY_SLUG,
  SOURCES,
} from '../../app/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa/content';
import { getAllPosts } from '../blog';
import { plainText } from '../inline-links';

// The components in this repo are written for the automatic JSX runtime. tsx compiles them with the
// classic one, so React has to be in scope to render them here (rules.test.ts does the same).
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();
const APP = path.join(ROOT, 'src/app');
const HUB_PAGE = 'src/app/creative-industry-blog-pretoria/page.tsx';
const HISTORY_PAGE = 'src/app/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa/page.tsx';

const mdxSlugs = fs
  .readdirSync(path.join(ROOT, 'src/content/blog'))
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => f.replace(/\.mdx$/, ''));
const guideExists = (slug: string) => mdxSlugs.includes(slug) || slug in STATIC_GUIDES;

// ── the built-HTML checker and small helpers ─────────────────────────────────

type Checker = {
  checkPage: (html: string, url?: string, opts?: { mode?: 'built' | 'fragment'; skip?: string[] }) => Array<{ code: string; message: string }>;
  htmlToText: (html: string) => string;
  normalise: (text: string) => string;
  CLAIM_RULES: Array<{ id: string; find: (text: string) => unknown[] }>;
  HYPE_RULES: Array<{ id: string; find: (text: string) => unknown[] }>;
  YEAR_2026: RegExp;
};
let checkerPromise: Promise<Checker> | undefined;
const loadChecker = () =>
  (checkerPromise ??= import(pathToFileURL(path.join(ROOT, 'scripts/check-built-schema.mjs')).href) as Promise<Checker>);

async function renderPage(rel: string): Promise<string> {
  const mod = await import(pathToFileURL(path.join(ROOT, rel)).href);
  const Page = mod.default as (props: object) => unknown;
  const element = Page.constructor.name === 'AsyncFunction' ? await Page({}) : React.createElement(Page as React.ComponentType, {});
  return renderToString(element as React.ReactElement);
}

const withoutScripts = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, ' ');
const withoutLinks = (html: string) => html.replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, ' ');
const wordsIn = (text: string) => text.split(/\s+/).filter(Boolean).length;

function jsonLd(html: string): Array<Record<string, unknown>> {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (m) => JSON.parse(m[1]) as Record<string, unknown>,
  );
}

const hrefsOf = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));

/** A page or a guide is served at this path. */
function routeExists(p: string): boolean {
  const blog = '/creative-industry-blog-pretoria/';
  if (p.startsWith(blog)) return guideExists(p.slice(blog.length));
  return p === '/' || fs.existsSync(path.join(APP, p, 'page.tsx'));
}

const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December';

// ── the data ─────────────────────────────────────────────────────────────────

describe('guide hub data (src/data/guide-hub.ts)', () => {
  test('every cluster has a blurb, and no blurb belongs to a cluster that does not exist', () => {
    const ids = CLUSTERS.map((c) => c.id);
    const missing = ids.filter((id) => !CLUSTER_BLURBS[id]);
    assert.deepEqual(missing, [], `Add a blurb to CLUSTER_BLURBS in src/data/guide-hub.ts for: ${missing.join(', ')}`);
    const stale = Object.keys(CLUSTER_BLURBS).filter((id) => !ids.includes(id));
    assert.deepEqual(stale, [], `CLUSTER_BLURBS has blurbs for clusters that are gone: ${stale.join(', ')}`);
  });

  test('a cluster with no blurb fails loudly, so a new cluster cannot reach the page without one', () => {
    assert.throws(() => blurbFor('no-such-cluster'), /has no blurb/);
    for (const cluster of CLUSTERS) assert.equal(blurbFor(cluster.id), CLUSTER_BLURBS[cluster.id]);
  });

  test('each blurb is one or two sentences of 15 to 45 words, with no price and no count', () => {
    for (const [id, blurb] of Object.entries(CLUSTER_BLURBS)) {
      const sentences = blurb.split(/(?<=[.!?])\s+/).filter(Boolean);
      assert.ok(sentences.length >= 1 && sentences.length <= 2, `${id}: ${sentences.length} sentences`);
      const words = wordsIn(blurb);
      assert.ok(words >= 15 && words <= 45, `${id}: ${words} words`);
      assert.ok(blurb.trim().endsWith('.'), `${id}: ends without a full stop`);
      assert.ok(!/\d/.test(blurb), `${id}: a blurb counts nothing and names no price, because the guides change`);
    }
  });

  test('guideCount counts every guide once, and the guides it counts exist', () => {
    const slugs = new Set(CLUSTERS.flatMap((c) => c.guides.map((g) => g.slug)));
    assert.equal(guideCount(), slugs.size);
    const missing = [...slugs].filter((s) => !guideExists(s));
    assert.deepEqual(missing, [], `The clusters list guides with no file, so the counts in the copy are wrong: ${missing.join(', ')}`);
  });

  test('the start-here row names six different cornerstone guides', () => {
    assert.equal(START_HERE.length, 6);
    assert.equal(new Set(START_HERE.map((s) => s.slug)).size, 6);
    for (const entry of START_HERE) assert.ok(entry.topic.trim().length > 3, `${entry.slug} has no topic label`);
    for (const slug of [
      'website-design-cost-pretoria-2026',
      'how-much-does-a-logo-cost-south-africa-2026',
      'brand-identity-package-cost-south-africa',
      'how-to-choose-a-web-design-company-pretoria',
      'google-business-profile-guide-south-africa',
      'seo-cost-south-africa',
    ]) {
      assert.ok(START_HERE.some((s) => s.slug === slug), `${slug} is missing from START_HERE`);
    }
  });

  test('every start-here guide exists', () => {
    const missing = START_HERE.map((s) => s.slug).filter((slug) => !guideExists(slug));
    assert.deepEqual(missing, [], `START_HERE names guides that do not exist: ${missing.join(', ')}`);
  });

  test('every start-here guide is also listed in a cluster, so it is in a topic section too', () => {
    const clustered = new Set(CLUSTERS.flatMap((c) => c.guides.map((g) => g.slug)));
    const notYet = START_HERE.map((s) => s.slug).filter((slug) => guideExists(slug) && !clustered.has(slug));
    assert.deepEqual(notYet, [], `Add these to a cluster in src/data/guide-clusters.ts: ${notYet.join(', ')}`);
  });

  test('the history article is a registered guide: a cluster lists it, its route exists and its day is the registry\'s', () => {
    const entry = STATIC_GUIDES[HISTORY_SLUG];
    assert.ok(entry, 'the history article is not in STATIC_GUIDES');
    assert.ok(CLUSTERS.some((c) => c.guides.some((g) => g.slug === HISTORY_SLUG)), 'no cluster lists the history article');
    assert.ok(fs.existsSync(path.join(ROOT, HISTORY_PAGE)));
    assert.match(entry.published, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(entry.published, pageDates(HISTORY_PATH)?.published, 'the hub card names a different first day from the registry in src/data/page-meta.ts');
    assert.ok(PUBLISHED_AT.startsWith(entry.published), 'the card date and the JSON-LD datePublished name different days');
  });

  test('formatCardDate writes a day the way src/lib/blog.ts writes a guide\'s date, for every guide', async () => {
    const posts = await getAllPosts();
    assert.ok(posts.length > 50);
    const off = posts
      .filter((p) => formatCardDate(p.isoDate.slice(0, 10)) !== p.date)
      .map((p) => `${p.slug}: card "${formatCardDate(p.isoDate.slice(0, 10))}", guide "${p.date}"`);
    assert.deepEqual(off, [], `The hub's date pattern and blog.ts's differ. Keep them the same.\n${off.join('\n')}`);
    assert.equal(formatCardDate('2024-12-25'), 'December 25, 2024');
  });

  test('the introduction runs 150 to 250 words and links the price list and the contact page', () => {
    const words = wordsIn(HUB_INTRO.map(plainText).join(' '));
    assert.ok(words >= 150 && words <= 250, `the introduction is ${words} words`);
    const markup = HUB_INTRO.join(' ');
    assert.ok(markup.includes('](/pricing)'));
    assert.ok(markup.includes('](/get-in-touch-pretoria)'));
    assert.ok(markup.includes(String(guideCount())), 'the guide count in the introduction is not read from the clusters');
  });

  test('the copy outside the card list is about 400 to 600 words (700 at most)', () => {
    const copy = [
      ...HUB_INTRO.map(plainText),
      START_HERE_INTRO,
      ...Object.values(CLUSTER_BLURBS),
      ...GUIDE_HUB_FAQS.flatMap((f) => [f.question, f.answer]),
      plainText(HUB_STUDIO_NOTE),
    ];
    const words = wordsIn(copy.join(' '));
    assert.ok(words >= 400 && words <= 700, `${words} words of copy outside the card list`);
  });

  test('the hub\'s own copy shows no date and no "updated" or "reviewed" line (owner decision D3)', () => {
    const own = [
      HUB_H1,
      HUB_TITLE,
      HUB_DESCRIPTION,
      ...HUB_INTRO.map(plainText),
      START_HERE_INTRO,
      ...Object.values(CLUSTER_BLURBS),
      ...GUIDE_HUB_FAQS.flatMap((f) => [f.question, f.answer]),
      plainText(HUB_STUDIO_NOTE),
    ].join(' ');
    assert.ok(!/\b202[4-6]\b/.test(own), 'the hub copy shows a year of its own');
    assert.ok(!/\b(?:updated|last updated|reviewed|prices checked)\b/i.test(own), 'the hub copy has an "updated" or "reviewed" line');
    assert.ok(!new RegExp(`\\b(?:${MONTHS})\\b`).test(own), 'the hub copy names a month');
  });

  test('the copy keeps no promise the guides do not keep: no rule about "from" wording, no date on every card, no "one question"', () => {
    // Some guides word a starting price "starts at", and the newest guides show no date (owner decision D3).
    const all = [...HUB_INTRO.map(plainText), START_HERE_INTRO, ...GUIDE_HUB_FAQS.flatMap((f) => [f.question, f.answer])].join(' ');
    assert.ok(!/where the list says|the guide says|so does the guide|says "from"/i.test(all), 'a promise about how a price is worded');
    // The history article answers seven questions, so a guide is not "one question".
    assert.ok(!/first published|the day each|with the date/i.test(all), 'the copy promises a date on every card');
    assert.ok(!/each (?:one|guide|of the \d+ guides) answers (?:one|a) question|answers one question/i.test(all), 'the copy says a guide answers one question');
    assert.ok(!/\bCanva\b/.test(Object.values(CLUSTER_BLURBS).join(' ')), 'a blurb names a product; the guide title does, a blurb need not');
  });

  test('the FAQ is three plain questions: they end in a question mark and carry no markup or price', () => {
    assert.equal(GUIDE_HUB_FAQS.length, 3);
    for (const faq of GUIDE_HUB_FAQS) {
      assert.ok(faq.question.trim().endsWith('?'), `"${faq.question}" does not end in a question mark`);
      assert.ok(faq.answer.trim().length > 40, `"${faq.question}" has a very short answer`);
      assert.ok(!/[<>{}]|\]\(/.test(faq.answer), `"${faq.question}": FAQ answers are plain text`);
      assert.ok(!/(^|[^A-Za-z0-9])R\s?\d/.test(faq.answer), `"${faq.question}" shows an amount; the hub shows none`);
    }
  });

  test('the FAQ covers what the guides cover, how prices stay in line and how to ask, with contact details from business.ts', () => {
    const [covers, prices, ask] = GUIDE_HUB_FAQS;
    assert.match(covers.question, /cover/i);
    assert.ok(covers.answer.includes(String(guideCount())), 'the guide count is not read from the clusters');
    assert.match(prices.question, /price/i);
    assert.match(prices.answer, /price list/);
    assert.match(prices.answer, /every price we give in a guide/i);
    assert.match(ask.question, /ask a question/i);
    assert.ok(ask.answer.includes(BUSINESS.email));
    assert.ok(ask.answer.includes(BUSINESS.phoneDisplay));
    assert.ok(ask.answer.includes(OPENING_HOURS_TEXT));
    assert.match(ask.answer, /by arrangement/, 'visits are by arrangement (owner decision D13)');
  });
});

// ── the hub page, rendered ───────────────────────────────────────────────────

describe('the guides hub page, rendered', () => {
  let html = '';
  let text = '';
  let norm: (s: string) => string = (s) => s;
  let posts: Awaited<ReturnType<typeof getAllPosts>> = [];

  before(async () => {
    const checker = await loadChecker();
    norm = checker.normalise;
    html = await renderPage(HUB_PAGE);
    text = checker.htmlToText(withoutScripts(html));
    posts = await getAllPosts();
  });

  const sectionOf = (id: string) => {
    const match = new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`).exec(html);
    assert.ok(match, `no <section id="${id}"> on the hub`);
    return match[0];
  };
  const headings = (level: 'h1' | 'h2' | 'h3') =>
    [...html.matchAll(new RegExp(`<${level}[^>]*>([\\s\\S]*?)</${level}>`, 'g'))].map((m) => norm(m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;/g, "'")));

  test('one H1, then an H2 for Start here, every cluster, the FAQ and the studio note, in cluster order', () => {
    assert.deepEqual(headings('h1'), [HUB_H1]);
    const h2 = headings('h2');
    for (const label of ['Start here', 'Browse by topic', 'Questions about these guides', HUB_STUDIO_HEADING]) {
      assert.ok(h2.includes(label), `no H2 "${label}"`);
    }
    const order = CLUSTERS.map((c) => h2.indexOf(c.label));
    assert.ok(order.every((i) => i >= 0), 'a cluster has no H2');
    assert.deepEqual([...order].sort((a, b) => a - b), order, 'the cluster sections are not in the order of CLUSTERS');
  });

  test('every cluster section has its blurb, every guide that exists in it and every service link, as plain links', () => {
    for (const cluster of CLUSTERS) {
      const section = sectionOf(`topic-${cluster.id}`);
      const hrefs = new Set(hrefsOf(section));
      assert.ok(norm(section.replace(/<[^>]+>/g, ' ')).includes(blurbFor(cluster.id)), `${cluster.id}: the blurb is not on the page`);
      for (const guide of cluster.guides.filter((g) => guideExists(g.slug))) {
        assert.ok(hrefs.has(guideHref(guide.slug)), `${cluster.id}: no link to ${guide.slug}`);
      }
      for (const hub of cluster.hubs) assert.ok(hrefs.has(hub.href), `${cluster.id}: no link to the service page ${hub.href}`);
    }
  });

  test('titles and excerpts are the ones in each guide\'s front matter, and none is typed in the page', () => {
    for (const cluster of CLUSTERS) {
      const section = norm(sectionOf(`topic-${cluster.id}`).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"'));
      for (const guide of cluster.guides.filter((g) => mdxSlugs.includes(g.slug))) {
        const { data } = matter(fs.readFileSync(path.join(ROOT, `src/content/blog/${guide.slug}.mdx`), 'utf8'));
        assert.ok(section.includes(norm(String(data.title))), `${guide.slug}: the title on the hub is not the front matter title`);
        assert.ok(section.includes(norm(String(data.excerpt))), `${guide.slug}: the excerpt on the hub is not the front matter excerpt`);
      }
    }
  });

  test('Start here links the cornerstone guides that exist, in the order of START_HERE, each with its topic label', () => {
    const section = sectionOf('start-here');
    const hrefs = hrefsOf(section).filter((h) => h.startsWith('/creative-industry-blog-pretoria/'));
    const expected = START_HERE.filter((s) => guideExists(s.slug)).map((s) => guideHref(s.slug));
    assert.deepEqual(hrefs, expected);
    const sectionText = norm(section.replace(/<[^>]+>/g, ' '));
    for (const entry of START_HERE.filter((s) => guideExists(s.slug))) assert.ok(sectionText.includes(entry.topic), `no label "${entry.topic}"`);
    assert.ok(sectionText.includes(norm(START_HERE_INTRO)));
  });

  test('each card shows the date its guide already showed; a guide that must not show one shows none (owner decision D3)', () => {
    assert.ok(hrefsOf(html).includes(HISTORY_PATH), 'no link to the history article');
    const shown = [...html.matchAll(/<time\b[^>]*>([^<]*)<\/time>/gi)].map((m) => norm(m[1]));
    assert.ok(shown.length >= CLUSTERS.length, 'the cards show no dates');
    // The dates that may appear: those of the guides that show one, and the history card's, which the old hub showed.
    const known = new Set([
      ...posts.filter((p) => p.showDate).map((p) => p.date),
      formatCardDate(STATIC_GUIDES[HISTORY_SLUG].published),
    ]);
    const strange = [...new Set(shown.filter((d) => !known.has(d)))];
    assert.deepEqual(strange, [], `these dates are not the date a guide shows today: ${strange.join(', ')}`);
    assert.ok(shown.includes('December 25, 2024'), 'the history card must show the date it always showed');
    // Every date on the page is a card date in a <time> element: the page's own copy has none (see the data tests).
    const shownCount = (html.match(/<time\b/gi) ?? []).length;
    assert.equal(shownCount, shown.length);

    // Card by card: a guide that shows a date shows it on every card it has, and a guide that must not shows none.
    const cards = [...html.matchAll(/<li\b[^>]*>(?:(?!<\/li>)[\s\S])*<\/li>/g)].map((m) => m[0]);
    const cardsFor = (slug: string) => cards.filter((c) => c.includes(`href="${guideHref(slug)}"`));
    for (const post of posts) {
      for (const card of cardsFor(post.slug)) {
        const time = /<time\b[^>]*datetime="([^"]*)"[^>]*>([^<]*)<\/time>/i.exec(card);
        if (post.showDate) {
          assert.ok(time, `${post.slug}: its card shows no date, but the guide shows one`);
          assert.equal(time[1], post.isoDate.slice(0, 10), `${post.slug}: the card's datetime is not the guide's day`);
          assert.equal(norm(time[2]), post.date, `${post.slug}: the card's date is not the date the guide shows`);
        } else {
          assert.equal(time, null, `${post.slug}: its card prints a date, but a guide of ${post.isoDate.slice(0, 10)} must not (owner decision D3)`);
        }
      }
    }
    assert.ok(cardsFor(HISTORY_SLUG).length >= 1, 'the history article has no card');
    for (const card of cardsFor(HISTORY_SLUG)) {
      // React writes the attribute as dateTime in the server HTML, so the match ignores case.
      assert.match(card, new RegExp(`datetime="${STATIC_GUIDES[HISTORY_SLUG].published}"`, 'i'), 'the history card must carry its first day');
    }

    // Independent of blog.ts: no card prints a day from 2026-12-01 on while it reads 2026 (rule 3, owner decision D3).
    for (const m of html.matchAll(/<time\b[^>]*datetime="(\d{4}-\d{2}-\d{2})"/gi)) {
      assert.ok(!(m[1] >= '2026-12-01' && m[1].startsWith('2026-')), `a card prints a new 2026 date: ${m[1]}`);
    }
  });

  test('nothing is hidden or filtered: no opacity-0 or max-h-0 text, no hidden attribute, a server component', () => {
    assert.ok(!/style="[^"]*(?:opacity:\s*0(?![.\d])|display:\s*none|max-height:\s*0|visibility:\s*hidden)/.test(html));
    assert.ok(!/class="[^"]*\b(?:opacity-0|max-h-0|invisible)\b[^"]*"/.test(html));
    assert.ok(!/<[a-z][^>]*\shidden(?:=|\s|\/?>)/i.test(html), 'an element carries the hidden attribute');
    const source = fs.readFileSync(path.join(ROOT, HUB_PAGE), 'utf8');
    assert.ok(!/^\s*['"]use client['"]/m.test(source), 'the hub is a client component again');
    assert.ok(!/framer-motion|useState|useEffect|initial=\{\{/.test(source), 'the hub animates or filters in the browser');
  });

  test('one FAQPage built from GUIDE_HUB_FAQS and one CollectionPage listing the start-here guides; no review or business node', () => {
    const nodes = jsonLd(html);
    const faq = nodes.filter((n) => n['@type'] === 'FAQPage');
    assert.equal(faq.length, 1);
    const entities = faq[0].mainEntity as Array<{ name: string; acceptedAnswer: { text: string } }>;
    assert.deepEqual(entities.map((q) => [q.name, q.acceptedAnswer.text]), GUIDE_HUB_FAQS.map((f) => [f.question, f.answer]));
    for (const f of GUIDE_HUB_FAQS) {
      assert.ok(text.includes(norm(f.answer)), `"${f.question}": the answer is in the schema but not on the page`);
    }
    const collection = nodes.filter((n) => n['@type'] === 'CollectionPage');
    assert.equal(collection.length, 1);
    assert.equal(collection[0].url, HUB_URL);
    // The hub writes its own page node, so it reads its dates from the registry (page-meta.ts) and shows none.
    const dates = pageDates(HUB_PATH);
    assert.ok(dates, 'the hub has no entry in PAGE_META (src/data/page-meta.ts)');
    assert.equal(collection[0].dateModified, dates.updated, 'dateModified is not the registry\'s updated day');
    if (dates.published) assert.equal(collection[0].datePublished, dates.published);
    else assert.ok(!('datePublished' in collection[0]), 'a datePublished the registry does not have');
    assert.deepEqual(collection[0].author, { '@id': `${BUSINESS.url}/#business` });
    assert.deepEqual(collection[0].publisher, { '@id': `${BUSINESS.url}/#business` });
    const items = (collection[0].mainEntity as { itemListElement: Array<{ url: string }> }).itemListElement.map((i) => i.url);
    assert.deepEqual(
      items,
      START_HERE.filter((s) => guideExists(s.slug)).map((s) => `${BUSINESS.url}${guideHref(s.slug)}`),
    );
    const all = JSON.stringify(nodes);
    assert.ok(!/aggregateRating|ratingValue|reviewCount|"Review"|LocalBusiness|BreadcrumbList/.test(all), 'a node the layout or rule 6 forbids');
  });

  test('the repo\'s structural checks pass on the rendered hub (one H1, FAQ parity, nothing hidden, no 2026 outside card dates)', async () => {
    const { checkPage } = await loadChecker();
    // Claims and hype are checked on the source files by rules.test.ts. The text of every guide card is the
    // guides' own, and their rewrites are other work items, so this test leaves those two checks out.
    const found = checkPage(html, HUB_PATH, { mode: 'fragment', skip: ['claim', 'hype'] });
    assert.deepEqual(found, [], found.map((v) => `[${v.code}] ${v.message}`).join('\n'));
  });

  test('the page carries at least 400 words of copy outside links, the measure the audit flagged at 128', () => {
    const words = wordsIn((checkerFree(html)));
    assert.ok(words >= 400, `${words} words outside links`);
  });

  test('every internal link on the hub goes to a page or guide that exists', () => {
    const bad = [...new Set(hrefsOf(html).filter((h) => h.startsWith('/')))].filter((h) => !routeExists(h.split('#')[0] || '/'));
    assert.deepEqual(bad, [], `dead links on the hub: ${bad.join(', ')}`);
    const anchors = hrefsOf(html).filter((h) => h.startsWith('#'));
    for (const anchor of anchors) assert.ok(html.includes(`id="${anchor.slice(1)}"`), `${anchor} points at nothing`);
  });

  /** The words outside <a> elements, tags and scripts. */
  function checkerFree(page: string): string {
    return norm(withoutScripts(withoutLinks(page)).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"'));
  }
});

// ── metadata ─────────────────────────────────────────────────────────────────

describe('hub and history metadata', () => {
  type Meta = {
    title?: string | { absolute?: string };
    description?: string;
    robots?: unknown;
    alternates?: { canonical?: string };
    openGraph?: Record<string, unknown>;
  };
  const load = async (rel: string) => ((await import(pathToFileURL(path.join(ROOT, rel)).href)) as { metadata: Meta }).metadata;

  test('the hub title is absolute, 60 characters or fewer, and says what the page is', async () => {
    const meta = await load('src/app/creative-industry-blog-pretoria/layout.tsx');
    assert.equal(typeof meta.title === 'object' ? meta.title.absolute : meta.title, 'Design, Branding and Web Guides | WL CreationX');
    assert.equal(HUB_TITLE, 'Design, Branding and Web Guides | WL CreationX');
    assert.ok(HUB_TITLE.length <= 60, `${HUB_TITLE.length} characters`);
  });

  test('the hub description fits a result, has no 2026, and canonical, robots and Open Graph are right', async () => {
    const meta = await load('src/app/creative-industry-blog-pretoria/layout.tsx');
    assert.equal(meta.description, HUB_DESCRIPTION);
    assert.ok(HUB_DESCRIPTION.length >= 120 && HUB_DESCRIPTION.length <= 160, `${HUB_DESCRIPTION.length} characters`);
    assert.ok(!/2026/.test(`${HUB_TITLE} ${HUB_DESCRIPTION}`));
    assert.equal(meta.alternates?.canonical, 'https://wlcreationx.co.za/creative-industry-blog-pretoria');
    assert.equal(HUB_URL, `${BUSINESS.url}${HUB_PATH}`);
    // No robots key here: the root layout's index, follow and snippet limits apply to the hub and to every guide.
    assert.ok(!JSON.stringify(meta.robots ?? {}).includes('noindex'), 'the hub must be indexed');
    const og = meta.openGraph ?? {};
    assert.equal(og.url, HUB_URL);
    assert.equal(og.title, HUB_TITLE);
    assert.equal(og.description, HUB_DESCRIPTION);
    assert.equal(og.type, 'website');
    assert.equal(og.locale, 'en_ZA');
  });

  test('the history article: absolute title of 60 characters or fewer, its own canonical, article card with both dates', async () => {
    const meta = await load(HISTORY_PAGE);
    const title = typeof meta.title === 'object' ? meta.title.absolute : meta.title;
    assert.ok(title && title.length <= 60 && title.includes('WL CreationX'), `title: ${title}`);
    assert.ok(!/2026/.test(`${title} ${meta.description}`), 'the title and description say 2026');
    assert.equal(meta.description, HISTORY_DESCRIPTION);
    assert.ok(HISTORY_DESCRIPTION.length <= 160, `${HISTORY_DESCRIPTION.length} characters`);
    assert.equal(meta.alternates?.canonical, HISTORY_URL);
    assert.equal(meta.openGraph?.type, 'article');
    assert.equal(meta.openGraph?.url, HISTORY_URL);
    assert.equal(meta.openGraph?.publishedTime, PUBLISHED_AT);
    assert.equal(meta.openGraph?.modifiedTime, MODIFIED_ON);
    assert.ok(!JSON.stringify(meta.robots ?? {}).includes('noindex'), 'the history article stays indexed (CRITIC section 2, row 6)');
  });
});

// ── the history article ──────────────────────────────────────────────────────

describe('the history article, rendered', () => {
  let html = '';
  let text = '';
  let norm: (s: string) => string = (s) => s;
  let checker: Checker;

  before(async () => {
    checker = await loadChecker();
    norm = checker.normalise;
    html = await renderPage(HISTORY_PAGE);
    text = checker.htmlToText(withoutScripts(html));
  });

  const h2s = () => [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => norm(m[1].replace(/<[^>]+>/g, '')));
  const body = SECTIONS.flatMap((s) => s.paragraphs);
  const tokens = (paragraph: string) => [...paragraph.matchAll(/\{\{cite:([a-z0-9,-]+)\}\}/g)].flatMap((m) => m[1].split(','));
  const bodyText = norm(body.map((p) => plainText(p.replace(/\{\{cite:[a-z0-9,-]+\}\}/g, ''))).join(' '));

  test('one H1; the question headings answer first; the FAQ, the studio note and Sources close the page', () => {
    const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => norm(m[1].replace(/<[^>]+>/g, '')));
    assert.deepEqual(h1, ['The History of Graphic Design in South Africa']);
    const headings = h2s();
    assert.deepEqual(headings.slice(0, SECTIONS.length), SECTIONS.map((s) => s.heading));
    assert.ok(SECTIONS.length >= 6, 'A7 5.1 asks for question headings on the sections');
    for (const section of SECTIONS) assert.ok(section.heading.endsWith('?'), `"${section.heading}" is not a question`);
    assert.equal(new Set(SECTIONS.map((s) => s.id)).size, SECTIONS.length);
    assert.deepEqual(headings.slice(SECTIONS.length), [FAQ_HEADING, 'Work with a Pretoria studio', 'Sources']);
    assert.equal(FAQ_HEADING, 'Frequently asked questions');
  });

  test('the byline says "Published and maintained by WL CreationX", and no date, age or reading time is shown', () => {
    assert.equal(BYLINE, 'Published and maintained by WL CreationX');
    assert.ok(text.includes(BYLINE));
    assert.ok(!/<time\b/i.test(html), 'a <time> element shows a date');
    assert.ok(!/\b(?:min read|minute read|updated|last updated|reviewed|published on)\b/i.test(text.replace(BYLINE, '')), 'a reading time or date label is shown');
    assert.ok(!/\b202[4-6]\b/.test(text), 'the page shows the year it was published or changed (owner decision D3)');
    assert.ok(!checker.YEAR_2026.test(text));
  });

  test('JSON-LD: an Article with the registry\'s dates, the studio and the site by @id, one FAQPage from HISTORY_FAQS, a citation per source', () => {
    const nodes = jsonLd(html);
    const article = nodes.find((n) => n['@type'] === 'Article');
    assert.ok(article, 'no Article node');
    assert.equal(article.datePublished, PUBLISHED_AT);
    assert.equal(article.dateModified, MODIFIED_ON);
    // Both days are the registry's (src/data/page-meta.ts), so the article, the hub card and the sitemap cannot drift.
    const dates = pageDates(HISTORY_PATH);
    assert.ok(dates?.published, 'the history article has no published day in the registry');
    assert.equal(MODIFIED_ON, dates.updated, 'dateModified is not the registry\'s updated day');
    assert.equal(PUBLISHED_AT.slice(0, 10), dates.published, 'datePublished is not the registry\'s published day');
    assert.match(PUBLISHED_AT, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
    assert.ok(Date.parse(MODIFIED_ON) >= Date.parse(PUBLISHED_AT), 'dateModified is before datePublished');
    assert.ok(Date.now() + 2 * 86_400_000 >= Date.parse(MODIFIED_ON), 'dateModified is in the future');
    assert.equal((article.mainEntityOfPage as { '@id': string })['@id'], HISTORY_URL);
    // The studio and the site are nodes the root layout publishes: point at them, carry no second copy of either.
    assert.equal(article['@id'], `${HISTORY_URL}#article`);
    assert.deepEqual(article.author, { '@id': `${BUSINESS.url}/#business` });
    assert.deepEqual(article.publisher, { '@id': `${BUSINESS.url}/#business` });
    assert.deepEqual(article.isPartOf, { '@id': `${BUSINESS.url}/#website` });
    assert.ok(!JSON.stringify(article).includes('"Organization"'), 'the Article carries an inline Organization again');
    const citations = article.citation as Array<{ name: string; url: string }>;
    assert.deepEqual(citations.map((c) => c.url), SOURCES.map((s) => s.url));
    const faq = nodes.filter((n) => n['@type'] === 'FAQPage');
    assert.equal(faq.length, 1);
    const entities = faq[0].mainEntity as Array<{ name: string; acceptedAnswer: { text: string } }>;
    assert.deepEqual(entities.map((q) => [q.name, q.acceptedAnswer.text]), HISTORY_FAQS.map((f) => [f.question, f.answer]));
    for (const f of HISTORY_FAQS) assert.ok(text.includes(norm(f.answer)), `"${f.question}": the answer is not on the page`);
    assert.ok(!/aggregateRating|ratingValue|reviewCount|"Review"|LocalBusiness/.test(JSON.stringify(nodes)));
  });

  test('no design firm is named (hard rule 7, owner decision D10), on the page or in its source', async () => {
    const names = /\b(?:Orange Juice|Studio Muti|Faith47|Kronk|Juicy Designs?|Druff|WebDevine|Plumeria|Agency ?Scout)\b/i;
    assert.ok(!names.test(text), 'a firm or studio is named on the page');
    for (const file of [HISTORY_PAGE, 'src/app/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa/content.ts']) {
      const source = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
      assert.ok(!names.test(source), `${file} names a firm`);
    }
    const rule = checker.CLAIM_RULES.find((r) => r.id === 'other-firms');
    assert.ok(rule);
    assert.deepEqual(rule.find(text), []);
    // The other claim and hype rules: the sweep in rules.test.ts skips them on rendered pages, so they are run here.
    for (const r of [...checker.CLAIM_RULES, ...checker.HYPE_RULES]) assert.deepEqual(r.find(text), [], `${r.id} on the history page`);
  });

  test('the Sources list: every source has a title, a publisher and an https address, and none is listed twice', () => {
    assert.ok(SOURCES.length >= 10);
    assert.equal(new Set(SOURCES.map((s) => s.key)).size, SOURCES.length, 'a source key is used twice');
    assert.equal(new Set(SOURCES.map((s) => s.url)).size, SOURCES.length, 'a source address is listed twice');
    for (const s of SOURCES) {
      assert.ok(s.title.trim() && s.publisher.trim(), `${s.key}: a title and a publisher are needed`);
      assert.match(s.url, /^https:\/\/[a-z0-9.-]+\//, `${s.key}: not an https address`);
    }
    const listed = html.slice(html.indexOf('id="sources"'));
    for (const [index, s] of SOURCES.entries()) {
      assert.ok(listed.includes(`id="source-${index + 1}"`), `source ${index + 1} has no list item`);
      assert.ok(hrefsOf(listed).includes(s.url), `${s.key}: the list does not link ${s.url}`);
      assert.ok(norm(listed.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'")).includes(norm(s.publisher)), `${s.key}: the publisher is not shown`);
    }
  });

  test('every citation points at a source, every source is cited, and the numbers run in the order of first use', () => {
    const keys = SOURCES.map((s) => s.key);
    const cited = body.flatMap(tokens);
    const unknown = [...new Set(cited.filter((k) => !keys.includes(k)))];
    assert.deepEqual(unknown, [], `cited but not in SOURCES: ${unknown.join(', ')}`);
    const uncited = keys.filter((k) => !cited.includes(k));
    assert.deepEqual(uncited, [], `in SOURCES but never cited: ${uncited.join(', ')}`);
    const firstUse = [...new Set(cited)];
    assert.deepEqual(firstUse, keys, 'SOURCES must be listed in the order the sources are first cited');
    // and in the rendered page: each marker links to an item that exists
    const markers = [...html.matchAll(/href="#source-(\d+)"/g)].map((m) => Number(m[1]));
    assert.ok(markers.length >= SOURCES.length);
    assert.ok(markers.every((n) => n >= 1 && n <= SOURCES.length), 'a marker points past the list');
    assert.ok(!/\{\{cite/.test(html), 'a citation token reached the page unrendered');
  });

  test('every paragraph that states a fact carries a source; the only one without points to another guide', () => {
    const bare = body.filter((p) => tokens(p).length === 0);
    for (const paragraph of bare) {
      assert.match(paragraph, /\]\(\/creative-industry-blog-pretoria\/[a-z0-9-]+\)/, `a paragraph with no source: "${paragraph.slice(0, 60)}"`);
    }
    assert.ok(bare.length <= 1, 'a second paragraph has no source');
    assert.ok(!/(?:^|[.!?]\s)(?:Moreover|Furthermore|Additionally)\b/.test(bodyText), 'a transition tic');
  });

  test('every fact in an FAQ answer is also in the sourced text above it', () => {
    const factToken = new RegExp(`\\b\\d{1,2} (?:${MONTHS}) \\d{4}\\b|\\b\\d{4}\\b|\\b\\d+\\b`, 'g');
    for (const faq of HISTORY_FAQS) {
      assert.ok(faq.question.trim().endsWith('?'));
      assert.ok(!/[<>{}]|\]\(/.test(faq.answer), 'FAQ answers are plain text');
      for (const token of faq.answer.match(factToken) ?? []) {
        assert.ok(bodyText.includes(token), `"${faq.question}" says "${token}", which the sourced text does not`);
      }
    }
  });

  test('claims the sources do not support stay out: no first-flown date for the flag, no "activists", no plural from one painter', () => {
    const all = norm(`${LEAD} ${body.map((p) => plainText(p.replace(/\{\{cite:[a-z0-9,-]+\}\}/g, ''))).join(' ')} ${HISTORY_FAQS.flatMap((f) => [f.question, f.answer]).join(' ')}`);
    // The government page says the flag was first used on 27 April 1994. South African History Online says that and also
    // 10 May 1994. Two sources must agree before a first-flown date is stated, so the article states 27 April 1994 only.
    assert.ok(!/10 May 1994|first flew|first flown/i.test(all), 'the sources disagree on the first flying date: state 27 April 1994 only');
    assert.match(all, /introduced on 27 April 1994/);
    // The Protest Art page says the resource centres were "aimed at providing training". It does not say who was trained.
    assert.ok(!/activists/i.test(all), 'the Protest Art page says the centres provided training and does not say who was trained');
    // The Rupert Museum and South African History Online describe one painter, so the section is about one painter.
    assert.ok(!/fine artists (?:took|did|worked)/i.test(all), 'one painter is documented: say Pierneef, not fine artists');
    assert.ok(SECTIONS.some((s) => /Pierneef/.test(s.heading)), 'the section headed on commercial art is about Pierneef');
  });

  test('the article runs 600 to 1,000 words above the Sources list (hard rule 9; the reference article is not an exception)', () => {
    const strip = (p: string) => plainText(p.replace(/\{\{cite:[a-z0-9,-]+\}\}/g, ''));
    const shown = [
      HISTORY_H1,
      BYLINE,
      LEAD,
      ...SECTIONS.flatMap((s) => [s.heading, ...s.paragraphs.map(strip)]),
      FAQ_HEADING,
      ...HISTORY_FAQS.flatMap((f) => [f.question, f.answer]),
      CLOSING_HEADING,
      strip(CLOSING),
    ];
    const words = wordsIn(shown.join(' '));
    assert.ok(words >= 600 && words <= 1000, `${words} words above the Sources list: docs/ARTICLE-TEMPLATE.md asks for 600 to 1,000. Cut a sentence before you add one.`);
    // The same count, from the rendered page, with the numbered markers left out: a second way to measure it.
    const above = text.slice(0, text.indexOf('Sources', text.lastIndexOf('Work with a Pretoria studio')));
    const renderedWords = wordsIn(above.replace(/\[\d+\]/g, ' '));
    assert.ok(renderedWords <= 1000, `${renderedWords} words in the rendered page above the Sources list`);
  });

  test('the lead and the closing follow the rules: no price, the studio facts come from business.ts, links go somewhere real', () => {
    assert.ok(!/R\s?\d{3}/.test(`${LEAD} ${CLOSING}`), 'the history article shows no price');
    assert.ok(CLOSING.includes(String(BUSINESS.foundedYear)));
    assert.ok(!/2016/.test(html), '2016 is for the About page only (hard rule 8)');
    const internal = [...new Set(hrefsOf(html).filter((h) => h.startsWith('/')))];
    const bad = internal.filter((h) => !routeExists(h.split('#')[0] || '/'));
    assert.deepEqual(bad, [], `dead links on the history page: ${bad.join(', ')}`);
    for (const guide of ['how-to-become-a-graphic-designer-south-africa', 'types-of-graphic-design-explained']) {
      assert.ok(internal.includes(`/creative-industry-blog-pretoria/${guide}`), `no link to ${guide}`);
    }
    assert.ok(internal.includes('/pricing/graphic-design-pretoria'), 'no link to the service');
    // The closing section is the template's one paragraph: founded, address, and a link to the contact page.
    assert.ok(CLOSING.includes('](/get-in-touch-pretoria)'), 'the closing paragraph does not link the contact page (docs/ARTICLE-TEMPLATE.md)');
    assert.ok(internal.includes('/get-in-touch-pretoria'), 'the rendered page has no link to the contact page');
    assert.ok(internal.includes(HUB_PATH), 'no link back to the guides hub');
  });

  test('the repo\'s structural checks pass on the rendered article (one H1, FAQ parity, nothing hidden, no 2026)', () => {
    const found = checker.checkPage(html, HISTORY_PATH, { mode: 'fragment' });
    assert.deepEqual(found, [], found.map((v) => `[${v.code}] ${v.message}`).join('\n'));
  });

  test('the page is a server component with no animated or hidden text', () => {
    const source = fs.readFileSync(path.join(ROOT, HISTORY_PAGE), 'utf8');
    assert.ok(!/^\s*['"]use client['"]/m.test(source));
    assert.ok(!/framer-motion|initial=\{\{|opacity-0|max-h-0/.test(source));
  });
});
