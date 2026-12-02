/**
 * The /pricing/website-design-pretoria page: the rules it has to keep.
 *
 * This page owns price, cost and package searches, so these tests protect what
 * the owner set: catalogue prices only, 2027 and never 2026, nothing hidden, one
 * FAQ that the schema repeats exactly, no claims the catalogue does not make, no
 * file-ownership promises, and no link told apart by colour alone.
 *
 * It renders the real page to HTML, so it checks what a visitor and a crawler
 * get, not just the data file. Node's built-in runner, through tsx. The imports
 * use the @/ alias, so the file runs from this folder or from src/lib/__tests__,
 * which is the folder `npm test` reads:
 *
 *   npx tsx --test src/lib/__tests__/web-price-page.test.ts
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { ALL_ITEMS, STANDARD_INCLUSIONS, findPriceItem } from '@/data/pricing';
import { QUOTE_TERMS } from '@/data/terms';
import { metadata } from '@/app/pricing/website-design-pretoria/layout';
import Page from '@/app/pricing/website-design-pretoria/page';
import * as content from '@/app/pricing/website-design-pretoria/content';

// The components in this repo are written for the automatic JSX runtime. tsx
// compiles them with the classic one, so React has to be in scope to render them here.
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();
const PAGE_DIR = 'src/app/pricing/website-design-pretoria';
const PAGE_URL = 'https://wlcreationx.co.za/pricing/website-design-pretoria';

// ── helpers ──────────────────────────────────────────────────────────────────

let cachedHtml: string | undefined;
function pageHtml(): string {
  if (cachedHtml === undefined) cachedHtml = renderToStaticMarkup(React.createElement(Page));
  return cachedHtml;
}

function decode(s: string): string {
  return s
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/** What a reader sees: no scripts, no styles, no tags. */
function visibleText(html: string): string {
  const body = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');
  return decode(body.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

/** Every JSON-LD block on the page, parsed. */
function jsonLdBlocks(html: string): Array<Record<string, unknown>> {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
}

/** The price as the site writes it, built from the catalogue amount without the page's own helpers. */
function money(id: string): string {
  const item = findPriceItem(id);
  assert.ok(item && item.amount !== null, `catalogue item ${id}`);
  const n = (item.amount as number).toLocaleString('en-ZA').replace(/\s/g, ',');
  return `${item.unit === 'from' ? 'From ' : ''}R${n}`;
}

/** Same pattern the guard test uses: R1,234 · R 1 234 · R1234 · R1,234.00 */
const RAND = /(?<![A-Za-z0-9])R\s?(\d{1,3}(?:[ ,  ]\d{3})+|\d{3,})(?:\.\d{2})?(?!\d)/g;
const amountsIn = (text: string) => [...text.matchAll(RAND)].map((m) => Number(m[1].replace(/[^\d]/g, '')));
const CATALOGUE_AMOUNTS = new Set(ALL_ITEMS.map((i) => i.amount).filter((a): a is number => a !== null));

/** Source without comments, so a doc comment that mentions a word is not scanned. */
function codeOf(file: string): string {
  return fs
    .readFileSync(path.join(ROOT, PAGE_DIR, file), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
}

/** True if the href is a page this app serves (and not a redirect-only page). */
function routeExists(href: string): boolean {
  const p = href.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
  if (p === '/') return true;
  const page = path.join(ROOT, 'src/app', p, 'page.tsx');
  if (fs.existsSync(page)) return !/redirect\(|permanentRedirect\(/.test(fs.readFileSync(page, 'utf8'));
  const blog = '/creative-industry-blog-pretoria/';
  return p.startsWith(blog) && fs.existsSync(path.join(ROOT, 'src/content/blog', `${p.slice(blog.length)}.mdx`));
}

/** The <a> tags in the page, with their href, class and text. */
function anchors(html: string): Array<{ href: string; className: string; text: string }> {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map((m) => ({
    href: decode(/href="([^"]*)"/.exec(m[1])?.[1] ?? ''),
    className: /class="([^"]*)"/.exec(m[1])?.[1] ?? '',
    text: visibleText(m[2]),
  }));
}

// ── metadata ─────────────────────────────────────────────────────────────────

describe('website prices page: metadata', () => {
  const title = (metadata.title as { absolute: string }).absolute;
  const description = String(metadata.description);

  test('the title is absolute, 60 characters or fewer, says 2027 and carries the entry price', () => {
    assert.equal(typeof title, 'string', 'the title must be { absolute } so the site template adds nothing');
    assert.ok(title.length <= 60, `${title.length} characters: ${title}`);
    assert.ok(title.includes('2027'));
    assert.ok(!title.includes('2026'));
    assert.ok(title.replace(/,/g, '').includes(money('website').replace(/,/g, '')), title);
    assert.equal(title, content.PAGE_TITLE);
  });

  test('the title leaves the head phrases to the web design page', () => {
    assert.ok(!/web design(ers)?\b.*pretoria|web designers|web development|web design company/i.test(title), title);
  });

  test('the description is 155 characters or fewer, says 2027 and makes no ownership promise', () => {
    assert.ok(description.length <= 155, `${description.length} characters`);
    assert.ok(description.includes('2027'));
    assert.ok(!/you own|own the files/i.test(description), description);
    assert.equal(description, content.META_DESCRIPTION);
  });

  test('every amount in the title and description is in the catalogue', () => {
    for (const n of [...amountsIn(title), ...amountsIn(description)]) assert.ok(CATALOGUE_AMOUNTS.has(n), `R${n}`);
  });

  test('canonical, Open Graph, Twitter and robots are set and agree', () => {
    assert.equal(metadata.alternates?.canonical, PAGE_URL);
    assert.equal(content.PAGE_URL, PAGE_URL);
    const og = metadata.openGraph as { title?: string; description?: string; url?: string; images?: unknown[] };
    assert.equal(og.title, title);
    assert.equal(og.description, description);
    assert.equal(og.url, PAGE_URL);
    assert.ok(Array.isArray(og.images) && og.images.length > 0);
    const tw = metadata.twitter as { card?: string; title?: string; description?: string };
    assert.equal(tw.card, 'summary_large_image');
    assert.equal(tw.title, title);
    assert.equal(tw.description, description);
    const robots = metadata.robots as { index?: boolean; follow?: boolean };
    assert.equal(robots.index, true);
    assert.equal(robots.follow, true);
  });
});

// ── structure, FAQ and structured data ───────────────────────────────────────

describe('website prices page: structure and structured data', () => {
  test('one h1, and it is the price page heading', () => {
    const h1s = [...pageHtml().matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => visibleText(m[1]));
    assert.deepEqual(h1s, [content.H1]);
    assert.ok(!/web design pretoria/i.test(h1s[0]));
  });

  test('the FAQPage JSON-LD is the visible FAQ, question for question and answer for answer', () => {
    const html = pageHtml();
    const faq = jsonLdBlocks(html).find((b) => b['@type'] === 'FAQPage') as
      | { mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> }
      | undefined;
    assert.ok(faq, 'no FAQPage block');
    assert.ok(content.FAQS.length >= 3);
    assert.deepEqual(
      faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      content.FAQS.map((f) => [f.question, f.answer]),
    );
    const text = visibleText(html);
    const headings = [...html.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => visibleText(m[1]));
    for (const { question, answer } of content.FAQS) {
      assert.ok(headings.includes(question), `question is not a visible heading: ${question}`);
      assert.ok(text.includes(answer), `answer is not visible: ${question}`);
    }
  });

  test('there is exactly one FAQPage block and no review markup', () => {
    const blocks = jsonLdBlocks(pageHtml());
    assert.equal(blocks.filter((b) => b['@type'] === 'FAQPage').length, 1);
    const raw = JSON.stringify(blocks);
    assert.ok(!/"Review"|AggregateRating|"Rating"/.test(raw));
  });

  test('the Service offers match the catalogue, with "from" prices as a minimum', () => {
    const service = jsonLdBlocks(pageHtml()).find((b) => b['@type'] === 'Service') as {
      offers: Array<{ price?: number; priceCurrency: string; priceSpecification?: { minPrice: number } }>;
      areaServed: Array<{ name: string }>;
    };
    assert.ok(service, 'no Service block');
    assert.ok(service.offers.length >= 5);
    for (const offer of service.offers) {
      const amount = offer.priceSpecification ? offer.priceSpecification.minPrice : offer.price;
      const unit = offer.priceSpecification ? 'from' : 'fixed';
      assert.equal(offer.priceCurrency, 'ZAR');
      assert.ok(
        ALL_ITEMS.some((i) => i.amount === amount && i.unit === unit),
        `offer ${amount} (${unit}) is not a catalogue ${unit} price`,
      );
    }
    const places = service.areaServed.map((a) => a.name);
    for (const place of ['Pretoria', 'Centurion', 'South Africa']) assert.ok(places.includes(place), place);
  });

  test('the on-page links point at ids that exist', () => {
    const html = pageHtml();
    for (const { id } of content.ON_THIS_PAGE) assert.ok(html.includes(`id="${id}"`), `no element with id ${id}`);
    assert.ok(html.includes('id="included-heading"'), 'the web design page links to the included section');
  });

  test('every internal link goes to a page that exists', () => {
    const hrefs = anchors(pageHtml())
      .map((a) => a.href)
      .filter((h) => h.startsWith('/'));
    assert.ok(hrefs.length > 15);
    for (const href of hrefs) assert.ok(routeExists(href), `no page for ${href}`);
  });
});

// ── prices and what each package includes ────────────────────────────────────

describe('website prices page: prices come from the catalogue', () => {
  const CARDS: Array<[string, string]> = [
    ['website', '3 Page Custom Website'],
    ['website-6', '6 Page Custom Website'],
    ['website-9', '9 Page Custom Website'],
    ['website-catalog', 'Catalogue Website'],
    ['ecommerce', 'E-commerce Website, Basic'],
  ];

  test('each package card shows its catalogue price and its catalogue includes list', () => {
    const html = pageHtml();
    const text = visibleText(html);
    for (const [id, name] of CARDS) {
      const item = findPriceItem(id);
      assert.ok(item);
      const card = content.PACKAGES.find((p) => p.name === name);
      assert.ok(card, `no card named ${name}`);
      assert.equal(card.price, money(id));
      assert.deepEqual(card.features, item.includes);
      assert.ok(html.includes(`>${money(id)}<`), `${name} does not show ${money(id)}`);
      for (const line of item.includes) assert.ok(text.includes(line), `${name} is missing "${line}"`);
    }
  });

  test('every rand amount on the page, in the text and in the JSON-LD, is in the catalogue', () => {
    const html = pageHtml();
    const found = [...amountsIn(visibleText(html)), ...amountsIn(JSON.stringify(jsonLdBlocks(html)))];
    assert.ok(found.length > 20);
    const strays = [...new Set(found.filter((n) => !CATALOGUE_AMOUNTS.has(n)))];
    assert.deepEqual(strays, []);
  });

  test('the page and its data file type no amount and keep no copy of the price helpers', () => {
    for (const file of ['content.ts', 'page.tsx', 'layout.tsx']) {
      const code = codeOf(file);
      assert.deepEqual(amountsIn(code), [], `${file} types a rand amount`);
      assert.ok(!/formatPrice|toLocaleString/.test(code), `${file} formats prices itself`);
    }
  });

  test('"From" stays "from": the three-page price and the custom application read as starting prices', () => {
    const text = visibleText(pageHtml());
    for (const id of ['website', 'custom-web-app', 'ads-landing-page']) {
      assert.ok(text.includes(money(id)) || text.includes(money(id).replace(/^From /, 'from ')), id);
    }
    assert.ok(!/Starting at R/.test(text));
  });

  test('the package table gives each business a package and a catalogue price', () => {
    const html = pageHtml();
    const heads = [...html.matchAll(/<th\b[^>]*scope="col"[^>]*>([\s\S]*?)<\/th>/g)].map((m) => visibleText(m[1]));
    assert.deepEqual(heads, ['Your business', 'Look at', 'Price']);
    assert.equal(content.FIT.length, 6);
    const text = visibleText(html);
    for (const row of content.FIT) {
      assert.ok(row.price.length > 0);
      assert.ok(text.includes(row.price), row.price);
      for (const n of amountsIn(row.price)) assert.ok(CATALOGUE_AMOUNTS.has(n));
    }
  });

  test('the landing page sentence uses the campaign landing page price and links to where it is listed', () => {
    const text = visibleText(pageHtml());
    const item = findPriceItem('ads-landing-page');
    assert.ok(item);
    assert.ok(text.includes(`from R${(item.amount as number).toLocaleString('en-ZA').replace(/\s/g, ',')}`));
    assert.ok(!/quoted on the brief rather than from a fixed package/i.test(text));
    assert.ok(anchors(pageHtml()).some((a) => a.href === item.url), `no link to ${item.url}`);
  });

  test('the copywriting price links to the copywriting page', () => {
    const item = findPriceItem('copywriting');
    assert.ok(item);
    assert.ok(anchors(pageHtml()).some((a) => a.href === item.url), `no link to ${item.url}`);
  });
});

// ── payment terms ────────────────────────────────────────────────────────────

describe('website prices page: payment terms follow the quote terms', () => {
  test('the deposit, the days and the handover wording match terms.ts', () => {
    const deposit = /(\d+)% deposit/.exec(QUOTE_TERMS)?.[1];
    const days = /valid for (\d+) days/.exec(QUOTE_TERMS)?.[1];
    assert.ok(deposit && days);
    const text = visibleText(pageHtml());
    assert.ok(text.includes(`${deposit}% deposit`));
    assert.ok(text.includes(`valid for ${days} days from issue`));
    assert.ok(text.includes('balance is due on handover'));
    assert.ok(/balance is due on handover/.test(QUOTE_TERMS));
    assert.ok(content.PAYMENT_PARAGRAPH.includes(`${deposit}% deposit`));
  });

  test('revisions use the catalogue wording only', () => {
    const text = visibleText(pageHtml());
    const changes = STANDARD_INCLUSIONS.find((l) => l.startsWith('Two rounds of changes'));
    assert.ok(changes && text.includes(changes));
    assert.ok(!/three rounds|3 rounds|four rounds|4 rounds|unlimited/i.test(text));
  });
});

// ── rules the owner set ──────────────────────────────────────────────────────

describe('website prices page: copy rules', () => {
  const text = visibleText(pageHtml());

  test('no visible 2026, and 2027 is on the page', () => {
    assert.ok(!/2026/.test(text), '2026 is visible');
    assert.ok(text.includes('2027'));
  });

  test('none of the removed or unsupported claims is back', () => {
    const banned: Array<[RegExp, string]> = [
      [/free consultation/i, 'free consultation'],
      [/\bVAT\b/i, 'a VAT statement'],
      [/unlimited|24\/7|free support/i, 'unlimited, 24/7 or free support'],
      [/turnaround|\brush\b|\bweeks?\b/i, 'a turnaround or rush claim'],
      [/training session|support period|months? support|support included/i, 'training or support periods'],
      [/you own|who owns|ownership|native files|editable/i, 'a file or website ownership statement'],
      [/\b(Figma|Photoshop|PSD)\b/, 'a software brand'],
      [/no travel charge/i, 'a travel claim'],
      [/\bCatalog\b/, 'US spelling of catalogue'],
    ];
    for (const [pattern, what] of banned) assert.ok(!pattern.test(text), `the page says ${what}`);
  });

  test('no hype words from the style rules', () => {
    const hype =
      /\b(elevate|seamless(ly)?|leverage|cutting-edge|world-class|unlock|tailored|bespoke|passionate|holistic|dynamic|vibrant|robust|game-changing)\b|look no further|in today's digital landscape/i;
    assert.ok(!hype.test(text), hype.exec(text)?.[0]);
  });

  test('coverage is in person at the Pretoria studio and remote elsewhere', () => {
    assert.ok(text.includes('in person at our studio in Waterkloof Glen, Pretoria'));
    assert.ok(/work with clients elsewhere remotely/.test(text));
  });

  test('nothing starts hidden', () => {
    const html = pageHtml();
    assert.ok(!/opacity-0|max-h-0|opacity:\s*0(?![\d.])|display:\s*none|visibility:\s*hidden/.test(html));
    assert.ok(!/<[^>]+\shidden[\s>=]/.test(html), 'an element has the hidden attribute');
  });

  test('the section that says "every quoted price" lists only what every quote carries', () => {
    assert.deepEqual(content.INCLUDED_IN_PRICE, [
      STANDARD_INCLUSIONS.find((l) => l.startsWith('Two rounds of changes')),
      STANDARD_INCLUSIONS.find((l) => l.startsWith('One designer stays')),
    ]);
    const paid = content.PAID_SEPARATELY.map((i) => i.text).join(' | ');
    assert.ok(!/custom web application/i.test(paid), 'custom web applications have their own card');
  });

  test('SEO setup is claimed for each business package only as the catalogue lists it', () => {
    // The three-page package lists "Basic SEO setup"; the six- and nine-page packages list "SEO setup and analytics".
    assert.ok(findPriceItem('website')?.includes.includes('Basic SEO setup'));
    assert.ok(findPriceItem('website-6')?.includes.includes('SEO setup and analytics'));
    assert.ok(findPriceItem('website-9')?.includes.includes('SEO setup and analytics'));
    const sentence =
      'All three business packages include responsive design and content management. The three-page package includes basic SEO setup. The six- and nine-page packages include SEO setup and analytics.';
    assert.ok(content.INTRO.includes(sentence), 'the intro does not carry the sentence');
    const faq = content.FAQS.find((f) => /business website packages include/i.test(f.question));
    assert.ok(faq?.answer.startsWith(sentence), 'the packages question does not start with the sentence');
    assert.ok(text.includes(sentence));
    // Never one flat SEO claim for all three packages.
    assert.ok(!/responsive design, content management and SEO setup/i.test(text), 'the old flat claim is back');
    // Analytics is in the catalogue only for the six- and nine-page packages (the package cards list it
    // as a catalogue line, so this reads the page's own sentences: the intro and the answers).
    const prose = [content.INTRO, ...content.FAQS.map((f) => f.answer)].join(' ');
    const claims = prose.split(/(?<=\.)\s+/).filter((part) => /analytics/i.test(part));
    assert.ok(claims.length >= 2, 'the analytics scope is said in the intro and in the answer');
    for (const s of claims) assert.ok(/six- and nine-page/.test(s), `analytics claimed without its scope: ${s}`);
  });
});

// ── accessibility ────────────────────────────────────────────────────────────

describe('website prices page: accessibility', () => {
  test('the five enquiry buttons have different accessible names that start with the visible label and name the package once', () => {
    // The visible label is short ("Get started"). GetStartedButton sets the accessible name to
    // "<label>: <package>", so a screen reader's list of buttons tells the five cards apart (WCAG 2.5.3).
    const buttons = [...pageHtml().matchAll(/<button\b([^>]*aria-haspopup="dialog"[^>]*)>([\s\S]*?)<\/button>/g)].map((m) => ({
      visible: visibleText(m[2]),
      name: decode(/aria-label="([^"]*)"/.exec(m[1])?.[1] ?? visibleText(m[2])),
    }));
    assert.equal(buttons.length, content.PACKAGES.length);
    const names = buttons.map((b) => b.name);
    assert.equal(new Set(names).size, names.length, `duplicate button names: ${names.join(' | ')}`);
    content.PACKAGES.forEach((pkg, i) => {
      assert.ok(buttons[i].name.includes(pkg.name), `${buttons[i].name} does not name ${pkg.name}`);
      assert.equal(names[i].split(pkg.name).length - 1, 1, `${names[i]} names the package more than once`);
      assert.ok(names[i].startsWith(buttons[i].visible), `${names[i]} does not start with the visible label "${buttons[i].visible}"`);
    });
  });

  test('links to the web design page are underlined and use the descriptive anchors', () => {
    const links = anchors(pageHtml()).filter((a) => a.href.split('#')[0] === content.PILLAR_PATH);
    assert.ok(links.length >= 6, `${links.length} links to the web design page`);
    // A standalone "underline" class. "hover:underline" alone shows the line only on hover.
    for (const link of links) {
      assert.ok(link.className.split(/\s+/).includes('underline'), `"${link.text}" is told apart by colour alone`);
    }
    const texts = links.map((l) => l.text.toLowerCase());
    for (const wanted of [
      'web design in pretoria',
      'how a website project runs',
      'who holds the domain, hosting and logins',
      'web design studio in waterkloof glen',
    ]) {
      assert.ok(texts.includes(wanted), `no link with the anchor "${wanted}"`);
    }
    assert.ok(links.some((l) => l.href === content.PILLAR_PROCESS));
    assert.ok(links.some((l) => l.href === content.PILLAR_OWNERSHIP));
    assert.ok(links.some((l) => l.href === content.PILLAR_DESIGN_OR_DEVELOPMENT));
  });
});
