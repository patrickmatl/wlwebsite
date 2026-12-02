/**
 * The /web-design-pretoria page: the rules it has to keep.
 *
 * The page is the studio's own web design page, next to a past Google manual
 * action for thin templated city pages, so most of these tests protect the
 * rules the owner set: catalogue prices only, nothing hidden, one FAQ that the
 * schema repeats exactly, coverage wording, no file-ownership promises and no
 * claims the catalogue does not make.
 *
 * It renders the real component to HTML, so it checks what a visitor and a
 * crawler get, not just the data file. Node's built-in runner, through tsx:
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { ALL_ITEMS, STANDARD_INCLUSIONS, findPriceItem } from '@/data/pricing';
import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from '@/data/business';
import { AREA_PAGES, WEB_DESIGN_AREAS } from '@/data/area-pages';
import { caseStudiesFor } from '@/data/case-studies';
import { clusterIdsForPath, guidesForPath } from '@/data/guide-clusters';
import {
  BYLINE,
  PILLAR,
  PILLAR_PUBLISHED,
  PILLAR_UPDATED,
  PILLAR_URL,
  PILLAR_YEAR,
  STANDARD_TERMS_QUOTED,
  STANDARD_TERMS_SENTENCE,
  pillarJsonLd,
} from '@/data/web-design-pillar';
import { WEB_PACKAGES, catalogueIncludes, includesLine } from '@/data/web-packages';
import { Inline, catalogueText, fillPrices, linkTargets, plainText } from '@/lib/inline-links';
import WebDesignPillar from '@/components/WebDesignPillar';
import { metadata } from '@/app/web-design-pretoria/page';

// The components in this repo are written for the automatic JSX runtime. tsx
// compiles them with the classic one, so React has to be in scope to render them here.
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();

// ── helpers ──────────────────────────────────────────────────────────────────

let cachedHtml: string | undefined;
function pageHtml(): string {
  if (cachedHtml === undefined) cachedHtml = renderToStaticMarkup(React.createElement(WebDesignPillar));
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

const squash = (s: string) => s.replace(/\s+/g, '');

/** Sentences, one per line break or full stop, so a heading cannot run into the sentence after it. */
const sentencesOf = (text: string) => text.split('\n').flatMap((line) => line.split(/(?<=[.!?])\s+/));

/** A catalogue standard, found by how it starts and never by its position, the way the page finds it. */
function standard(startsWith: string): string {
  const line = STANDARD_INCLUSIONS.find((l) => l.startsWith(startsWith));
  assert.ok(line, `pricing.ts has no standard starting "${startsWith}"`);
  return line;
}

function stringsIn(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => stringsIn(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => stringsIn(v, out));
  return out;
}

/** Same pattern the guard test uses: R1,234 · R 1 234 · R1234 · R1,234.00 */
const RAND = /(?<![A-Za-z0-9])R\s?(\d{1,3}(?:[ ,  ]\d{3})+|\d{3,})(?:\.\d{2})?(?!\d)/g;
const amountsIn = (text: string) =>
  [...text.matchAll(RAND)].map((m) => Number(m[1].replace(/[^\d]/g, '')));
const CATALOGUE_AMOUNTS = new Set(ALL_ITEMS.map((i) => i.amount).filter((a): a is number => a !== null));

