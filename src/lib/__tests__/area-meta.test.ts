/**
 * Area pages: the title and description a search result shows, and the markup that repeats the prices.
 *
 * areaMetadata() prints metaTitle as an absolute title (no site suffix is added) and metaDescription as the
 * description, so these lengths are what a search result shows. The crawl found titles up to 75 characters and
 * descriptions up to 191, and a title or a description that two area pages shared. These checks keep that from
 * coming back.
 *
 * The JSON-LD says what the cards say. A card reads "From R8,980" or "R650 per page", so the Offer is a minimum
 * (minPrice) or a price per unit, never a flat price (hard rule 2: "from" stays "from"). Only a fixed price is a
 * plain price. Every amount in the markup comes from the catalogue, through the same item the card prints.
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';

import AreaLandingPage from '@/components/AreaLandingPage';
import { AREA_PAGES } from '@/data/area-pages';
import { findPriceItem, formatPrice } from '@/data/pricing';

// The components in this repo are written for the automatic JSX runtime. tsx compiles them with the classic
// one, so React has to be in scope to render them here (the other suites do the same).
(globalThis as unknown as { React: typeof React }).React = React;

type Node = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

/**
 * A card price as the card writes it. formatPrice() groups digits with a no-break space (en-ZA); the card swaps
 * that for a comma so it matches every other page on the site ("R3,230", never "R3 230").
 */
const asWritten = (item: Parameters<typeof formatPrice>[0]) => formatPrice(item).replace(/[\u00a0\u202f]/g, ',');

/** Every JSON-LD node in the HTML of a page: a script holds one node or a list of them. */
function nodesIn(html: string): Node[] {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    const parsed = JSON.parse(m[1]) as unknown;
    return (Array.isArray(parsed) ? parsed : [parsed]) as Node[];
  });
}

describe('area page titles and descriptions', () => {
  test('there are area pages to check', () => {
    assert.ok(AREA_PAGES.length >= 50, `only ${AREA_PAGES.length} area pages`);
  });

  test('every title is 60 characters or fewer', () => {
    const bad = AREA_PAGES.filter((a) => a.metaTitle.length > 60).map((a) => `${a.slug}: ${a.metaTitle.length} characters, "${a.metaTitle}"`);
    assert.deepEqual(bad, [], bad.join('\n'));
  });

  test('every description is 120 to 160 characters', () => {
    const bad = AREA_PAGES.filter((a) => a.metaDescription.length < 120 || a.metaDescription.length > 160).map(
      (a) => `${a.slug}: ${a.metaDescription.length} characters`,
    );
    assert.deepEqual(bad, [], bad.join('\n'));
  });

  test('no two area pages share a title or a description', () => {
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    for (const a of AREA_PAGES) {
      for (const [kind, text] of [['title', a.metaTitle], ['description', a.metaDescription]] as const) {
        const key = `${kind}:${text.trim().toLowerCase()}`;
        const other = seen.get(key);
        if (other) clashes.push(`${a.slug} and ${other} share a ${kind}`);
        else seen.set(key, a.slug);
      }
    }
    assert.deepEqual(clashes, [], clashes.join('\n'));
  });

  test('no title or description says 2026', () => {
    const bad = AREA_PAGES.filter((a) => /(?<![\d/-])2026(?![\d-])/.test(`${a.metaTitle} ${a.metaDescription}`)).map((a) => a.slug);
    assert.deepEqual(bad, [], 'Say 2027 in visible titles and descriptions.');
  });

  test('the FAQ heading is not worded as questions received from businesses in that place (hard rule 5)', () => {
    const bad = AREA_PAGES.filter((a) => /^questions from\b/i.test(a.faqHeading ?? '')).map((a) => `${a.slug}: "${a.faqHeading}"`);
    assert.deepEqual(bad, [], 'A heading such as "Questions from Cape Town businesses" reads as questions the studio has received there.');
    const html = renderToString(React.createElement(AreaLandingPage, { area: AREA_PAGES[0] }));
    assert.ok(/<h2[^>]*>[^<]*(Frequently asked questions|Questions about)[^<]*<\/h2>/.test(html), 'the FAQ has an H2');
  });
});

