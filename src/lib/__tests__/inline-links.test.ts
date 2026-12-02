/**
 * The shared inline renderer (src/lib/inline-links.tsx): what it must refuse, and the
 * places where a sentence would read wrongly if its rules slipped.
 *
 * It renders the copy of the web design page, the guides hub and the history guide
 * from data files, and other pages will use it. Its job is to fail the build on a
 * typo, never to print one. The pillar tests (web-pillar.test.ts) cover the pillar's
 * own copy; these cover the renderer.
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { ALL_ITEMS } from '@/data/pricing';
import { INLINE_LINK_CLASS, Inline, catalogueText, fillPrices, linkTargets, plainText } from '@/lib/inline-links';
import tailwindConfig from '../../../tailwind.config';

// The components in this repo are written for the automatic JSX runtime. tsx compiles
// them with the classic one, so React has to be in scope to render Inline here.
(globalThis as unknown as { React: typeof React }).React = React;

const render = (text: string) => renderToStaticMarkup(React.createElement(Inline, { text }));
const capitalised = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

describe('price tokens that cannot be read fail the build', () => {
  // The shapes a writer is most likely to mistype. Before this was checked, each of
  // them printed as raw text on the live page.
  const wrongId = ['{{price:Website}}', '{{price:web_design}}', '{{price: website}}', '{{price:website }}', '{{price:}}', '{{price:no-such-item}}'];
  const brokenBraces = [
    '{{ price:website }}',
    '{{price:website}',
    '{price:website}}',
    '{price:website}',
    '{{price:website}}}',
    '{{Price:website}}',
    '{{prices:website}}',
    '{{cite:history}}',
    'Costs {x} here',
  ];

  for (const token of wrongId) {
    test(`${token} names no catalogue item, so it throws`, () => {
      assert.throws(() => fillPrices(token), /inline-links: price item/);
      assert.throws(() => plainText(`Websites ${token}.`), /inline-links: price item/);
      assert.throws(() => render(`Websites ${token}.`), /inline-links: price item/);
    });
  }

  for (const token of brokenBraces) {
    test(`${token} is not a token, so it throws instead of printing`, () => {
      assert.throws(() => fillPrices(token), /inline-links: a brace is left/);
      assert.throws(() => plainText(`Websites ${token}.`), /inline-links: a brace is left/);
      assert.throws(() => render(`Websites ${token}.`), /inline-links: a brace is left/);
    });
  }

  test('one good token beside one bad token still throws', () => {
    assert.throws(() => fillPrices('Sites {{price:website}} and shops {{price:Ecommerce}}.'), /inline-links/);
    assert.throws(() => fillPrices('Sites {{price:website}} and shops {{price:ecommerce}'), /inline-links/);
  });

  test('text with no token and no brace comes back unchanged, and a good token still fills', () => {
    assert.equal(fillPrices('Plain words, 100% plain.'), 'Plain words, 100% plain.');
    assert.equal(fillPrices(''), '');
    assert.equal(fillPrices('Sites {{price:website}}.'), `Sites ${catalogueText('website')}.`);
  });
});

describe('a price keeps its lower-case "from" unless a sentence starts there', () => {
  const from = catalogueText('website');

  test('the website item is a "from" price, which the tests below rely on', () => {
    assert.ok(from.startsWith('from R'), from);
  });

  test('a full stop after an abbreviation does not start a sentence', () => {
    assert.equal(fillPrices('Costs vary (e.g. {{price:website}}).'), `Costs vary (e.g. ${from}).`);
    assert.equal(fillPrices('Compare a shop vs. {{price:website}} for a site'), `Compare a shop vs. ${from} for a site`);
    assert.equal(fillPrices('That is, i.e. {{price:website}}'), `That is, i.e. ${from}`);
    assert.equal(fillPrices('It is approx. {{price:website}} here'), `It is approx. ${from} here`);
    assert.equal(fillPrices('E.g. {{price:website}} here'), `E.g. ${from} here`);
  });

  test('a real full stop, question mark or exclamation mark does', () => {
    assert.equal(fillPrices('One. {{price:website}}'), `One. ${capitalised(from)}`);
    assert.equal(fillPrices('How much? {{price:website}}'), `How much? ${capitalised(from)}`);
    assert.equal(fillPrices('Done! {{price:website}}'), `Done! ${capitalised(from)}`);
    assert.equal(fillPrices('{{price:website}}'), capitalised(from));
    assert.equal(fillPrices('  {{price:website}}'), `  ${capitalised(from)}`);
  });

  test('"No." and "etc." can end a sentence, so a price after them starts one', () => {
    assert.equal(fillPrices('Is a logo included? No. {{price:website}} covers the site only.'), `Is a logo included? No. ${capitalised(from)} covers the site only.`);
    assert.equal(fillPrices('Sites, shops, etc. {{price:website}} is the start.'), `Sites, shops, etc. ${capitalised(from)} is the start.`);
  });

  test('a word that only ends in "vs" is not the abbreviation', () => {
    assert.equal(fillPrices('We install TVs. {{price:website}}'), `We install TVs. ${capitalised(from)}`);
  });

  test('a price in the middle of a sentence is lower case', () => {
    assert.equal(fillPrices('Sites {{price:website}} and up'), `Sites ${from} and up`);
    assert.equal(fillPrices('Sites: {{price:website}}'), `Sites: ${from}`);
  });
});

describe('a catalogue amount that is not a whole number is refused', () => {
  test('a decimal amount throws, because "R2,5" would read as R2,500 beside the thousands commas', () => {
    const decimals = ALL_ITEMS.filter((i) => i.amount !== null && !Number.isInteger(i.amount));
    for (const item of decimals) {
      assert.throws(() => catalogueText(item.id), /decimal amount/, item.id);
      assert.throws(() => fillPrices(`{{price:${item.id}}}`), /decimal amount/, item.id);
    }
  });

  test('every other priced item prints a comma only as a thousands separator', () => {
    let checked = 0;
    for (const item of ALL_ITEMS) {
      if (item.amount === null || !Number.isInteger(item.amount)) continue;
      const text = catalogueText(item.id);
      for (const group of text.matchAll(/,(\d+)/g)) {
        assert.equal(group[1].length, 3, `${item.id} prints "${text}"`);
      }
      checked += 1;
    }
    assert.ok(checked > 50, `only ${checked} priced items were checked`);
  });
});

describe('link targets', () => {
  test('a page path, an anchor, a phone link, a mail link and an https link render', () => {
    assert.match(render('[x](/pricing)'), /<a [^>]*href="\/pricing"[^>]*>x<\/a>/);
    assert.match(render('[x](/)'), /<a [^>]*href="\/"[^>]*>x<\/a>/);
    assert.match(render('[x](#faq)'), /<a [^>]*href="#faq"[^>]*>x<\/a>/);
    assert.match(render('[x](tel:+27623693769)'), /href="tel:\+27623693769"/);
    assert.match(render('[x](mailto:info@wlcreationx.co.za)'), /href="mailto:info@wlcreationx\.co\.za"/);
    const external = render('[x](https://example.com/a?b=c)');
    assert.match(external, /href="https:\/\/example\.com\/a\?b=c"/);
    assert.match(external, /target="_blank"/);
    assert.match(external, /rel="noopener noreferrer"/);
  });

  const refused: Array<[string, string]> = [
    ['a protocol-relative address, which leaves the site', '//evil.example/path'],
    ['a protocol-relative address that looks like a page', '//pricing'],
    ['a backslash after the slash, which a browser reads as //', '/\\evil.example'],
    ['a link title after the path', '/y "title"'],
    ['a space in the path', '/y z'],
    ['a space after the path', '/pricing '],
    ['a space before the path', ' /pricing'],
    ['a plain http address', 'http://example.com'],
    ['a javascript address', 'javascript:alert(1'],
    ['a data address', 'data:text/html,x'],
    ['a relative path', 'pricing'],
    ['a relative path with dots', '../pricing'],
    ['a space inside an https address', 'https://example.com/a b'],
  ];
  for (const [what, href] of refused) {
    test(`${what} throws: [x](${href})`, () => {
      assert.throws(() => render(`[x](${href})`), /inline-links: unsupported link target/);
    });
  }

  test('linkTargets reads every target in order, and plainText drops the markup', () => {
    const text = 'See [prices](/pricing) or [the guide](/creative-industry-blog-pretoria), then [call](tel:+27623693769).';
    assert.deepEqual(linkTargets(text), ['/pricing', '/creative-industry-blog-pretoria', 'tel:+27623693769']);
    assert.equal(plainText(text), 'See prices or the guide, then call.');
  });

  test('the default link style is the area-page style', () => {
    assert.ok(render('[x](/pricing)').includes(`class="${INLINE_LINK_CLASS}"`));
  });
});

describe('the classes the renderer uses are always generated', () => {
  // INLINE_LINK_CLASS lives in src/lib. Tailwind only writes a class it finds in a file
  // it scans, and the same literal sits in other pages today by accident. If src/lib
  // is dropped from the scan, the in-copy links lose their hover colour and underline
  // offset the day those other pages change, with no error.
  const nodeRequire = createRequire(path.join(process.cwd(), 'package.json'));
  type Compiler = (plugins: unknown[]) => { process: (css: string, options: { from: undefined }) => Promise<{ css: string }> };
  const postcss = nodeRequire('postcss') as Compiler;
  const tailwindcss = nodeRequire('tailwindcss') as (config: object) => unknown;

  test('the src/lib globs of tailwind.config.ts alone generate every class INLINE_LINK_CLASS uses', async () => {
    const content = (tailwindConfig as unknown as { content: unknown }).content;
    assert.ok(Array.isArray(content), 'content is a list of globs');
    const libGlobs = (content as unknown[]).filter((g): g is string => typeof g === 'string' && /^!?\.\/src\/lib\//.test(g));
    assert.ok(libGlobs.some((g) => !g.startsWith('!')), 'no "./src/lib/..." glob in tailwind.config.ts content');

    // Only the src/lib globs, so a copy of the same classes in a page cannot hide a gap.
    const result = await postcss([tailwindcss({ ...tailwindConfig, content: libGlobs })]).process('@tailwind utilities;', { from: undefined });
    for (const cls of INLINE_LINK_CLASS.split(' ')) {
      const selector = '.' + cls.replace(/[^a-zA-Z0-9_-]/g, (c) => `\\${c}`);
      assert.ok(result.css.includes(selector), `"${cls}" is not generated from src/lib alone (looked for ${selector})`);
    }
  });
});
