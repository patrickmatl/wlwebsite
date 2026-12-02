/**
 * Homepage guards (W07). They read source text and the data files, so they need
 * no render.
 *
 *  - every internal link on the homepage points at a page that exists,
 *  - the FAQPage JSON-LD and the visible accordion share one array,
 *  - nothing the owner has ruled out is on the page (2026, free consultation,
 *    a VAT line, unlimited, 24/7),
 *  - the ownership sentence stays off the homepage (D2: price and service pages
 *    only),
 *  - rounds of changes are scoped to design projects, never "every project".
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { HOME_INCLUSIONS, homeFaqs } from '../../data/homeFaqs';
import { STANDARD_INCLUSIONS } from '../../data/pricing';

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const HOME = read('src/components/HomeContent.tsx');
const HERO = read('src/components/HeroSection.tsx');
const PAGE = read('src/app/page.tsx');

/** Source without block and whole-line comments, so notes about history do not trip the checks. */
const strip = (src: string) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const copy = `${strip(HOME)}\n${strip(HERO)}\n${JSON.stringify(homeFaqs)}`;

describe('homepage', () => {
  test('every internal link resolves to a page under src/app', () => {
    const paths = new Set<string>();
    for (const m of `${HOME}\n${HERO}`.matchAll(/href="(\/[^"#?]*)"/g)) paths.add(m[1]);
    const slugBlock = HOME.match(/SERVICE_PAGE_SLUGS\s*=\s*\[([\s\S]*?)\]\s*as const/);
    assert.ok(slugBlock, 'SERVICE_PAGE_SLUGS block not found in HomeContent.tsx');
    for (const m of slugBlock[1].matchAll(/"([a-z0-9-]+)"/g)) paths.add(`/${m[1]}`);
    // The links in the SERVICE_LINKS list that are written out (digital marketing, SEO, the guides hub).
    for (const m of HOME.matchAll(/\{ href: "(\/[^"#?]*)", label:/g)) paths.add(m[1]);
    assert.ok(paths.size > 15, `only ${paths.size} homepage links found`);
    const dead = [...paths].filter((p) => p !== '/' && !fs.existsSync(path.join(ROOT, 'src/app', p, 'page.tsx')));
    assert.deepEqual(dead, [], `Homepage links to pages that do not exist: ${dead.join(', ')}`);
  });

  test('the FAQPage JSON-LD and the accordion read the same array', () => {
    assert.match(PAGE, /generateFAQSchema\(homeFaqs\)/);
    assert.match(HOME, /<FAQAccordion faqs=\{homeFaqs\}/);
    assert.ok(homeFaqs.length >= 3 && homeFaqs.length <= 10, `${homeFaqs.length} homepage FAQs`);
  });

  test('exactly one H1, written in the hero', () => {
    assert.equal((HERO.match(/<h1[\s>]/g) || []).length, 1);
    assert.equal((HOME.match(/<h1[\s>]/g) || []).length, 0);
    assert.match(HOME, /headline="Graphic Design Company in Pretoria"/);
  });

  test('nothing the owner has ruled out is on the page', () => {
    for (const banned of [/2026/, /free consultation/i, /\bVAT\b/, /unlimited/i, /24\/7/, /free support/i, /no travel charge/i]) {
      assert.ok(!banned.test(copy), `homepage copy matches ${banned}`);
    }
  });

  test('the hero says where the studio works, in the approved wording', () => {
    assert.match(HOME, /In person in Pretoria, remote across South Africa/);
    assert.ok(!/for businesses across South Africa/.test(HOME));
  });

  test('the ownership sentence is not on the homepage (D2)', () => {
    const ownership = STANDARD_INCLUSIONS.find((l) => l.startsWith('You own the artwork'));
    assert.ok(ownership, 'the ownership line is missing from STANDARD_INCLUSIONS');
    assert.ok(!HOME_INCLUSIONS.some((l) => /\bown\b/i.test(l)));
    assert.equal(HOME_INCLUSIONS.length, STANDARD_INCLUSIONS.length - 1);
    assert.ok(!copy.includes(ownership), 'the ownership sentence is on the homepage');
    assert.ok(!/native/i.test(copy), 'a native-files line is on the homepage');
  });

  test('rounds of changes are scoped to design projects', () => {
    assert.ok(!/every project/i.test(copy), 'the homepage says "every project"');
    assert.match(HOME, /Included with every design project/);
    // The logo page lists five different steps and the branding page lists eight, so the
    // homepage cannot say that every project follows these.
    assert.match(HOME, /Most design projects follow these five steps/);
    assert.ok(!/every design project follows|same five steps/i.test(copy), 'the homepage claims one process for every project');
  });

  test('the first heading after the hero names the service and the city', () => {
    // This page ranks for "graphic design services pretoria" (A1). The H1 says "company", so the
    // first H2 carries "services" and "in Pretoria" in one phrase.
    assert.match(HOME, /<h2 className=\{H2\}>Graphic Design Services in Pretoria Since 2013<\/h2>/);
  });

  test('the process strip does not squeeze five steps into a tablet width', () => {
    assert.match(HOME, /<ol className="grid grid-cols-1 lg:grid-cols-5 gap-4">/);
    assert.ok(!/md:grid-cols-5/.test(HOME), 'five columns at md leave a text column of about 90px');
  });

  test('no dead class and no second page wrapper', () => {
    // perspective-1000 is not a Tailwind v3 utility, and "group" has no group-hover to pair with.
    assert.ok(!/perspective-1000/.test(`${HOME}\n${PAGE}`));
    assert.ok(!/className="group"/.test(HOME));
    // HomeContent carries the page wrapper (min-h-screen, background, overflow). page.tsx must not repeat it.
    assert.ok(/min-h-screen bg-black text-white relative overflow-hidden/.test(HOME));
    assert.ok(!/min-h-screen/.test(strip(PAGE)));
  });

  test('the process names the claim-free steps the About page uses', () => {
    for (const title of ['The Brief', 'Written Quote', 'Concepts', 'Changes', 'Handover']) {
      assert.ok(HOME.includes(`title: "${title}"`), `missing step ${title}`);
    }
    assert.ok(!/competitors/i.test(copy), 'competitor research is claimed on the homepage');
  });
});