describe('area page markup repeats the card prices as the card writes them', () => {
  test('each Offer is a minimum for a "from" price, a unit price for a per-unit price and a plain price only when fixed', () => {
    const problems: string[] = [];
    let offersChecked = 0;
    for (const area of AREA_PAGES) {
      const html = renderToString(React.createElement(AreaLandingPage, { area }));
      const service = nodesIn(html).find((n) => n['@type'] === 'Service');
      assert.ok(service, `${area.slug} writes no Service node`);
      const offers: Node[] = service.hasOfferCatalog?.itemListElement ?? [];

      if (/\d[\u00a0\u202f]\d{3}/.test(html)) {
        problems.push(`${area.slug}: an amount groups thousands with a no-break space instead of a comma`);
      }

      const priced = area.services
        .map((s) => (s.priceId ? findPriceItem(s.priceId) : undefined))
        .filter((p): p is NonNullable<typeof p> => Boolean(p && p.amount !== null));
      if (offers.length !== priced.length) problems.push(`${area.slug}: ${offers.length} offers for ${priced.length} priced services`);

      priced.forEach((item, i) => {
        const offer = offers[i];
        if (!offer) return;
        offersChecked += 1;
        const where = `${area.slug}: ${item.id} (${item.unit}, ${item.amount})`;
        if (offer.name !== item.name) problems.push(`${where}: the Offer is named "${offer.name}"`);
        if (!html.includes(asWritten(item))) problems.push(`${where}: the page does not print "${asWritten(item)}"`);
        const spec = offer.priceSpecification as Node | undefined;
        if (item.unit === 'fixed') {
          if (offer.price !== item.amount) problems.push(`${where}: a fixed price must be the plain price`);
          if (spec) problems.push(`${where}: a fixed price carries no priceSpecification`);
        } else if (item.unit === 'from') {
          if (!spec || spec['@type'] !== 'PriceSpecification' || spec.minPrice !== item.amount) problems.push(`${where}: a "from" price must be a minPrice`);
          if ('price' in offer || (spec && 'price' in spec)) problems.push(`${where}: a "from" price must not be a flat price`);
        } else {
          if (!spec || spec['@type'] !== 'UnitPriceSpecification' || spec.price !== item.amount) problems.push(`${where}: a per-unit price must be a UnitPriceSpecification`);
          if (!spec || typeof spec.unitText !== 'string' || spec.unitText.length === 0) problems.push(`${where}: a per-unit price must name its unit`);
          if ('price' in offer) problems.push(`${where}: a per-unit price must not be a flat price on the Offer`);
        }
      });
    }
    assert.ok(offersChecked > 100, `only ${offersChecked} offers were checked`);
    assert.deepEqual(problems, [], problems.join('\n'));
  });
});

describe('area page link groups follow coverage (hard rule 4)', () => {
  test('a page sits under "Areas we cover in person" only when the studio works there in person, and no link is in both lists', () => {
    const bySlug = new Map(AREA_PAGES.map((a) => [`/${a.slug}`, a]));
    const problems: string[] = [];
    let pagesWithGroups = 0;
    for (const area of AREA_PAGES.filter((a) => a.kind === 'graphic-design')) {
      const html = renderToString(React.createElement(AreaLandingPage, { area }));
      // Each group is <div><h2>Heading</h2><ul><li><a href="...">...</a></li>...</ul></div>.
      const groups = new Map<string, string[]>();
      for (const m of html.matchAll(/<h2[^>]*>([^<]*)<\/h2><ul[^>]*>([\s\S]*?)<\/ul>/g)) {
        groups.set(m[1], [...m[2].matchAll(/href="([^"]+)"/g)].map((l) => l[1]));
      }
      const inPerson = groups.get('Areas we cover in person');
      const remote = groups.get('Cities we serve remotely');
      if (!inPerson || !remote) {
        problems.push(`${area.slug}: the two coverage lists are missing`);
        continue;
      }
      pagesWithGroups += 1;
      for (const href of inPerson) {
        const target = bySlug.get(href);
        if (target && target.coverage !== 'in-person') problems.push(`${area.slug}: ${href} is remote but listed under "Areas we cover in person"`);
      }
      for (const href of remote) {
        const target = bySlug.get(href);
        if (target && target.coverage === 'in-person') problems.push(`${area.slug}: ${href} is in person but listed under "Cities we serve remotely"`);
      }
      for (const href of inPerson) if (remote.includes(href)) problems.push(`${area.slug}: ${href} is listed under both headings`);
    }
    assert.ok(pagesWithGroups >= 10, `only ${pagesWithGroups} graphic design pages were checked`);
    assert.deepEqual(problems, [], problems.join('\n'));
  });
});