function sourceOf(rel: string): string {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

/** Source without comments, so a doc comment that mentions a token or a price is not scanned. */
function codeOf(rel: string): string {
  return sourceOf(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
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

function hrefsIn(html: string): string[] {
  return [...html.matchAll(/href="([^"]+)"/g)].map((m) => decode(m[1]));
}

// ── metadata ─────────────────────────────────────────────────────────────────

describe('web design page: metadata', () => {
  test('the title is 60 characters or fewer and says Web Design Pretoria and the year from PILLAR_YEAR', () => {
    assert.ok(PILLAR.metaTitle.length <= 60, `${PILLAR.metaTitle.length} characters`);
    assert.ok(PILLAR.metaTitle.includes('Web Design Pretoria'));
    assert.equal(PILLAR_YEAR, '2027', 'owner decision: titles say 2027 until the year changes');
    assert.ok(PILLAR.metaTitle.includes(PILLAR_YEAR));
    assert.ok(!PILLAR.metaTitle.includes('2026'));
    assert.ok(PILLAR.metaTitle.includes(`Since ${BUSINESS.foundedYear}`));
    assert.equal(BUSINESS.foundedYear, 2013);
  });

  test('the description is 155 characters or fewer, with each amount next to its own product', () => {
    const d = PILLAR.metaDescription;
    assert.ok(d.length <= 155, `${d.length} characters`);
    assert.ok(d.includes(`Business websites ${catalogueText('website')}`), d);
    assert.ok(d.includes(`online shops from ${catalogueText('ecommerce')}`), d);
    assert.deepEqual(amountsIn(d).filter((n) => !CATALOGUE_AMOUNTS.has(n)), []);
    assert.ok(!d.includes('2026'));
  });

  test('the route sets an absolute title, its own canonical and a restated openGraph', () => {
    const title = metadata.title as { absolute: string };
    assert.equal(title.absolute, PILLAR.metaTitle);
    assert.equal(metadata.description, PILLAR.metaDescription);
    assert.equal(metadata.alternates?.canonical, 'https://wlcreationx.co.za/web-design-pretoria');
    assert.equal(PILLAR_URL, 'https://wlcreationx.co.za/web-design-pretoria');
    const og = metadata.openGraph as {
      title: string;
      url: string;
      siteName: string;
      locale: string;
      type: string;
      images: { url: string; width: number; height: number; alt: string }[];
    };
    assert.equal(og.title, PILLAR.metaTitle);
    assert.equal(og.url, PILLAR_URL);
    assert.equal(og.siteName, BUSINESS.name);
    assert.equal(og.locale, 'en_ZA');
    assert.equal(og.type, 'website');
    assert.deepEqual(og.images, [PILLAR.ogImage]);
    assert.deepEqual((metadata.twitter as { images: string[] }).images, [PILLAR.ogImage.url]);
    assert.equal((metadata.twitter as { card: string }).card, 'summary_large_image');
    // The root layout's index, follow settings are inherited.
    assert.equal(metadata.robots, undefined);
  });

  test('the share image alt text describes the image, which is the site-wide text card, not the page heading', () => {
    assert.equal(PILLAR.ogImage.width, 1200);
    assert.equal(PILLAR.ogImage.height, 630);
    assert.ok(PILLAR.ogImage.alt.trim().length > 10);
    assert.notEqual(PILLAR.ogImage.alt, PILLAR.h1);
    // The card reads "Graphic Design Company, Pretoria, South Africa". A dedicated web design card
    // would change the url and the alt together, and this check with them.
    if (PILLAR.ogImage.url === '/images/og-image.jpg') {
      assert.match(PILLAR.ogImage.alt, /Graphic Design Company/);
      assert.ok(fs.existsSync(path.join(ROOT, 'public', PILLAR.ogImage.url)), 'the share image file is missing');
    }
  });
});

// ── prices ───────────────────────────────────────────────────────────────────

describe('web design page: prices', () => {
  test('the data file types no rand amount: every price is a catalogue token', () => {
    assert.deepEqual(amountsIn(codeOf('src/data/web-design-pillar.ts')), []);
    assert.deepEqual(amountsIn(codeOf('src/data/web-packages.ts')), []);
    assert.deepEqual(amountsIn(codeOf('src/components/WebDesignPillar.tsx')), []);
  });

  test('every token in the copy is a catalogue item with an amount', () => {
    const src = codeOf('src/data/web-design-pillar.ts');
    const tokens = [...src.matchAll(/\{\{price:([a-z0-9-]+)\}\}/g)];
    assert.ok(tokens.length > 20, `only ${tokens.length} tokens found`);
    for (const m of tokens) {
      const item = findPriceItem(m[1]);
      assert.ok(item, `no catalogue item "${m[1]}"`);
      assert.ok(item.amount !== null, `"${m[1]}" has no amount`);
    }
  });

  test('"from" is never typed in front of a token for a "from" item, because the token already says it', () => {
    const src = codeOf('src/data/web-design-pillar.ts');
    for (const m of src.matchAll(/\{\{price:([a-z0-9-]+)\}\}/g)) {
      if (findPriceItem(m[1])?.unit !== 'from') continue;
      const before = src.slice(Math.max(0, (m.index ?? 0) - 8), m.index);
      assert.ok(!/from\s*$/i.test(before), `"${m[1]}" is written after the word from: ${before}${m[0]}`);
    }
  });

  test('a token prints the catalogue amount with commas and the catalogue unit wording', () => {
    const grouped = (n: number) => n.toLocaleString('en-ZA').replace(/(\d)[\s  ](?=\d)/g, '$1,');
    const six = findPriceItem('website-6');
    assert.ok(six && six.amount !== null);
    assert.equal(fillPrices('{{price:website-6}}'), `R${grouped(six.amount)}`);
    assert.match(fillPrices('A site {{price:website}}.'), /^A site from R\d/);
    assert.match(fillPrices('{{price:website}}'), /^From R\d/);
    assert.match(fillPrices('One. {{price:website}}'), /^One\. From R\d/);
    assert.match(fillPrices('{{price:maintenance-essential}}'), /^R[\d,]+\/month$/);
    assert.match(fillPrices('{{price:copywriting}}'), /^R[\d,]+ per page$/);
    assert.ok(!/[  ]/.test(fillPrices('{{price:custom-enterprise-system}}')));
  });

  test('an unknown token fails loudly instead of printing nothing', () => {
    assert.throws(() => fillPrices('{{price:no-such-item}}'), /no-such-item/);
    assert.throws(() => plainText('{{price:no-such-item}}'), /no-such-item/);
    // An item with no amount cannot be shown as a price.
    const unpriced = ALL_ITEMS.find((i) => i.amount === null);
    if (unpriced) assert.throws(() => fillPrices(`{{price:${unpriced.id}}}`), /no amount/);
  });

  test('every rand amount on the rendered page is a catalogue amount', () => {
    const text = visibleText(pageHtml());
    const found = amountsIn(text);
    assert.ok(found.length >= 25, `only ${found.length} amounts on the page`);
    assert.deepEqual([...new Set(found.filter((n) => !CATALOGUE_AMOUNTS.has(n)))], []);
    assert.ok(!/undefined|NaN|Quoted on request/.test(text));
  });

  test('every package price in the table and the JSON-LD matches the catalogue', () => {
    const text = visibleText(pageHtml());
    const offers = (pillarJsonLd()[1] as { hasOfferCatalog: { itemListElement: { name: string; price?: number; priceSpecification?: { minPrice: number } }[] } })
      .hasOfferCatalog.itemListElement;
    assert.equal(offers.length, WEB_PACKAGES.length);
    for (const pkg of WEB_PACKAGES) {
      const item = findPriceItem(pkg.id);
      assert.ok(item && item.amount !== null, pkg.id);
      assert.ok(text.includes(pkg.label), `${pkg.label} is not in the table`);
      const offer = offers.find((o) => o.name === pkg.label);
      assert.ok(offer, `no Offer for ${pkg.label}`);
      const amount = item.unit === 'from' ? offer.priceSpecification?.minPrice : offer.price;
      assert.equal(amount, item.amount, pkg.label);
    }
  });

  test('what each package includes is the catalogue list, word for word', () => {
    const text = visibleText(pageHtml());
    for (const pkg of WEB_PACKAGES) {
      for (const line of catalogueIncludes(pkg.id)) {
        assert.ok(text.includes(line), `"${line}" (${pkg.id}) is missing from the includes table`);
      }
    }
  });

  // The area pages show one shop tier on a card, with no Basic or Advanced card beside it, so a
  // catalogue line that says "Everything in the Basic package" has to say what that package holds.
  test('a one-tier card spells out the package a catalogue line points at, in the catalogue words', () => {
    const basic = catalogueIncludes('ecommerce').map((l) => l.toLowerCase()).join('; ');
    const advanced = includesLine('ecommerce-advanced');
    assert.ok(advanced.includes(`everything in the Basic package (${basic})`), advanced);
    for (const line of catalogueIncludes('ecommerce-advanced').filter((l) => !/^everything in/i.test(l))) {
      assert.ok(advanced.includes(line.toLowerCase()), `"${line}" is missing from: ${advanced}`);
    }
    const premium = includesLine('ecommerce-premium');
    assert.ok(premium.includes(`everything in the Advanced package (${basic}; `), premium);
    // Lines that point at nothing are untouched: the same words as the catalogue, lower-cased.
    assert.equal(includesLine('website-6'), `Includes: ${catalogueIncludes('website-6').map((l) => (/^[A-Z][a-z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l)).join('; ')}.`);
    for (const area of AREA_PAGES) {
      for (const service of area.services) {
        const bare = /everything in the \w+ package(?! \()/i.exec(service.body);
        assert.equal(bare, null, `${area.slug}: "${service.title}" points at a package it does not list: ${service.body}`);
      }
    }
  });
});

// ── FAQ ──────────────────────────────────────────────────────────────────────

describe('web design page: FAQ', () => {
  const faqNodes = () =>
    (pillarJsonLd()[2] as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] }).mainEntity;

  test('there are ten questions, each with an answer', () => {
    assert.equal(PILLAR.faqs.length, 10);
    for (const f of PILLAR.faqs) {
      assert.ok(f.q.trim().endsWith('?'), f.q);
      assert.ok(plainText(f.a).trim().length > 60, `short answer: ${f.q}`);
    }
    assert.equal(new Set(PILLAR.faqs.map((f) => f.q)).size, 10);
  });

  test('the FAQPage JSON-LD is built from the same array as the visible FAQ', () => {
    const nodes = faqNodes();
    assert.equal(nodes.length, PILLAR.faqs.length);
    PILLAR.faqs.forEach((f, i) => {
      assert.equal(nodes[i].name, f.q);
      assert.equal(nodes[i].acceptedAnswer.text, plainText(f.a));
    });
  });

  test('every question and answer in the schema is visible on the rendered page', () => {
    const html = pageHtml();
    const visible = squash(visibleText(html));
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const faq = ld.flat().find((n: { '@type': string }) => n['@type'] === 'FAQPage') as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    assert.equal(faq.mainEntity.length, 10);
    for (const q of faq.mainEntity) {
      assert.ok(visible.includes(squash(q.name)), `question not visible: ${q.name}`);
      assert.ok(visible.includes(squash(q.acceptedAnswer.text)), `answer not visible: ${q.name}`);
    }
    // The visible list has exactly as many question headings as the schema has questions.
    const faqSection = html.slice(html.indexOf('id="faq"'));
    const headings = faqSection.slice(0, faqSection.indexOf('</section>')).match(/<h3[ >]/g) ?? [];
    assert.equal(headings.length, faq.mainEntity.length);
  });
});

// ── JSON-LD ──────────────────────────────────────────────────────────────────

describe('web design page: structured data', () => {
  const nodes = () => {
    const ld = [...pageHtml().matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    return ld.flat() as Record<string, unknown>[];
  };

  test('exactly one WebPage, one Service and one FAQPage, and nothing else', () => {
    assert.deepEqual(nodes().map((n) => n['@type']).sort(), ['FAQPage', 'Service', 'WebPage']);
  });

  test('no BreadcrumbList (the root layout emits it) and no review markup', () => {
    const json = JSON.stringify(nodes());
    assert.ok(!json.includes('BreadcrumbList'));
    assert.ok(!/Review|AggregateRating|Rating/.test(json));
    assert.ok(!/<script type="application\/ld\+json">[^<]*"BreadcrumbList"/.test(pageHtml()));
  });

  test('the nodes point at the one real business and the page itself', () => {
    const [webPage, service] = nodes() as { [k: string]: unknown }[];
    assert.equal(webPage['@id'], `${PILLAR_URL}#webpage`);
    assert.equal(webPage.url, PILLAR_URL);
    assert.deepEqual(webPage.isPartOf, { '@id': `${BUSINESS.url}/#website` });
    assert.deepEqual(webPage.about, { '@id': `${PILLAR_URL}#service` });
    assert.deepEqual(service.provider, { '@id': `${BUSINESS.url}/#business` });
    assert.deepEqual(service.areaServed, JSON.parse(JSON.stringify(BUSINESS.areaServed)));
  });

  test('dates are real dates in the data only, and the page itself shows none', () => {
    const webPage = nodes().find((n) => n['@type'] === 'WebPage') as { datePublished: string; dateModified: string };
    assert.match(webPage.datePublished, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(webPage.dateModified, /^\d{4}-\d{2}-\d{2}$/);
    // They come from the two constants, which are set to the deploy date when the page ships.
    assert.equal(webPage.datePublished, PILLAR_PUBLISHED);
    assert.equal(webPage.dateModified, PILLAR_UPDATED);
    assert.ok(!Number.isNaN(Date.parse(PILLAR_PUBLISHED)) && !Number.isNaN(Date.parse(PILLAR_UPDATED)), 'not real dates');
    assert.ok(PILLAR_UPDATED >= PILLAR_PUBLISHED, 'a page cannot be modified before it was published');
    const text = visibleText(pageHtml());
    assert.ok(!/\b\d{4}-\d{2}-\d{2}\b/.test(text));
    assert.ok(
      !/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}\b/.test(text),
      'a month and year is visible',
    );
  });
});

// ── what is on the page ──────────────────────────────────────────────────────

describe('web design page: structure and links', () => {
  test('one H1, and the byline reads exactly as the owner set it', () => {
    const html = pageHtml();
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
    assert.equal(BYLINE, 'Published and maintained by WL CreationX');
    assert.ok(visibleText(html).includes(BYLINE));
    assert.ok(!/written by/i.test(visibleText(html)));
  });

  test('the section ids other pages link to exist, and every in-page anchor has a target', () => {
    const html = pageHtml();
    const idList = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const ids = new Set(idList);
    assert.equal(ids.size, idList.length, 'an id is used twice');
    for (const id of [
      'what-you-get',
      'design-or-development',
      'included',
      'process',
      'ownership',
      'found-on-google',
      'after-launch',
      'where-we-work',
      'one-studio',
      'faq',
    ]) {
      assert.ok(ids.has(id), `missing section id "${id}"`);
    }
    for (const href of hrefsIn(html).filter((h) => h.startsWith('#'))) {
      assert.ok(ids.has(href.slice(1)), `anchor ${href} has no target`);
    }
  });

  test('the proof block shows only when permitted web case studies exist, and none are invented', () => {
    const html = pageHtml();
    const permitted = caseStudiesFor('web').length;
    assert.equal(html.includes('id="our-work"'), permitted > 0);
    assert.equal(html.includes('Websites we have built'), permitted > 0);
    assert.ok(!/<img[ >]/.test(html), 'the page uses no images, so none can misdescribe the studio');
  });

  test('every internal link points at a page that exists', () => {
    const internal = [...new Set(hrefsIn(pageHtml()).filter((h) => h.startsWith('/')))];
    assert.ok(internal.length >= 25, `only ${internal.length} internal links`);
    const dead = internal.filter((h) => !routeExists(h));
    assert.deepEqual(dead, []);
    assert.ok(!internal.some((h) => h.includes('?service=')), 'no ?service= links');
  });

  test('it links to the price pages, the logo, branding and company profile pages, the spokes and the guides', () => {
    const hrefs = new Set(hrefsIn(pageHtml()));
    for (const href of [
      '/pricing/website-design-pretoria',
      '/pricing/ecommerce-pretoria',
      '/pricing/custom-development-pretoria',
      '/pricing/website-maintenance-pretoria',
      '/pricing/seo-pretoria',
      '/logo-design-pretoria',
      '/branding-solutions-pretoria',
      '/company-profile-design-pretoria',
      '/photography-services-pretoria',
      '/get-in-touch-pretoria',
      '/service-areas-pretoria',
    ]) {
      assert.ok(hrefs.has(href), `no link to ${href}`);
    }
    for (const area of WEB_DESIGN_AREAS) {
      assert.ok(hrefs.has(`/${area.slug}`), `no link to the ${area.slug} page`);
    }
    const guides = [...hrefs].filter((h) => h.startsWith('/creative-industry-blog-pretoria/'));
    assert.ok(guides.length >= 6, `only ${guides.length} guides linked`);
  });

  test('link text is descriptive', () => {
    const labels = [...pageHtml().matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)].map((m) => visibleText(m[1]));
    for (const label of labels) {
      assert.ok(label.length >= 3, `link text "${label}" is too short`);
      assert.ok(!/^(click here|here|read more|more|link)$/i.test(label), `link text "${label}"`);
    }
  });

  test('every link in the copy points at a page or section that exists, including copy that shows only sometimes', () => {
    const targets = stringsIn(PILLAR).flatMap((s) => linkTargets(s));
    assert.ok(targets.length >= 30, `only ${targets.length} links in the copy`);
    const ids = new Set([...pageHtml().matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    ids.add(PILLAR.ourWork.id); // renders only when permitted web case studies exist
    for (const t of targets) {
      if (t.startsWith('#')) assert.ok(ids.has(t.slice(1)), `no section for ${t}`);
      else assert.ok(t.startsWith('/') && routeExists(t), `dead link in the copy: ${t}`);
    }
  });

  test('the heading outline is flat: no section sits inside another, and each holds one h2 at most', () => {
    const html = pageHtml();
    const sections = [...html.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)].map((m) => m[1]);
    assert.ok(sections.length >= 12, `only ${sections.length} sections`);
    assert.equal((html.match(/<section\b/g) ?? []).length, (html.match(/<\/section>/g) ?? []).length);
    for (const s of sections) {
      assert.ok(!/<section\b/.test(s), 'a section is nested inside another section');
      assert.ok((s.match(/<h2[ >]/g) ?? []).length <= 1, 'one section holds two h2 headings');
    }
  });

  test('the map block follows the "where we work" section, and the call to action stays under that section', () => {
    const html = pageHtml();
    const start = html.indexOf('id="where-we-work"');
    assert.ok(start > 0, 'no where-we-work section');
    const end = html.indexOf('</section>', start);
    const map = html.indexOf('id="find-us-heading"');
    assert.ok(map > end, 'the map block sits inside the where-we-work section');
    const cta = html.indexOf(PILLAR.whereWeWork.ctaLabel);
    assert.ok(cta > start && cta < end, 'the "Book a time" call to action falls under the map heading');
  });

  test('the page says "website design" and "website developers" in its own words, not only inside link text', () => {
    const outsideLinks = visibleText(pageHtml().replace(/<a [^>]*>[\s\S]*?<\/a>/g, ' '));
    assert.ok(/website design/i.test(outsideLinks), 'website design appears only in link text');
    assert.ok(/website developers/i.test(outsideLinks), 'website developers appears only in link text');
    assert.ok(/web design company/i.test(outsideLinks), 'web design company is missing');
  });

  test('the root layout can show the guides block under this page', () => {
    assert.ok(clusterIdsForPath('/web-design-pretoria').length > 0);
    assert.ok(guidesForPath('/web-design-pretoria').length > 0);
  });

  test('the page is a server component with no animation and nothing hidden', () => {
    for (const rel of [
      'src/app/web-design-pretoria/page.tsx',
      'src/components/WebDesignPillar.tsx',
      'src/data/web-design-pillar.ts',
      'src/data/web-packages.ts',
      'src/lib/inline-links.tsx',
    ]) {
      const src = sourceOf(rel);
      assert.ok(!/framer-motion/.test(src), `${rel} imports framer-motion`);
      assert.ok(!/['"]use client['"]/.test(src), `${rel} is a client component`);
    }
    const html = pageHtml();
    const classes = new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
    for (const bad of ['hidden', 'invisible', 'opacity-0', 'max-h-0', 'h-0', 'scale-0']) {
      assert.ok(!classes.has(bad), `a "${bad}" class hides text`);
    }
    assert.ok(!/style="[^"]*(opacity:\s*0|display:\s*none|visibility:\s*hidden)/.test(html));
    assert.ok(!/<details[ >]/.test(html), 'a collapsed block would hide text');
  });
});

// ── the rules in the copy ────────────────────────────────────────────────────
//
// Negative rules (nothing banned, nothing promised) are checked against this
// page's own copy: every string in the data file, as a reader gets it. The text
// the page pulls from other files (catalogue "includes" lines, the names of the
// area pages, the map block) is checked where it lives. Positive rules (this
// fact is on the page) are checked against the rendered HTML.

describe('web design page: copy rules', () => {
  // The copy as a reader gets it: tokens filled, link targets dropped.
  const copy = () => stringsIn(PILLAR).map((s) => plainText(s)).join('\n');
  const rendered = () => visibleText(pageHtml());

  test('no 2026 or 2016 in the copy or on the page, and 2013 is the founding year', () => {
    for (const text of [copy(), rendered()]) {
      assert.ok(!/2026/.test(text), '2026 is visible');
      assert.ok(!/2016/.test(text), '2016 belongs on the About page only');
    }
    assert.ok(rendered().includes('since 2013'));
    assert.equal(BUSINESS.foundedYear, 2013);
  });

  test('coverage: any sentence about travel says it is costed and agreed first, with no figure', () => {
    const sentences = copy().split(/(?<=[.!?])\s+/);
    const travel = sentences.filter((s) => /travel/i.test(s));
    assert.ok(travel.length >= 2, 'the page should say how travel works');
    for (const s of travel) {
      assert.ok(/costed and agreed/.test(s), `travel sentence lacks "costed and agreed": ${s}`);
      assert.ok(!/R\s?\d/.test(s), `travel figure: ${s}`);
    }
    assert.ok(!/no (extra |additional )?travel (charge|cost|fee)/i.test(copy()));
    assert.ok(!/at no (extra |additional )?(travel )?cost/i.test(copy()));
  });

  test('coverage: in person at the studio, remote elsewhere', () => {
    assert.ok(rendered().includes('Meetings happen there'));
    assert.ok(rendered().includes('Everywhere else in South Africa we work remotely'));
    assert.ok(!/at your office|at your premises|we (come|travel|drive) to you/i.test(copy()));
    assert.ok(!/Gauteng|Sandton/.test(copy()), 'coverage wording drifted');
  });

  test('file ownership: only the catalogue sentence, word for word, and nothing like "you own the files"', () => {
    const sentence = standard('You own the artwork');
    // The page finds the sentence by how it starts, so reordering pricing.ts cannot publish another one.
    assert.equal(STANDARD_TERMS_SENTENCE, sentence);
    assert.match(STANDARD_TERMS_SENTENCE, /^You own the artwork on final payment/);
    assert.ok(rendered().includes(sentence));
    const without = copy().split(sentence).join(' ');
    // "owns" and "owned" are ownership claims. "your own phone" and "its own title" are not.
    const claims = without.replace(/\b(your|its|their|our|my)\s+own\b/gi, ' ');
    assert.ok(!/\bowns?\b|\bowned\b/i.test(claims), 'an ownership claim outside the catalogue sentence');
    assert.ok(!/you own the (files|site|website|design)/i.test(copy()));
    assert.ok(!/files you own|own the files|native|editable|source files|open[- ]file/i.test(without));
    assert.ok(!/Figma|Photoshop|\bPSD\b|Illustrator|InDesign|Canva|\bAI\b/.test(copy()), 'a software name is in the copy');
  });

  test('the catalogue sentence is printed as it stands, in one quote style, with nothing added inside the marks', () => {
    const sentence = standard('You own the artwork');
    assert.equal(STANDARD_TERMS_QUOTED, `“${sentence}”`);
    assert.equal(PILLAR.ownership.standardTermsQuoted, STANDARD_TERMS_QUOTED);
    const blockquote = pageHtml().match(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/);
    assert.ok(blockquote, 'no blockquote');
    assert.equal(decode(blockquote[1]), STANDARD_TERMS_QUOTED, 'the quote is not exactly the catalogue sentence');
    // The same quote in the FAQ answer, with the full stop after the closing mark.
    assert.ok(rendered().includes(`${STANDARD_TERMS_QUOTED}.`), 'the FAQ quote differs from the blockquote');
    assert.ok(!rendered().includes('"'), 'a straight double quote is visible: use the curly marks the page uses');
  });

  test('the headings and questions never say "owns": the domain, hosting and logins are "held"', () => {
    const questions = PILLAR.faqs.map((f) => f.q);
    assert.ok(questions.includes('Who holds the domain, the hosting and the logins?'));
    const headings = [PILLAR.ownership.heading, PILLAR.ownership.tocLabel, ...questions].join('\n');
    assert.ok(!/\bowns?\b|\bowned\b/i.test(headings), 'a heading or question uses "owns"');
  });

  test('the catalogue standards are quoted as they stand', () => {
    assert.ok(rendered().includes(standard('One designer stays') + '.'), 'one designer sentence');
    assert.ok(standard('Two rounds of changes'), 'the two rounds of changes standard is gone from pricing.ts');
    assert.ok(rendered().includes('Two rounds of changes are built into the quoted price'));
    assert.ok(!/\b[3-9] (rounds|revision rounds)\b/i.test(copy()), 'a revision count the catalogue does not carry');
  });

  test('platforms: only "a content management system such as WordPress"', () => {
    assert.ok(rendered().includes('a content management system such as WordPress'));
    assert.ok(
      !/\b(Shopify|WooCommerce|Wix|Squarespace|Joomla|Drupal|Elementor|Divi|Next\.js|React|Tailwind|Webflow|Magento)\b/.test(copy()),
      'a platform the owner has not confirmed',
    );
  });

  test('nothing the catalogue does not state: no timelines, rush, training or support promises', () => {
    const text = copy();
    assert.ok(!/\b\d+\s*(to|-|–)\s*\d+\s*(weeks|days|business days)\b/i.test(text), 'a timeline range');
    assert.ok(
      !/\b(one|two|three|four|five|six|seven|eight|twelve) (to (one|two|three|four|five|six|seven|eight|twelve) )?(weeks|business days|working days)\b/i.test(text),
      'a turnaround time',
    );
    assert.ok(!/\brush\b|express|same[- ]day|next[- ]day|within \d+ (hours|days|weeks)/i.test(text));
    assert.ok(!/training session|\d+ months? support|support period|months of support/i.test(text));
    assert.ok(!/unlimited|24\/7|\bfree\b|guarantee/i.test(text));
    assert.ok(!/\bVAT\b/.test(text), 'no tax statement');
    assert.ok(!/\bdeadlines?\b/i.test(text), 'a deadline promise the repo does not carry');
  });

  test('SEO: the service is described by what the Essential plan includes, never by content, link or listing work', () => {
    const price = catalogueText('seo-essential');
    const withPrice = sentencesOf(copy()).filter((s) => s.includes(price));
    assert.ok(withPrice.length >= 3, `the Essential price is in ${withPrice.length} sentences`);
    for (const s of withPrice) {
      assert.ok(
        !/\b(content|listings?|links?|link building|backlinks?)\b/i.test(s),
        `the SEO price sits next to work the Essential plan does not include: ${s}`,
      );
    }
    assert.ok(!/local listings|link building|backlinks?/i.test(copy()), 'work outside the Essential plan is named');
    // Every sentence that says what the plan covers lists the catalogue's own lines.
    const covers = withPrice.filter((s) => /\bcovers\b/.test(s));
    assert.ok(covers.length >= 2, 'the page should say what the Essential plan covers in the section and the FAQ');
    for (const s of covers) {
      for (const line of catalogueIncludes('seo-essential')) {
        assert.ok(s.toLowerCase().includes(line.toLowerCase()), `"${line}" is missing from: ${s}`);
      }
    }
    // Content strategy and link building are in the Professional plan, which this page does not price.
    assert.ok(!copy().includes(catalogueText('seo-professional')));
  });

  // Two products have an "Essential" tier: SEO (R4,850 a month) and website maintenance (R1,500 a month). A reader,
  // or an answer engine quoting one sentence, cannot tell which is meant unless each is named.
  test('"Essential plan" means the maintenance plan only, and the SEO price always sits beside "Essential SEO"', () => {
    const seo = catalogueText('seo-essential');
    const maintenance = catalogueText('maintenance-essential');
    const sentences = sentencesOf(copy());
    assert.ok(sentences.some((s) => s.includes(maintenance)), 'no sentence quotes the maintenance price');
    for (const s of sentences) {
      if (s.includes(seo)) {
        assert.ok(/Essential SEO/.test(s), `the SEO price is not named Essential SEO: ${s}`);
        assert.ok(!/Essential plan/i.test(s), `"Essential plan" sits beside the SEO price: ${s}`);
      }
      if (s.includes(maintenance)) assert.ok(!/Essential SEO/.test(s), `Essential SEO sits beside the maintenance price: ${s}`);
    }
  });

  // The searches this page is for: "website design pretoria" (636 impressions) is the largest, ahead of "web design
  // pretoria" (545). The title and H1 say "web design" (the A2 spec); the description, a heading and a question
  // carry the "website design", "website development" and "website designer" wording as well.
  test('the description, a heading and a question carry the "website design" wording the searches use', () => {
    assert.ok(/website design/i.test(PILLAR.metaDescription), PILLAR.metaDescription);
    assert.ok(/website design/i.test(PILLAR.designOrDevelopment.heading) && /website development/i.test(PILLAR.designOrDevelopment.heading));
    assert.ok(PILLAR.faqs.some((f) => /website designer/i.test(f.q) && /website developer/i.test(f.q)));
    // The description says when the studio was founded. It does not claim web work since then: the repo backs only the founding year.
    assert.ok(PILLAR.metaDescription.includes(`founded in ${BUSINESS.foundedYear}`), PILLAR.metaDescription);
    assert.ok(!/\bsince\s+\d{4}/i.test(PILLAR.metaDescription), PILLAR.metaDescription);
  });

  test('the shop answer in the FAQ says shops have published packages, as the table and the price page do', () => {
    const faq = PILLAR.faqs.find((f) => /website designer and a website developer/i.test(f.q));
    assert.ok(faq, 'the designer and developer question is gone');
    const answer = plainText(faq.a);
    assert.ok(/online shop[^.]*published packages: Basic, Advanced and Premium/i.test(answer), answer);
    assert.ok(!/shop or a system[^.]*scoped individually/i.test(answer), 'the answer says a shop is scoped individually again');
    assert.ok(linkTargets(faq.a).includes('/pricing/ecommerce-pretoria'), 'no link to the online shop prices');
  });

  test('SEO setup is claimed only as the catalogue lists it, never "on every build"', () => {
    assert.ok(!/every build|every site|every package includes|all our websites/i.test(copy()));
    for (const id of ['website', 'website-6', 'website-9']) {
      assert.ok(catalogueIncludes(id).some((l) => /\bSEO\b/.test(l)), `${id} no longer lists SEO setup in pricing.ts`);
    }
    // The catalogue's words for the three business packages. If pricing.ts changes them, read the page again.
    assert.ok(
      rendered().includes(
        'The three-page package includes basic SEO setup. The six- and nine-page packages include SEO setup and analytics.',
      ),
    );
    assert.ok(catalogueIncludes('website').includes('Basic SEO setup'));
    assert.ok(catalogueIncludes('website-6').includes('SEO setup and analytics'));
    assert.ok(catalogueIncludes('website-9').includes('SEO setup and analytics'));
    // Analytics is in the catalogue only for the six- and nine-page packages, so it is never named without them.
    const analytics = sentencesOf(copy()).filter((s) => /analytics/i.test(s));
    assert.ok(analytics.length >= 2);
    for (const s of analytics) assert.ok(/six- and nine-page/.test(s), `analytics claimed without its scope: ${s}`);
  });

  test('landing pages: the catalogue has a price for them, so the page never says they have no fixed package', () => {
    const item = findPriceItem('ads-landing-page');
    assert.ok(item && item.amount !== null, 'the campaign landing page left the catalogue: remove the landing page lines');
    const landing = sentencesOf(copy()).filter((s) => /landing page/i.test(s));
    assert.ok(landing.length >= 2);
    for (const s of landing) {
      assert.ok(!/fixed package|quoted on the brief|no fixed price/i.test(s), `contradicts the catalogue: ${s}`);
    }
    assert.ok(rendered().includes(`landing page for Google Ads is ${catalogueText('ads-landing-page')}`));
  });

  test('coverage: Pretoria is defined only as far as the owner confirmed it', () => {
    assert.ok(rendered().includes('For us, Pretoria includes Centurion and Pretoria East'));
    assert.ok(!/Pretoria North|\bCBD\b|Pretoria West|Hatfield|Brooklyn|Menlyn/.test(copy()), 'an area the owner has not confirmed');
    // The remote list holds regions as well as cities, so it says "places".
    assert.ok(!/\bcities\b/i.test(PILLAR.whereWeWork.remoteLead));
    assert.ok(/places/.test(PILLAR.whereWeWork.remoteLead));
  });

  test('the copy claims no experience the repo cannot back', () => {
    assert.ok(!/most common (problem|mistake|cause)|in our experience|we (often|usually|typically|regularly) (see|find|meet)/i.test(copy()));
  });

  test('the address is built from business.ts, not typed into the copy', () => {
    const code = codeOf('src/data/web-design-pillar.ts');
    assert.ok(!/Bancor|Park Lane|Waterkloof/.test(code), 'an address detail is typed into the data file');
    assert.ok(!/Bancor|Park Lane|Waterkloof/.test(codeOf('src/components/WebDesignPillar.tsx')));
    const street = BUSINESS.address.street.replace(/\bAve$/, 'Avenue');
    assert.ok(PILLAR.lead.includes(`${street} in ${BUSINESS.address.suburb}, ${BUSINESS.address.city}`), PILLAR.lead);
    assert.ok(
      PILLAR.whereWeWork.paragraphs[0].includes(`${BUSINESS.address.building} at ${street}, ${BUSINESS.address.suburb}`),
      PILLAR.whereWeWork.paragraphs[0],
    );
  });

  test('no hype, no superlatives, no other firms', () => {
    const text = copy();
    const banned = [
      'best', 'number one', '#1', 'top-rated', 'leading', 'award', 'world-class', 'cutting-edge', 'stunning',
      'amazing', 'seamless', 'robust', 'innovative', 'bespoke', 'tailored', 'dream website', 'game-changer',
      'game-changing', 'elevate', 'leverage', 'unlock', 'passionate', 'holistic', 'dynamic', 'vibrant',
      'look no further', 'next level', "in today's digital", 'solutions', 'comprehensive', 'delve', 'utilise',
      'utilize', 'cutting edge', 'state-of-the-art', 'ever-evolving',
    ];
    for (const word of banned) {
      const hit = new RegExp(`(^|[^a-z])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`, 'i').test(text);
      assert.ok(!hit, `"${word}" is in the copy`);
    }
  });

  test('South African spelling and plain punctuation', () => {
    const text = copy();
    assert.ok(!/\b(color|colors|center|optimiz\w*|organiz\w*|catalog|catalogs|license)\b/i.test(text), 'US spelling');
    assert.ok(!text.includes('—'), 'an em dash is in the copy');
    assert.ok(!/\b(Moreover|Furthermore|Additionally)\b/.test(text));
  });

  test('the studio facts are the ones in business.ts', () => {
    const text = rendered();
    // Hard rule 8: the prose says "194 Bancor Avenue". business.ts holds "194 Bancor Ave", and the page spells it out.
    assert.ok(PILLAR.lead.includes('194 Bancor Avenue') && BUSINESS.address.street.startsWith('194 Bancor'));
    assert.ok(PILLAR.lead.includes(BUSINESS.address.suburb));
    assert.ok(text.includes(FULL_ADDRESS));
    assert.ok(text.includes(OPENING_HOURS_TEXT));
    assert.ok(text.includes('Closed on Sundays'));
    assert.ok(text.includes(BUSINESS.phoneDisplay));
    assert.ok(text.includes(BUSINESS.email));
  });

  test('the copy does not claim a branch, a team or a client it cannot name', () => {
    const text = copy();
    assert.ok(!/branch|head office|our offices|our team of|team members|staff of/i.test(text));
    assert.ok(!/\b(clients?|customers?) (like|such as|including)\b/i.test(text), 'a client is implied');
  });
});

// ── the shared renderer ──────────────────────────────────────────────────────

describe('inline links renderer', () => {
  test('links and prices render as anchors and catalogue text', () => {
    const html = renderToStaticMarkup(
      React.createElement(Inline, {
        text: 'See [the prices](/pricing/website-design-pretoria), [call us](tel:+27623693769) or [email](mailto:info@wlcreationx.co.za). Websites {{price:website}}.',
      }),
    );
    assert.match(html, /<a [^>]*href="\/pricing\/website-design-pretoria"[^>]*>the prices<\/a>/);
    assert.match(html, /href="tel:\+27623693769"/);
    assert.match(html, /href="mailto:info@wlcreationx\.co\.za"/);
    assert.ok(html.includes(`Websites ${catalogueText('website')}.`));
    assert.ok(!html.includes('{{') && !html.includes(']('));
  });

  test('a link target it does not understand throws', () => {
    assert.throws(
      () => renderToStaticMarkup(React.createElement(Inline, { text: '[x](javascript:alert(1))' })),
      /unsupported link target/,
    );
  });

  test('plainText gives the same words a reader sees', () => {
    assert.equal(plainText('Go to [the page](/x). It costs {{price:copywriting}}.'), `Go to the page. It costs ${catalogueText('copywriting')}.`);
  });
});
