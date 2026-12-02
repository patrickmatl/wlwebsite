/**
 * Area pages must not drift back into near-copies of each other.
 *
 * This domain had a Google manual action for thin, templated city pages. The week-8 review in the
 * SEO plan (CRITIC 6.2) consolidates remote pages only if they are still not indexed AND overlap
 * is 36 percent or more. This suite keeps the pages well clear of that line, so a later edit that
 * copies a paragraph from one area page to another, or swaps a place name into an existing
 * paragraph, fails here and not in Search Console.
 *
 * Two measures, both computed from the page data (the text a visitor reads), for every web design,
 * graphic design and annual report area page against the other pages of the same kind:
 *
 *   - containment: the share of a page's five-word runs that also appear on one sibling page
 *   - near-duplicate share: the share of a page's words that sit in a sentence of eight or more
 *     words with a near-identical sentence (token overlap of 0.7 or more) on another sibling page
 *
 * A few sentences repeat on purpose and are not what these limits are for: the catalogue's own
 * "includes" lists, the standard terms sentence and question headings such as "How much does a
 * website cost?". The limits leave room for those.
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { AREA_PAGES, type AreaPage } from '@/data/area-pages';

/** The CRITIC trigger is 0.36. These sit under it with room to spare. */
const CONTAINMENT_LIMIT = 0.3;
const NEAR_DUPLICATE_LIMIT = 0.35;
const NEAR_DUPLICATE_JACCARD = 0.7;
const LONG_SENTENCE = 8;

const FAMILIES: AreaPage['kind'][] = ['web-design', 'graphic-design', 'annual-report'];

const plain = (t: string) => t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');

/** Everything a visitor reads in the body of an area page, one string per paragraph. */
function paragraphs(a: AreaPage): string[] {
  return [
    a.lead,
    ...a.intro,
    a.servicesIntro,
    ...a.services.map((s) => s.body),
    a.districtsIntro,
    ...a.districts.map((d) => d.note),
    ...a.industries.map((i) => i.body),
    ...a.process.map((p) => p.body),
    ...a.faqs.map((f) => f.a),
    a.closing,
    ...(a.extraSections ?? []).flatMap((e) => [...e.body, ...(e.bullets ?? [])]),
  ]
    .filter(Boolean)
    .map(plain);
}

const tokens = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9’' -]/g, ' ')
    .split(/[\s-]+/)
    .filter(Boolean);

function sentencesOf(texts: string[]): string[][] {
  return texts.flatMap((t) => t.split(/(?<=[.!?])\s+/)).map(tokens).filter((t) => t.length > 0);
}

function fiveGrams(sentences: string[][]): Set<string> {
  const grams = new Set<string>();
  for (const t of sentences) for (let i = 0; i + 5 <= t.length; i++) grams.add(t.slice(i, i + 5).join(' '));
  return grams;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let shared = 0;
  for (const x of a) if (b.has(x)) shared++;
  return shared / (a.size + b.size - shared || 1);
}

type Profile = { slug: string; sentences: string[][]; sets: Set<string>[]; grams: Set<string> };

function profile(slug: string, texts: string[]): Profile {
  const sentences = sentencesOf(texts);
  return { slug, sentences, sets: sentences.map((t) => new Set(t)), grams: fiveGrams(sentences) };
}

/** The largest share of this page's five-word runs that one other page also has. */
function containment(page: Profile, others: Profile[]): { share: number; with: string } {
  let best = { share: 0, with: '' };
  for (const o of others) {
    let shared = 0;
    for (const g of page.grams) if (o.grams.has(g)) shared++;
    const share = shared / (page.grams.size || 1);
    if (share > best.share) best = { share, with: o.slug };
  }
  return best;
}

/** The share of this page's words in long sentences that have a near-identical sentence elsewhere. */
function nearDuplicateShare(page: Profile, others: Profile[]): number {
  let words = 0;
  let duplicated = 0;
  page.sentences.forEach((t, i) => {
    if (t.length < LONG_SENTENCE) return;
    words += t.length;
    const mine = page.sets[i];
    const hit = others.some((o) => o.sets.some((s, j) => o.sentences[j].length >= LONG_SENTENCE && jaccard(mine, s) >= NEAR_DUPLICATE_JACCARD));
    if (hit) duplicated += t.length;
  });
  return words === 0 ? 0 : duplicated / words;
}

describe('the overlap measures catch what they are for', () => {
  const base =
    'Distributors and wholesalers in this part of the country sell to other businesses, so their buyers use the website to decide whether a supplier is serious and the site has to answer practical questions quickly. ' +
    'Product pages need a structure that lets a buyer find a specific item without phoning first, and contact details belong on every page. ';
  const other =
    'A guest house is judged on its photographs, its rates and how easy it is to book, and a visitor planning a trip decides within a minute whether to carry on reading or to look at another place instead.';

  test('a paragraph copied with only the place name changed is flagged', () => {
    const a = profile('a', [base.replace(/this part of the country/g, 'Bloemfontein')]);
    const b = profile('b', [base.replace(/this part of the country/g, 'Durban')]);
    assert.ok(containment(a, [b]).share > 0.6, `containment ${containment(a, [b]).share}`);
    assert.ok(nearDuplicateShare(a, [b]) > 0.9, `near-duplicate share ${nearDuplicateShare(a, [b])}`);
  });

  test('two pages about different things are not', () => {
    const a = profile('a', [base]);
    const b = profile('b', [other]);
    assert.ok(containment(a, [b]).share < 0.05);
    assert.equal(nearDuplicateShare(a, [b]), 0);
  });
});

for (const kind of FAMILIES) {
  describe(`${kind} area pages stay clear of each other`, () => {
    const family = AREA_PAGES.filter((a) => a.kind === kind);
    const profiles = family.map((a) => profile(a.slug, paragraphs(a)));

    test('there are pages to compare', () => {
      assert.ok(family.length >= 7, `only ${family.length} ${kind} area pages`);
    });

    test(`no page shares ${CONTAINMENT_LIMIT * 100} percent or more of its wording with another page`, () => {
      const over = profiles
        .map((p) => ({ slug: p.slug, ...containment(p, profiles.filter((o) => o !== p)) }))
        .filter((r) => r.share >= CONTAINMENT_LIMIT)
        .map((r) => `${r.slug} shares ${(r.share * 100).toFixed(0)} percent of its five-word runs with ${r.with}`);
      assert.deepEqual(over, [], `Rewrite the shared paragraphs around the place, or cut them:\n${over.join('\n')}`);
    });

    test(`no page has ${NEAR_DUPLICATE_LIMIT * 100} percent or more of its words in sentences repeated elsewhere`, () => {
      const over = profiles
        .map((p) => ({ slug: p.slug, share: nearDuplicateShare(p, profiles.filter((o) => o !== p)) }))
        .filter((r) => r.share >= NEAR_DUPLICATE_LIMIT)
        .map((r) => `${r.slug}: ${(r.share * 100).toFixed(0)} percent of its words sit in sentences that repeat on a sibling page`);
      assert.deepEqual(over, [], `Do not copy an entry and swap the place name (see the header of src/data/area-pages.ts):\n${over.join('\n')}`);
    });
  });
}
