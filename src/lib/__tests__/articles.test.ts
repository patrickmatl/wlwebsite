/**
 * Article mechanics (work item W13): dates, authorship and the FAQ markup of the guides.
 *
 *   - extractFaq reads a guide's "Frequently asked questions" section, so the FAQPage JSON-LD is built from
 *     the text a reader sees. Fixtures pin the contract; two real guides show it on real prose; and EVERY guide
 *     that has an FAQ section is rendered with the compiler the site uses, and each question and answer is
 *     checked against the rendered text.
 *   - extractFaq reads links, stars and line breaks the way the real compiler renders them, and leaves out an
 *     answer whose source is not the text the page shows (a reference-style link, a definition line). The
 *     fixtures are checked against that compiler, so none rests on a reading of the spec.
 *   - Every guide compiles as MDX (format "mdx", the way next-mdx-remote does). The compiler is found from
 *     next-mdx-remote, which depends on it, because the site's package.json does not list it.
 *   - `date` and `updated` are real days, not in the future, and `updated` is not before `date`.
 *   - The blog page: one Article node, one FAQPage when the guide has an FAQ and none when it has not, the
 *     author name equal to the author line printed on the page (and no @id, so the studio's @id keeps one name),
 *     dateModified from `updated ?? date`, and no new visible date (owner decision D3).
 *   - Authorship: every guide is by "WL CreationX Team" until a named person has agreed to be shown (D4).
 *   - Visible dates: a guide first published from 2026-12-01, while that date would read 2026, prints none on
 *     its page, and the guides hub must print none either (reported until the hub reads `showDate`).
 *
 * And the corpus audit at the end of the file: EVERY guide is held to docs/ARTICLE-TEMPLATE.md and to the owner's
 * rules, with no exception list for the FAQ (the 27 older guides were rewritten in Release 3):
 *
 *   - front matter: title, seoTitle of 60 characters or fewer, excerpt, date, author, cover image, 3 or more tags;
 *     no 2026 in the title, the seoTitle or the excerpt
 *   - the FAQ contract: "## Frequently asked questions", 3 to 5 "###" questions that end in "?", each with a plain
 *     answer of 1 to 3 sentences, and only the closing section after it
 *   - the shape: a bold direct answer of 2 to 4 sentences, "## Key takeaways" with 4 to 6 bold-led bullets, at least
 *     three question headings outside the FAQ, and a closing "Work with a Pretoria studio" paragraph with the
 *     studio's facts and a link to /get-in-touch-pretoria
 *   - links: every internal link resolves to a guide or a real page, no guide links to itself, no redirected page,
 *     3 or more distinct internal links including the contact page, anchors that keep the keyword ownership (D1)
 *   - copy: no banned claim or hype word from the checker (free consultation, unlimited, 24/7, ownership wording,
 *     "no travel charge" outside Pretoria and Centurion), no turnaround figure, award or legal advice, prices typed
 *     the way the site types them and never as a range, no raw HTML or JSX, no software brand or native file wording
 *   - length: a guide dated 2026-12-01 or later runs 600 to 1,000 words
 *   - the cornerstone guides open with a catalogue price and answer each question heading in a paragraph
 *
 * The audit is a set of small functions, and the last describe block feeds each one a guide made to break it, so a
 * check that has gone blind fails there. Dates and the page's JSON-LD are tested above.
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import matter from 'gray-matter';

import { extractFaq, stripInlineMarkdown } from '@/lib/article-faq';
import { DEFAULT_COVER_IMAGE, NO_VISIBLE_DATE_FROM, getAllPosts, getPostBySlug, getPostDates, getPostSlugs, readPostDates, showsVisibleDate } from '@/lib/blog';
import { generateFAQSchema } from '@/lib/schema';
import { BUSINESS, LOCAL_BUSINESS } from '@/data/business';
import { START_HERE } from '@/data/guide-hub';
import { ALL_ITEMS } from '@/data/pricing';

// The components in this repo are written for the automatic JSX runtime. tsx compiles them with the
// classic one, so React has to be in scope to render them here (rules.test.ts does the same).
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'src/content/blog');
const PAGE_FILE = path.join(ROOT, 'src/app/creative-industry-blog-pretoria/[slug]/page.tsx');
const nodeRequire = createRequire(path.join(ROOT, 'package.json'));

/** Loads an ESM-only package by file URL. Node's CJS loader cannot require it under tsx. */
const esm = <T>(specifier: string) => import(pathToFileURL(nodeRequire.resolve(specifier)).href) as Promise<T>;

type Compile = (source: string, options: { format: 'mdx' }) => Promise<unknown>;
type CompileMDX = (args: { source: string }) => Promise<{ content: React.ReactElement }>;
/**
 * The MDX compiler next-mdx-remote itself uses. @mdx-js/mdx is next-mdx-remote's dependency, not one of the site's own
 * (package.json does not list it), so it is found from next-mdx-remote's location: that works however npm lays out
 * node_modules, and it is the very compiler that renders the guides.
 */
const remoteRequire = createRequire(nodeRequire.resolve('next-mdx-remote/rsc'));
const loadCompile = () =>
  (import(pathToFileURL(remoteRequire.resolve('@mdx-js/mdx')).href) as Promise<{ compile: Compile }>).then((m) => m.compile);
const loadCompileMDX = () => esm<{ compileMDX: CompileMDX }>('next-mdx-remote/rsc').then((m) => m.compileMDX);

type Rule = { id: string; find: (text: string) => unknown[] };
type Checker = {
  htmlToText: (html: string) => string;
  normalise: (text: string) => string;
  CLAIM_RULES: Rule[];
  HYPE_RULES: Rule[];
  YEAR_2026: RegExp;
  d2Hits: (text: string) => string[];
  checkPage: (html: string, url?: string, opts?: { mode?: 'built' | 'fragment'; skip?: string[] }) => Array<{ code: string; message: string }>;
};
const CHECKER_URL = pathToFileURL(path.join(ROOT, 'scripts/check-built-schema.mjs')).href;
const loadChecker = () => import(CHECKER_URL) as Promise<Checker>;

const slugs = fs
  .readdirSync(BLOG_DIR)
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => f.replace(/\.mdx$/, ''))
  .sort();

const source = (slug: string) => fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), 'utf8');
const guide = (slug: string) => matter(source(slug));

const FAQ_HEADING = /^##[ \t]+Frequently asked questions[ \t]*$/im;
const hasFaqSection = (content: string) => FAQ_HEADING.test(content);

/** What a plain reading of the section says it holds, kept apart from extractFaq so the two can disagree. */
function rawQuestionHeadings(content: string): string[] {
  const start = FAQ_HEADING.exec(content);
  if (!start) return [];
  const rest = content.slice(start.index + start[0].length);
  const end = rest.search(/^##\s/m);
  const section = end === -1 ? rest : rest.slice(0, end);
  return [...section.matchAll(/^###[ \t]+(.+?)[ \t]*$/gm)].map((m) => m[1]);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** 'MMMM dd, yyyy' from a YYYY-MM-DD string, with no Date and so no time zone: the label the blog has always shown. */
const label = (day: string) => {
  const [y, m, d] = day.split('-').map(Number);
  return `${MONTHS[m - 1]} ${String(d).padStart(2, '0')}, ${y}`;
};

/* ------------------------------------------------------------------ */
/* extractFaq: the contract                                            */
/* ------------------------------------------------------------------ */

describe('extractFaq: the contract on fixtures', () => {
  const guideWith = (faq: string) =>
    [
      '**A direct answer with the keyword.**',
      '',
      '## Key takeaways',
      '',
      '- **One thing.** It matters.',
      '',
      '## What does it cost?',
      '',
      'It costs what the price list says.',
      '',
      faq,
      '',
      '## Work with a Pretoria studio',
      '',
      'Closing paragraph with [a link](/get-in-touch-pretoria).',
    ].join('\n');

  test('a guide with no FAQ section gives an empty list', () => {
    assert.deepEqual(extractFaq(''), []);
    assert.deepEqual(extractFaq('**Answer.**\n\n## Another section\n\n### A question?\n\nAn answer.'), []);
  });

  test('reads each question and its answer, in order, and stops at the closing section', () => {
    const faq = [
      '## Frequently asked questions',
      '',
      '### How much is it?',
      '',
      'It is the price on the list.',
      '',
      '### Can I change it?',
      '',
      'Yes. Two rounds are included.',
    ].join('\n');
    assert.deepEqual(extractFaq(guideWith(faq)), [
      { question: 'How much is it?', answer: 'It is the price on the list.' },
      { question: 'Can I change it?', answer: 'Yes. Two rounds are included.' },
    ]);
  });

  test('the closing paragraph and the sections around the FAQ are not part of any answer', () => {
    const items = extractFaq(guideWith('## Frequently asked questions\n\n### Q one?\n\nA one.'));
    assert.equal(items.length, 1);
    assert.ok(!items[0].answer.includes('Closing paragraph'));
    assert.ok(!items[0].answer.includes('price list'));
  });

  test('a link becomes its text; bold, italics, code and escapes lose their marks', () => {
    const faq = [
      '## Frequently asked questions',
      '',
      '### Does the **logo** price include [the brief](/how-to-brief) and `two` rounds?',
      '',
      'Yes: see our [price list](/pricing/graphic-design-pretoria "Prices") for *every* item, in __bold__ and _italic_ and snake_case_word. A literal \\* star, a \\{ brace and a 5 * 3 * 4 sum stay.',
    ].join('\n');
    const [item] = extractFaq(guideWith(faq));
    assert.equal(item.question, 'Does the logo price include the brief and two rounds?');
    assert.equal(
      item.answer,
      'Yes: see our price list for every item, in bold and italic and snake_case_word. A literal * star, a { brace and a 5 * 3 * 4 sum stay.',
    );
  });

  test('character references become the characters a reader sees', () => {
    const faq = '## Frequently asked questions\n\n### Fish &amp; chips?\n\nBread &amp; butter, &#39;quoted&#39; and &lt;tagged&gt;.';
    assert.deepEqual(extractFaq(guideWith(faq)), [{ question: 'Fish & chips?', answer: "Bread & butter, 'quoted' and <tagged>." }]);
  });

  test('paragraphs of one answer join with a single space, and line breaks inside a paragraph too', () => {
    const faq = '## Frequently asked questions\n\n### Two paragraphs?\n\nFirst paragraph\nspans two lines.\n\nSecond paragraph.';
    assert.deepEqual(extractFaq(guideWith(faq)), [{ question: 'Two paragraphs?', answer: 'First paragraph spans two lines. Second paragraph.' }]);
  });

  test('only a level-3 heading that ends in a question mark is a question, and any heading ends an answer', () => {
    const faq = [
      '## Frequently asked questions',
      '',
      '### First?',
      '',
      'Answer one.',
      '',
      '### A heading that is not a question',
      '',
      'Text under it belongs to nobody.',
      '',
      '#### A deeper heading?',
      '',
      'Nor does this.',
      '',
      '### Second?',
      '',
      'Answer two.',
    ].join('\n');
    assert.deepEqual(extractFaq(guideWith(faq)), [
      { question: 'First?', answer: 'Answer one.' },
      { question: 'Second?', answer: 'Answer two.' },
    ]);
  });

  test('a question with no answer is left out', () => {
    const faq = '## Frequently asked questions\n\n### Empty?\n\n### Answered?\n\nYes.';
    assert.deepEqual(extractFaq(guideWith(faq)), [{ question: 'Answered?', answer: 'Yes.' }]);
  });

  test('###-headings before the FAQ and after it are ignored', () => {
    const content = [
      '**Answer.**',
      '',
      '### Before the FAQ?',
      '',
      'Not part of it.',
      '',
      '## Frequently asked questions',
      '',
      '### Inside?',
      '',
      'Part of it.',
      '',
      '## Work with a Pretoria studio',
      '',
      '### After the FAQ?',
      '',
      'Not part of it.',
    ].join('\n');
    assert.deepEqual(extractFaq(content), [{ question: 'Inside?', answer: 'Part of it.' }]);
  });

  test('the heading is level 2 and says "Frequently asked questions": spacing and case do not matter, nothing else counts', () => {
    const body = '\n\n### In it?\n\nYes.';
    for (const heading of ['## Frequently asked questions', '##   Frequently asked questions   ', '## frequently asked questions', '## Frequently Asked Questions', '## Frequently asked questions ##']) {
      assert.equal(extractFaq(heading + body).length, 1, `should read: ${heading}`);
    }
    for (const heading of ['### Frequently asked questions', '# Frequently asked questions', '## Frequently asked questions (FAQ)', '## FAQ', '## More questions']) {
      assert.deepEqual(extractFaq(heading + body), [], `should not read: ${heading}`);
    }
  });

  test('an FAQ at the end of the file, with no closing section, is read to the end', () => {
    assert.deepEqual(extractFaq('## Frequently asked questions\n\n### Last?\n\nYes.\n'), [{ question: 'Last?', answer: 'Yes.' }]);
  });

  test('the first FAQ section is the one that counts', () => {
    const content = '## Frequently asked questions\n\n### First?\n\nOne.\n\n## Frequently asked questions\n\n### Second?\n\nTwo.';
    assert.deepEqual(extractFaq(content), [{ question: 'First?', answer: 'One.' }]);
  });

  test('Windows line endings read the same as Unix ones', () => {
    const unix = '## Frequently asked questions\n\n### Q?\n\nA line\nand another.\n\n## Close\n';
    assert.deepEqual(extractFaq(unix.replace(/\n/g, '\r\n')), extractFaq(unix));
    assert.equal(extractFaq(unix).length, 1);
  });

  test('a code fence hides the headings inside it', () => {
    const hidden = ['```text', '## Frequently asked questions', '### Fake?', 'Fake answer.', '```'].join('\n');
    assert.deepEqual(extractFaq(hidden), []);
    const real = [
      '## Frequently asked questions',
      '',
      '### Has code?',
      '',
      'Before.',
      '',
      '```text',
      '## Work with a Pretoria studio',
      '### Fake?',
      '```',
      '',
      '### Plain?',
      '',
      'Yes.',
    ].join('\n');
    // The answer that holds code is not plain prose, so it is left out. The fence never closes the section or adds a question.
    assert.deepEqual(extractFaq(real), [{ question: 'Plain?', answer: 'Yes.' }]);
  });

  test('an answer that is not plain prose is left out whole: the markup may say less than the page, never more', () => {
    const notPlain: Array<[string, string]> = [
      ['a list', '- one\n- two'],
      ['a numbered list', '1. one\n2. two'],
      ['a list after a sentence', 'Intro line.\n- one'],
      ['a table row', '| a | b |\n|---|---|\n| 1 | 2 |'],
      ['a quote', '> quoted'],
      ['indented code', '    code here'],
      ['an image', 'See ![the logo](/logo.png) here.'],
      ['an HTML tag', 'Some <b>bold</b> words.'],
      ['a JSX tag', 'Some <Callout /> words.'],
      ['an unescaped brace', 'Some {braces} here.'],
      ['a heading underline', 'Looks like a heading\n---'],
      ['an equals underline', 'Looks like a heading\n==='],
    ];
    for (const [what, answer] of notPlain) {
      const faq = `## Frequently asked questions\n\n### Bad?\n\n${answer}\n\n### Good?\n\nYes.`;
      assert.deepEqual(extractFaq(faq), [{ question: 'Good?', answer: 'Yes.' }], `an answer with ${what} should be left out`);
    }
  });

  test('a horizontal rule after a blank line ends the last answer: the older guides close with one', () => {
    const faq = '## Frequently asked questions\n\n### Q?\n\nThe answer.\n\n---\n\nIf you would like to talk, get in touch.';
    assert.deepEqual(extractFaq(faq), [{ question: 'Q?', answer: 'The answer.' }]);
  });

  test('the question can carry marks and a link, and is read as the reader sees it', () => {
    const faq = '## Frequently asked questions\n\n### What is **R** for [the studio](/about)?\n\nA letter.';
    assert.deepEqual(extractFaq(faq), [{ question: 'What is R for the studio?', answer: 'A letter.' }]);
  });
});

describe('stripInlineMarkdown', () => {
  test('keeps what a reader sees and drops the marks', () => {
    const cases: Array<[string, string]> = [
      ['Plain text.', 'Plain text.'],
      ['**bold** and *italic* and ***both***', 'bold and italic and both'],
      ['[text](/a) and [text two](https://example.com/a_(b))', 'text and text two'],
      ['`code` and ``a`b``', 'code and a`b'],
      ['snake_case_word and 2 * 3 and R1,290*', 'snake_case_word and 2 * 3 and R1,290*'],
      ['\\* \\_ \\[ \\] \\( \\) \\# \\< \\> \\\\', '* _ [ ] ( ) # < > \\'],
      ['<https://example.com/a_b> and <mailto:info@example.com>', 'https://example.com/a_b and info@example.com'],
      ['spaced     out\twords', 'spaced out words'],
    ];
    for (const [input, expected] of cases) assert.equal(stripInlineMarkdown(input), expected, input);
  });

  test('says null for what renders differently from its source', () => {
    for (const input of ['![alt](/x.png)', '<b>x</b>', '<Thing prop="x" />', 'a {brace}', 'a } brace']) {
      assert.equal(stripInlineMarkdown(input), null, input);
    }
    assert.equal(stripInlineMarkdown('an escaped \\{ brace and a `{ code brace }`'), 'an escaped { brace and a { code brace }');
  });
});

/* ------------------------------------------------------------------ */
/* Constructs the page renders differently from their source           */
/* ------------------------------------------------------------------ */

describe('extractFaq: links, stars and breaks that render differently from their source', () => {
  const faq = (answer: string) => `## Frequently asked questions\n\n### Check?\n\n${answer}\n\n### Plain?\n\nYes.`;

  type Case = {
    name: string;
    answer: string;
    /** Text before the FAQ, where a link definition may sit. */
    before?: string;
    /** The text extractFaq must give for the answer, or null when it must leave the answer out. */
    expected: string | null;
  };

  const cases: Case[] = [
    // Link reference definitions: the definition line is hidden by the page, and a reference link shows its text.
    { name: 'a reference link with its definition under it', answer: 'Answer with [a link][1] inside.\n\n[1]: /pricing', expected: null },
    { name: 'a definition with a title', answer: 'See the list.\n\n[ref]: https://example.com "Title"', expected: null },
    { name: 'a definition on its own line inside the answer', answer: 'First paragraph.\n\n[ref]: /pricing\n\nSecond paragraph.', expected: null },
    { name: 'a shortcut reference whose definition is elsewhere in the guide', before: '[pricing]: /pricing\n\n', answer: 'See the [pricing] page.', expected: null },
    { name: 'a collapsed reference whose definition is elsewhere in the guide', before: '[pricing]: /pricing\n\n', answer: 'See the [pricing][] page.', expected: null },
    // A definition defines for the whole document, even inside a list item or a quote.
    { name: 'a reference link whose definition sits in a list item', before: '- [1]: /pricing\n\n', answer: 'See [a link][1] inside.', expected: null },
    { name: 'a bare reference whose definition sits in a quote', before: '> [pricing]: /pricing\n\n', answer: 'See the [pricing] page.', expected: null },
    { name: 'an inline link next to a definition the answer does not use', before: '[pricing]: /pricing\n\n', answer: 'See the [price list](/pricing) page.', expected: 'See the price list page.' },
    { name: 'brackets that no definition names are text', answer: 'A literal [note] stays.', expected: 'A literal [note] stays.' },
    // Stars follow CommonMark's flanking rules: one that cannot open or close is printed.
    { name: 'footnote stars after prices', answer: 'It starts from R1,290*, the pack from R2,490*.', expected: 'It starts from R1,290*, the pack from R2,490*.' },
    { name: 'a closing ** before a letter does not close', answer: '**bold.**Next', expected: '**bold.**Next' },
    { name: 'a closing ** after punctuation, before a space, does', answer: '**Bold:** text and **R9,850**.', expected: 'Bold: text and R9,850.' },
    { name: 'a star inside a word still opens and closes', answer: 'un*frigging*believable', expected: 'unfriggingbelievable' },
    { name: 'nested bold and italic', answer: '**bold *italic* bold** end', expected: 'bold italic bold end' },
    { name: 'stars around spaces are text', answer: 'A 5 * 3 * 4 sum.', expected: 'A 5 * 3 * 4 sum.' },
    // Backslashes: a hard break only inside a paragraph.
    { name: 'a backslash that ends the paragraph is printed', answer: 'Ends with a backslash\\', expected: 'Ends with a backslash\\' },
    { name: 'a backslash before the next line is a hard break and shows nothing', answer: 'First line\\\nsecond line.', expected: 'First line second line.' },
    { name: 'an escaped backslash at the end of a line is one backslash, then the next line', answer: 'First line\\\\\nsecond line.', expected: 'First line\\ second line.' },
  ];

  test('each answer is read as the text it shows, or left out when its source is not that text', () => {
    for (const c of cases) {
      const found = extractFaq(`${c.before ?? ''}${faq(c.answer)}`).find((i) => i.question === 'Check?');
      if (c.expected === null) assert.equal(found, undefined, `${c.name}: this answer must be left out`);
      else assert.equal(found?.answer, c.expected, c.name);
      // The next question is always read: leaving one answer out never costs its neighbour.
      assert.ok(extractFaq(`${c.before ?? ''}${faq(c.answer)}`).some((i) => i.question === 'Plain?'), `${c.name}: the neighbouring question`);
    }
  });

  // The cases above are claims about CommonMark. This test checks them against the compiler that renders the guides,
  // so none rests on a reading of the spec: a read answer must be in the rendered text, and an answer that is left
  // out must really render differently from its source.
  test('the real compiler agrees: a read answer is on the page, and a left-out answer is not what its source says', async () => {
    const compileMDX = await loadCompileMDX();
    const { htmlToText, normalise } = await loadChecker();
    for (const c of cases) {
      const source = `${c.before ?? ''}${faq(c.answer)}`;
      const rendered = normalise(htmlToText(renderToStaticMarkup((await compileMDX({ source })).content)));
      if (c.expected !== null) {
        assert.ok(rendered.includes(normalise(`Check? ${c.expected}`)), `${c.name}: the page does not show "${c.expected}". It shows: ${rendered}`);
      } else {
        assert.ok(!rendered.includes(normalise(c.answer)), `${c.name}: the page shows the source as written, so this answer is plain and should be read`);
      }
    }
  });
});

/* ------------------------------------------------------------------ */
/* extractFaq on real guides                                           */
/* ------------------------------------------------------------------ */

describe('extractFaq on real guides', () => {
  for (const slug of ['graphic-design-cost-pretoria-2026', 'website-design-cost-pretoria-2026']) {
    test(`${slug}: the questions are the headings in its FAQ section, and the answers carry no markdown`, () => {
      const { content } = guide(slug);
      assert.ok(hasFaqSection(content), `${slug} should have an FAQ section`);
      const items = extractFaq(content);
      assert.ok(items.length >= 3, `${slug}: ${items.length} FAQ items`);
      // The headings, as a plain reading of the file gives them (marks removed by hand here).
      const headings = rawQuestionHeadings(content).map((h) => h.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'));
      assert.deepEqual(items.map((i) => i.question), headings);
      for (const item of items) {
        assert.ok(item.question.endsWith('?'), item.question);
        assert.ok(item.answer.length > 20, `${item.question} has no real answer`);
        assert.ok(!/\]\(|\*\*|`|^#|\\[!-/:-@[-`{-~]/.test(item.answer), `markdown left in the answer to "${item.question}": ${item.answer}`);
        assert.ok(!/\s{2}/.test(item.answer) && item.answer === item.answer.trim(), 'whitespace is collapsed');
      }
    });
  }
});

/* ------------------------------------------------------------------ */
/* Every guide with an FAQ: the markup equals the rendered text        */
/* ------------------------------------------------------------------ */

describe('FAQ JSON-LD parity with the rendered page, for every guide that has an FAQ section', () => {
  const withFaq = slugs.filter((s) => hasFaqSection(guide(s).content));

  test('there are guides with an FAQ to check', () => {
    assert.ok(withFaq.length >= 20, `only ${withFaq.length} guides have an FAQ section`);
  });

  test('every ### question in an FAQ section is read, none is left out silently', () => {
    const left: string[] = [];
    for (const slug of withFaq) {
      const { content } = guide(slug);
      const asked = rawQuestionHeadings(content).length;
      const read = extractFaq(content).length;
      if (asked !== read) left.push(`${slug}: ${asked} headings in the FAQ section, ${read} read (a heading without "?", an empty answer, or an answer that is not plain prose)`);
    }
    assert.deepEqual(left, [], 'The template wants plain-paragraph answers under ### questions that end in "?":\n' + left.join('\n'));
  });

  test('each question and its answer are in the text the page renders, in that order', async () => {
    const compileMDX = await loadCompileMDX();
    const { htmlToText, normalise } = await loadChecker();
    const missing: string[] = [];
    for (const slug of withFaq) {
      const { content } = guide(slug);
      const rendered = normalise(htmlToText(renderToStaticMarkup((await compileMDX({ source: content })).content)));
      let from = 0;
      for (const item of extractFaq(content)) {
        const wanted = normalise(`${item.question} ${item.answer}`);
        const at = rendered.indexOf(wanted, from);
        if (at === -1) missing.push(`${slug}: "${item.question}" or its answer is not in the rendered text as the markup says it`);
        else from = at + wanted.length;
      }
    }
    assert.deepEqual(missing, [], missing.join('\n'));
  });

  test('FAQPage JSON-LD built from the items holds exactly the questions and answers, and nothing else', () => {
    for (const slug of withFaq) {
      const items = extractFaq(guide(slug).content);
      const schema = JSON.parse(generateFAQSchema(items));
      assert.equal(schema['@type'], 'FAQPage');
      assert.deepEqual(
        schema.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => ({ question: q.name, answer: q.acceptedAnswer.text })),
        items,
        slug,
      );
    }
  });
});

/* ------------------------------------------------------------------ */
/* Every guide compiles and has honest dates                           */
/* ------------------------------------------------------------------ */

describe('every guide compiles as MDX', () => {
  test('format "mdx", as next-mdx-remote compiles them', async () => {
    const compile = await loadCompile();
    assert.ok(slugs.length >= 70, `only ${slugs.length} guides found`);
    const failed: string[] = [];
    for (const slug of slugs) {
      try {
        await compile(guide(slug).content, { format: 'mdx' });
      } catch (error) {
        failed.push(`${slug}: ${String((error as Error).message).split('\n')[0]}`);
      }
    }
    assert.deepEqual(failed, [], 'Escape "<", "{" and "}" in prose, and use no raw HTML or JSX:\n' + failed.join('\n'));
  });
});

describe('guide dates: date and updated', () => {
  const isRealDay = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;
  // Two days of slack for the time zone between this machine and the day the author typed.
  const notInTheFuture = (s: string) => Date.parse(`${s}T00:00:00Z`) <= Date.now() + 2 * 86_400_000;

  test('date is a real day in the past, written as a quoted YYYY-MM-DD string', () => {
    const bad: string[] = [];
    for (const slug of slugs) {
      const { date } = guide(slug).data;
      if (typeof date !== 'string' || !isRealDay(date)) bad.push(`${slug}: date ${JSON.stringify(date)} is not a quoted YYYY-MM-DD day`);
      else if (!notInTheFuture(date)) bad.push(`${slug}: date ${date} is in the future`);
    }
    assert.deepEqual(bad, [], bad.join('\n'));
  });

  test('updated, when present, is a real day, not in the future and not before date', () => {
    const bad: string[] = [];
    let withUpdated = 0;
    for (const slug of slugs) {
      const { date, updated } = guide(slug).data;
      if (updated === undefined) continue;
      withUpdated += 1;
      if (typeof updated !== 'string' || !isRealDay(updated)) bad.push(`${slug}: updated ${JSON.stringify(updated)} is not a quoted YYYY-MM-DD day`);
      else if (!notInTheFuture(updated)) bad.push(`${slug}: updated ${updated} is in the future`);
      else if (typeof date === 'string' && updated < date) bad.push(`${slug}: updated ${updated} is before date ${date}`);
    }
    assert.deepEqual(bad, [], bad.join('\n'));
    assert.ok(withUpdated >= 1, 'at least one guide carries an updated date (the three rewritten in this release do)');
  });

  test('the loader accepts every guide as it stands: no dropped updated date, a label and an ISO date for each', async () => {
    const posts = await getAllPosts();
    assert.equal(posts.length, slugs.length, 'every guide loads');
    for (const slug of slugs) {
      assert.equal(readPostDates(guide(slug).data)?.updatedProblem, undefined, `${slug}: updated was dropped`);
    }
    for (const post of posts) {
      assert.match(post.date, /^[A-Z][a-z]+ \d{2}, \d{4}$/, `${post.slug}: the visible date keeps its format`);
      assert.match(post.isoDate, /^\d{4}-\d{2}-\d{2}T00:00:00\.000Z$/, post.slug);
    }
  });
});

/* ------------------------------------------------------------------ */
/* blog.ts                                                             */
/* ------------------------------------------------------------------ */

describe('blog.ts: updated and the visible date', () => {
  test('readPostDates: date is required, updated is optional and never breaks a post', () => {
    assert.equal(readPostDates({}), null);
    assert.equal(readPostDates({ date: 'not a date' }), null);

    const plain = readPostDates({ date: '2026-11-30' });
    assert.ok(plain && !plain.updated && !plain.updatedProblem);

    const both = readPostDates({ date: '2026-11-30', updated: '2026-12-01' });
    assert.equal(both?.updated?.parsed.toISOString(), '2026-12-01T00:00:00.000Z');

    const sameDay = readPostDates({ date: '2026-11-30', updated: '2026-11-30' });
    assert.ok(sameDay?.updated, 'updated on the same day as date is fine');

    // A YAML date (an unquoted 2026-12-01) reaches the loader as a Date.
    const yaml = readPostDates({ date: new Date('2026-11-30'), updated: new Date('2026-12-01') });
    assert.equal(yaml?.published.calendar, true);
    assert.equal(yaml?.updated?.parsed.toISOString(), '2026-12-01T00:00:00.000Z');

    const garbage = readPostDates({ date: '2026-11-30', updated: 'sometime' });
    assert.ok(garbage && !garbage.updated && /not a valid date/.test(garbage.updatedProblem ?? ''));

    const early = readPostDates({ date: '2026-11-30', updated: '2026-11-01' });
    assert.ok(early && !early.updated && /earlier than date/.test(early.updatedProblem ?? ''));

    for (const empty of ['', null, undefined]) {
      const none = readPostDates({ date: '2026-11-30', updated: empty });
      assert.ok(none && !none.updated && !none.updatedProblem, `an empty updated (${String(empty)}) is no updated`);
    }
  });

  test('updatedIso is set exactly when the guide has a valid updated date; isoDate and the label are as before', async () => {
    let withUpdated = 0;
    for (const slug of slugs) {
      const { data } = guide(slug);
      const post = await getPostBySlug(slug);
      assert.ok(post, slug);
      const date = String(data.date);
      assert.equal(post.isoDate, `${date}T00:00:00.000Z`, `${slug}: isoDate`);
      assert.equal(post.date, label(date), `${slug}: the visible date`);
      if (typeof data.updated === 'string') {
        withUpdated += 1;
        assert.equal(post.updatedIso, `${data.updated}T00:00:00.000Z`, `${slug}: updatedIso`);
      } else {
        assert.equal(post.updatedIso, undefined, `${slug}: no updated, so no updatedIso`);
      }
    }
    assert.ok(withUpdated >= 1);
  });

  test('the visible date is the same on a server in any time zone', async () => {
    const slug = slugs.find((s) => String(guide(s).data.date) === '2026-11-30') ?? slugs[0];
    const expected = label(String(guide(slug).data.date));
    const before = process.env.TZ;
    try {
      for (const zone of ['Pacific/Honolulu', 'America/Los_Angeles', 'UTC', 'Africa/Johannesburg', 'Pacific/Kiritimati']) {
        process.env.TZ = zone;
        assert.equal((await getPostBySlug(slug))?.date, expected, `in ${zone}`);
      }
    } finally {
      if (before === undefined) delete process.env.TZ;
      else process.env.TZ = before;
    }
  });

  test('getPostDates gives plain days for the sitemap: updated falls back to the publish date', () => {
    for (const slug of slugs) {
      const { data } = guide(slug);
      assert.deepEqual(
        getPostDates(slug),
        { published: String(data.date), updated: typeof data.updated === 'string' ? data.updated : String(data.date) },
        slug,
      );
    }
    assert.equal(getPostDates('no-such-guide'), undefined);
  });

  test('getPostSlugs still lists every file', () => {
    assert.deepEqual(getPostSlugs().map((f) => f.replace(/\.mdx$/, '')).sort(), slugs);
  });
});

/* ------------------------------------------------------------------ */
/* The blog page                                                       */
/* ------------------------------------------------------------------ */

type El = { type?: unknown; props?: { children?: unknown; [key: string]: unknown } };

/** Every element in a React tree, depth first. The tree is read, not rendered. */
function elements(node: unknown, out: El[] = []): El[] {
  if (Array.isArray(node)) node.forEach((n) => elements(n, out));
  else if (node && typeof node === 'object' && 'props' in node) {
    out.push(node as El);
    elements((node as El).props?.children, out);
  }
  return out;
}

/** Every string a reader could see in the tree. */
function texts(node: unknown, out: string[] = []): string[] {
  if (typeof node === 'string') out.push(node);
  else if (Array.isArray(node)) node.forEach((n) => texts(n, out));
  else if (node && typeof node === 'object' && 'props' in node) texts((node as El).props?.children, out);
  return out;
}

type PageModule = {
  default: (props: { params: Promise<{ slug: string }> }) => Promise<unknown>;
  generateMetadata: (props: { params: Promise<{ slug: string }> }) => Promise<{ openGraph?: Record<string, unknown> }>;
  generateStaticParams: () => Promise<Array<{ slug: string }>>;
  dynamicParams?: boolean;
};

let pagePromise: Promise<PageModule> | undefined;
/**
 * The blog page, with the MDX renderer replaced by a stub: next-mdx-remote is an ESM package that Node's CJS
 * loader cannot load under tsx, and these tests read the page's JSON-LD and header, not the rendered guide.
 * The stub goes into Node's module cache before the page is first loaded. Each test file has its own process.
 */
function loadPage(): Promise<PageModule> {
  pagePromise ??= (async () => {
    const resolved = nodeRequire.resolve('next-mdx-remote/rsc');
    const cache = (Module as unknown as { _cache: Record<string, unknown> })._cache;
    cache[resolved] = { id: resolved, filename: resolved, loaded: true, exports: { MDXRemote: () => null }, children: [], paths: [] };
    return (await import(pathToFileURL(PAGE_FILE).href)) as PageModule;
  })();
  return pagePromise;
}

async function renderPage(slug: string) {
  const page = await loadPage();
  const tree = await page.default({ params: Promise.resolve({ slug }) });
  const scripts = elements(tree)
    .filter((el) => el.type === 'script')
    .map((el) => JSON.parse((el.props?.dangerouslySetInnerHTML as { __html: string }).__html) as Record<string, unknown>);
  return { tree, scripts };
}

describe('the blog page: JSON-LD, authorship and dates', () => {
  const withFaq = slugs.filter((s) => hasFaqSection(guide(s).content));
  const withUpdated = slugs.filter((s) => typeof guide(s).data.updated === 'string');

  test('unknown slugs still answer 404, and every guide is built', async () => {
    const page = await loadPage();
    assert.equal(page.dynamicParams, false, 'dynamicParams = false keeps a made-up slug on the 404 render');
    assert.deepEqual((await page.generateStaticParams()).map((p) => p.slug).sort(), slugs);
  });

  test('a guide with an FAQ section emits one Article and one FAQPage, built from the page text', async () => {
    const slug = withFaq[0];
    const post = await getPostBySlug(slug);
    assert.ok(post);
    const { scripts } = await renderPage(slug);
    const types = scripts.map((s) => s['@type']);
    assert.deepEqual(types, ['Article', 'FAQPage']);
    const faq = scripts[1] as { mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> };
    assert.deepEqual(
      faq.mainEntity.map((q) => ({ question: q.name, answer: q.acceptedAnswer.text })),
      extractFaq(post.content),
    );
  });

  test('every guide emits exactly one Article, plus one FAQPage when it has an FAQ section and none when it has not', async () => {
    for (const slug of slugs) {
      const { scripts } = await renderPage(slug);
      const articles = scripts.filter((s) => s['@type'] === 'Article').length;
      const faqs = scripts.filter((s) => s['@type'] === 'FAQPage').length;
      assert.equal(articles, 1, `${slug}: Article nodes`);
      const expected = extractFaq((await getPostBySlug(slug))!.content).length > 0 ? 1 : 0;
      assert.equal(faqs, expected, `${slug}: FAQPage nodes`);
      assert.equal(scripts.length, articles + faqs, `${slug}: no other JSON-LD`);
    }
  });

  test('the Article node: the studio by @id, the author line as printed, dateModified from updated, an image', async () => {
    for (const slug of [...new Set([slugs[0], ...withUpdated.slice(0, 2), slugs[slugs.length - 1]])]) {
      const post = await getPostBySlug(slug);
      assert.ok(post);
      const { tree, scripts } = await renderPage(slug);
      const article = scripts.find((s) => s['@type'] === 'Article') as Record<string, unknown> & {
        author: Record<string, unknown>;
        publisher: Record<string, unknown>;
        isPartOf: Record<string, unknown>;
        mainEntityOfPage: Record<string, unknown>;
      };
      const url = `https://wlcreationx.co.za/creative-industry-blog-pretoria/${slug}`;
      assert.equal(article['@id'], `${url}#article`);
      assert.equal(article.headline, post.title);
      assert.equal(article.description, post.excerpt);
      assert.equal(article.datePublished, post.isoDate);
      assert.equal(article.dateModified, post.updatedIso ?? post.isoDate, `${slug}: dateModified is updated ?? date`);
      assert.ok(String(article.dateModified) >= String(article.datePublished), 'never modified before it was published');
      assert.match(String(article.image), /^https:\/\/wlcreationx\.co\.za\/\S+$/, `${slug}: the image is an absolute URL on the studio domain`);
      // The studio and the site are nodes the root layout publishes: the Article points at them.
      assert.equal(article.publisher['@id'], LOCAL_BUSINESS['@id']);
      assert.deepEqual(Object.keys(article.publisher), ['@id'], 'the publisher is a reference, not a copy');
      assert.equal(article.isPartOf['@id'], 'https://wlcreationx.co.za/#website');
      assert.equal(article.mainEntityOfPage['@id'], url);
      // The author is named as the byline the page prints. It has no @id: the studio's @id (/#business) is named
      // "WL CreationX" by the root layout, and one @id keeps one name, so the author must not borrow it.
      assert.equal(article.author['@type'], 'Organization');
      assert.equal('@id' in article.author, false, `${slug}: an author node with an @id would give that @id a second name`);
      assert.equal(article.author.name, post.author);
      assert.equal(article.author.url, 'https://wlcreationx.co.za');
      assert.notEqual(article.author['@id'], LOCAL_BUSINESS['@id']);
      const printed = elements(tree).filter((el) => el.type === 'span').map((el) => el.props?.children);
      assert.ok(printed.includes(article.author.name), `${slug}: the author line on the page reads "${String(article.author.name)}"`);
      if (post.showDate) assert.ok(printed.includes(post.date), `${slug}: the visible date is still printed`);
    }
  });

  test('the layout publishes the nodes the Article points at', () => {
    const layout = fs.readFileSync(path.join(ROOT, 'src/app/layout.tsx'), 'utf8');
    assert.match(layout, /'@id': `\$\{BUSINESS\.url\}\/#website`/, 'the WebSite node is emitted by the root layout');
    assert.equal(LOCAL_BUSINESS['@id'], 'https://wlcreationx.co.za/#business');
  });

  test('metadata: openGraph carries the publish and the modified time', async () => {
    const page = await loadPage();
    for (const slug of [slugs[0], ...withUpdated.slice(0, 1)]) {
      const post = await getPostBySlug(slug);
      const meta = await page.generateMetadata({ params: Promise.resolve({ slug }) });
      assert.equal(meta.openGraph?.publishedTime, post!.isoDate);
      assert.equal(meta.openGraph?.modifiedTime, post!.updatedIso ?? post!.isoDate);
    }
  });

  test('the shared placeholder cover is not printed, and a guide with a cover of its own loads it first at the column width', async () => {
    const { tree } = await renderPage(slugs[0]);
    const post = await getPostBySlug(slugs[0]);
    const cover = elements(tree).find((el) => el.props?.fill === true && typeof el.props?.src === 'string');
    if (post!.coverImage === DEFAULT_COVER_IMAGE) {
      // 400px of placeholder between the title and the answer is most of a phone screen.
      assert.equal(cover, undefined, 'the placeholder card sits between the title and the answer');
    } else {
      assert.ok(cover, 'the cover image element');
      assert.equal(cover.props?.priority, true);
      assert.equal(cover.props?.sizes, '(min-width: 896px) 896px, 100vw');
    }
    // No guide has a cover of its own yet, so the markup that prints one is read from the source.
    const source = fs.readFileSync(PAGE_FILE, 'utf8');
    assert.match(source, /post\.coverImage !== DEFAULT_COVER_IMAGE/);
    assert.match(source, /priority/);
    assert.match(source, /sizes="\(min-width: 896px\) 896px, 100vw"/);
  });

  test('no new visible date (D3): the updated date is never printed, only used in markup', async () => {
    for (const slug of withUpdated.slice(0, 3)) {
      const post = await getPostBySlug(slug);
      assert.ok(post?.updatedIso);
      const day = post.updatedIso.slice(0, 10);
      const { tree } = await renderPage(slug);
      const visible = texts(tree).join(' | ');
      assert.ok(!visible.includes(label(day)) || label(day) === post.date, `${slug}: the updated date is printed`);
      assert.ok(!visible.includes(day), `${slug}: an ISO date is printed`);
    }
    // And in the source: updatedIso appears only on the lines that write dateModified or modifiedTime.
    const lines = fs.readFileSync(PAGE_FILE, 'utf8').split('\n').filter((l) => l.includes('updatedIso'));
    assert.ok(lines.length >= 2);
    for (const line of lines) assert.match(line, /dateModified|modifiedTime/, `updatedIso used where a reader could see it: ${line.trim()}`);
  });
});

describe('every guide page, assembled the way the build writes it, passes the built-HTML checks', () => {
  const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const ld = (node: unknown) => `<script type="application/ld+json">${JSON.stringify(node)}</script>`;

  /**
   * The page as `next build` writes it, from the parts this file can render: the root layout's two nodes, the
   * page's own JSON-LD (the real page component, with the MDX renderer stubbed), the head from generateMetadata,
   * the header the page prints, and the guide's text compiled with the compiler the site uses. The checker is the
   * one `npm run check:built` runs over .next/server/app, so a guide that would fail the build check fails here first.
   */
  test('FAQ parity, one Article and one FAQPage of 3 to 5 questions, no date on a new guide, no hidden text, claims, hype and year', async () => {
    const { checkPage } = await loadChecker();
    const compileMDX = await loadCompileMDX();
    const page = await loadPage();
    const site = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${BUSINESS.url}/#website`, url: BUSINESS.url, name: BUSINESS.name };
    const found: string[] = [];
    for (const slug of slugs) {
      const post = await getPostBySlug(slug);
      assert.ok(post, slug);
      const meta = (await page.generateMetadata({ params: Promise.resolve({ slug }) })) as { title?: { absolute?: string }; description?: string };
      const { scripts } = await renderPage(slug);
      const text = renderToStaticMarkup((await compileMDX({ source: post.content })).content);
      const html =
        `<!DOCTYPE html><html lang="en"><head><title>${escapeHtml(meta.title?.absolute ?? '')}</title>` +
        `<meta name="description" content="${escapeHtml(meta.description ?? '')}"/></head><body>` +
        ld({ '@context': 'https://schema.org', ...LOCAL_BUSINESS }) +
        ld(site) +
        scripts.map(ld).join('') +
        `<main><article><h1>${escapeHtml(post.title)}</h1><span>${escapeHtml(post.author)}</span>` +
        (post.showDate ? `<span>${escapeHtml(post.date)}</span>` : '') +
        `<div>${text}</div></article></main></body></html>`;
      for (const v of checkPage(html, `${BLOG_PATH}/${slug}`, { mode: 'built' })) found.push(`${slug}  [${v.code}]  ${v.message}`);
    }
    assert.deepEqual(found, [], found.join('\n'));
  });
});

/* ------------------------------------------------------------------ */
/* Authorship (D4) and visible dates (D3)                              */
/* ------------------------------------------------------------------ */

describe('authorship: the studio, never a person (owner decision D4)', () => {
  test('every guide is by "WL CreationX Team": no person is named until one has agreed to be shown', () => {
    const wrong = slugs
      .filter((slug) => guide(slug).data.author !== 'WL CreationX Team')
      .map((slug) => `${slug}: author ${JSON.stringify(guide(slug).data.author)}`);
    assert.deepEqual(
      wrong,
      [],
      'The printed byline and the Article author both come from this field. Until a named person has agreed to be shown, it reads exactly "WL CreationX Team":\n' +
        wrong.join('\n'),
    );
  });

  test('the loader hands the page that same author for every guide', async () => {
    for (const slug of slugs) assert.equal((await getPostBySlug(slug))?.author, 'WL CreationX Team', slug);
  });
});

describe('visible dates (owner decision D3: no new visible date reads 2026)', () => {
  test('showsVisibleDate: dates before the cut-off keep showing, the rest of 2026 shows none, 2027 shows again', () => {
    assert.equal(NO_VISIBLE_DATE_FROM, '2026-12-01');
    for (const day of ['2024-12-25', '2026-08-25', '2026-11-27', '2026-11-30']) assert.equal(showsVisibleDate(day), true, day);
    for (const day of ['2026-12-01', '2026-12-02', '2026-12-31']) assert.equal(showsVisibleDate(day), false, day);
    for (const day of ['2027-01-01', '2027-06-15']) assert.equal(showsVisibleDate(day), true, day);
  });

  test('a guide first published from the cut-off prints no date, the others print theirs, and the markup keeps the day of every one', async () => {
    for (const slug of slugs) {
      const post = await getPostBySlug(slug);
      assert.ok(post, slug);
      assert.equal(post.showDate, showsVisibleDate(post.isoDate.slice(0, 10)), `${slug}: showDate`);
      const { tree, scripts } = await renderPage(slug);
      const visible = texts(tree);
      if (post.showDate) {
        assert.ok(visible.includes(post.date), `${slug}: still prints the date it has always shown`);
      } else {
        assert.ok(!visible.includes(post.date), `${slug}: prints a date it must not (${post.date})`);
        assert.ok(!visible.some((s) => /\b2026\b/.test(s)), `${slug}: a 2026 date or year is printed: ${visible.filter((s) => /\b2026\b/.test(s)).join(' | ')}`);
      }
      // Hidden or not, the day is in the markup, where D3 allows it.
      const article = scripts.find((s) => s['@type'] === 'Article');
      assert.equal(article?.datePublished, post.isoDate, `${slug}: datePublished`);
    }
  });

  test('the guides hub prints no date for a guide first published from the cut-off', async () => {
    const hubFile = 'src/app/creative-industry-blog-pretoria/page.tsx';
    const Hub = ((await import(pathToFileURL(path.join(ROOT, hubFile)).href)) as { default: (props: object) => Promise<React.ReactElement> }).default;
    const html = renderToStaticMarkup(await Hub({}));
    const printed = (await getAllPosts()).filter((post) => !post.showDate && html.includes(post.date)).map((post) => `${post.slug} (${post.date})`);
    assert.deepEqual(printed, [], `The hub prints a date for a guide that must show none: ${printed.join(', ')}`);
  });
});

/* ------------------------------------------------------------------ */
/* The corpus audit: every guide against docs/ARTICLE-TEMPLATE.md      */
/* ------------------------------------------------------------------ */

const BLOG_PATH = '/creative-industry-blog-pretoria';
/** Guides dated from this day were written in Release 3, and a new guide runs 600 to 1,000 words. */
const NEW_GUIDE_FROM = '2026-12-01';
const CLOSING_HEADING = 'Work with a Pretoria studio';
/** The three guides Release 3 added. The audit fails if one goes missing, so it can never run over nothing. */
const WRITTEN_IN_RELEASE_3 = ['seo-cost-south-africa', 'startup-brand-identity-south-africa', 'web-design-vs-web-development'];
/**
 * The cornerstone guides, the ones an assistant is asked for a price: the six on the hub's Start here row, the three
 * just named, and the two price guides W16 rewrote. They open with a catalogue price and answer each question heading
 * in a paragraph. The older guides answer some headings with a list, which the template allows.
 */
const CORNERSTONES = [
  ...new Set([...START_HERE.map((s) => s.slug), ...WRITTEN_IN_RELEASE_3, 'how-to-choose-graphic-design-company-pretoria', 'business-photography-cost-pretoria']),
];
/**
 * Two explainer guides name software and file formats in general ("such as Adobe Illustrator", "AI, EPS, SVG"). D2 keeps
 * software brands and the AI file type out of copy, and these two exist to say which tool does which job, so the audit
 * leaves their body and seoTitle alone. Their title and excerpt are held to D2 like every other guide's, because
 * llms.txt copies those two fields word for word. The owner can veto the explainers; when a guide stops naming
 * software, its entry fails the "not stale" test and goes.
 */
const EXPLAINERS = new Set(['graphic-design-software-and-tools', 'logo-file-formats-explained']);
/** Guides whose bold direct answer runs past four sentences. Empty today; an entry fails the stale test once the lead is four. */
const LONG_LEAD = new Set<string>();
/** External links a guide may carry: Google's own support pages, the sources A8 checked for the Business Profile guide. */
const EXTERNAL_OK = new Set(['support.google.com']);

type Source = { slug: string; data: Record<string, unknown>; content: string };
type Heading = { level: number; text: string; line: number };
type GuideLink = { text: string; href: string; target: string };

const toSource = (slug: string): Source => {
  const { data, content } = guide(slug);
  return { slug, data, content: content.replace(/\r\n?/g, '\n').trim() };
};

const str = (value: unknown): string => (typeof value === 'string' ? value : '');
const guideSlugs = new Set(slugs);
const FOUNDED = String(BUSINESS.foundedYear);
/** "194 Bancor Ave" in business.ts, written out as "194 Bancor Avenue" in prose. */
const STREET = new RegExp(`${BUSINESS.address.street.replace(/\bAve$/, '')}Ave(?:nue)?\\b`);

/** What a reader sees of some Markdown: link targets and emphasis marks are not words. */
const readable = (md: string): string => md.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]+/g, '').replace(/\s+/g, ' ').trim();
const sentenceCount = (text: string): number => text.trim().split(/(?<=[.!?])\s+(?=[A-Z0-9"'“‘(])/).filter(Boolean).length;

/**
 * Words, as a reader counts them: link targets, heading marks and list markers are not words. The guide checker in the
 * SEO working folder counts a link's path as words and so reads a little higher, so a guide inside this count is
 * inside that one.
 */
function wordsOf(markdown: string): number {
  const text = markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm, '')
    .replace(/^[ \t]*(?:[-*+]|\d+\.)[ \t]+/gm, '')
    .replace(/[*_`]+/g, '');
  return text.split(/\s+/).filter((t) => /[A-Za-z0-9]/.test(t)).length;
}

/** The headings of a guide, outside code fences. `line` counts from 1. */
function headingsOf(content: string): Heading[] {
  const out: Heading[] = [];
  let fence = '';
  content.split('\n').forEach((line, i) => {
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) {
      if (!fence) fence = marker[0];
      else if (marker[0] === fence) fence = '';
      return;
    }
    if (fence) return;
    const m = /^(#{1,6})[ \t]+(.*?)(?:[ \t]+#+)?[ \t]*$/.exec(line);
    if (m) out.push({ level: m[1].length, text: m[2], line: i + 1 });
  });
  return out;
}

/** The text after a heading, up to the next heading of the same or a higher level. */
function sectionAfter(content: string, headings: Heading[], heading: Heading): string {
  const lines = content.split('\n');
  const next = headings.find((h) => h.line > heading.line && h.level <= heading.level);
  return lines.slice(heading.line, next ? next.line - 1 : lines.length).join('\n');
}

const boldLead = (content: string): string | null => /^\*\*([\s\S]+?)\*\*(?![A-Za-z0-9*])/.exec(content.split(/\n\s*\n/)[0].trim())?.[1] ?? null;

const linksOf = (content: string): GuideLink[] =>
  [...content.matchAll(/\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((m) => ({
    text: m[1],
    href: m[2],
    target: m[2].replace(/[#?].*$/, '').replace(/(.)\/$/, '$1'),
  }));

/** The text a reader or a crawler gets from the front matter, plus the body. Link targets are attributes, not words. */
const copyOfGuide = (g: Source): string =>
  [str(g.data.title), str(g.data.seoTitle), str(g.data.excerpt), ...(Array.isArray(g.data.tags) ? g.data.tags.map(str) : []), g.content.replace(/\]\([^)]*\)/g, '](#)')].join('\n');

/** True when a path is a page the site serves: a guide, or a route with a page that does not just redirect. */
function routeExists(p: string): boolean {
  if (p === '/') return true;
  if (p.startsWith(`${BLOG_PATH}/`) && guideSlugs.has(p.slice(BLOG_PATH.length + 1))) return true;
  if (/[[\]]/.test(p)) return false;
  const page = path.join(ROOT, 'src/app', p, 'page.tsx');
  return fs.existsSync(page) && !/redirect\(|permanentRedirect\(/.test(fs.readFileSync(page, 'utf8'));
}

/**
 * A top-level page that only redirects (a stub behind a 308 in next.config.js), or null when the site has none.
 * The fixtures use it to show that a link to such a page fails, and they skip that case if the stubs are ever deleted.
 */
const redirectStub = fs
  .readdirSync(path.join(ROOT, 'src/app'), { withFileTypes: true })
  .filter((e) => e.isDirectory() && !/^[[(_]/.test(e.name) && !['api', 'portal', 'studio'].includes(e.name))
  .map((e) => e.name)
  .find((name) => {
    const page = path.join(ROOT, 'src/app', name, 'page.tsx');
    return fs.existsSync(page) && /redirect\(|permanentRedirect\(/.test(fs.readFileSync(page, 'utf8'));
  });
const REDIRECT_ONLY: string | null = redirectStub ? `/${redirectStub}` : null;

const CATALOGUE = new Set(ALL_ITEMS.map((i) => i.amount).filter((a): a is number => a !== null));
/** R1,234, R 1 234, R1234 and R1,234.00, the same shapes guards.test.ts reads. */
const RAND = /(?<![A-Za-z0-9])R\s?(\d{1,3}(?:[ ,  ]\d{3})+|\d{3,})(?:\.\d{2})?(?!\d)/g;
const amountsIn = (text: string): number[] => [...text.matchAll(RAND)].map((m) => Number(m[1].replace(/\D/g, '')));

/** Front matter: the fields every guide carries, a title that fits, an excerpt that fits, and no 2026 in what a search result shows. */
function frontMatterProblems(g: Source, c: Checker): string[] {
  const out: string[] = [];
  for (const key of ['title', 'seoTitle', 'excerpt', 'date', 'author', 'coverImage', 'category']) {
    if (!str(g.data[key]).trim()) out.push(`${key} is missing, empty or not text (quote a date: '2026-12-01')`);
  }
  if (!Array.isArray(g.data.tags) || g.data.tags.filter((t) => str(t).trim()).length < 3) out.push('fewer than 3 tags');
  const seoTitle = str(g.data.seoTitle);
  if (seoTitle.length > 60) out.push(`seoTitle is ${seoTitle.length} characters (60 or fewer: Google cuts the title there)`);
  const excerpt = str(g.data.excerpt);
  if (excerpt && (excerpt.length < 90 || excerpt.length > 160)) out.push(`excerpt is ${excerpt.length} characters (90 to 160, about 155, with one concrete fact)`);
  const cover = str(g.data.coverImage);
  if (cover && !fs.existsSync(path.join(ROOT, 'public', cover))) out.push(`coverImage ${cover} is not a file under public/`);
  for (const key of ['title', 'seoTitle', 'excerpt']) {
    if (c.YEAR_2026.test(str(g.data[key]))) out.push(`${key} says 2026: say 2027 (the slug may keep the year, the text may not): "${str(g.data[key])}"`);
  }
  return out;
}

/** The FAQ contract (docs/ARTICLE-TEMPLATE.md): the heading, 3 to 5 questions, plain short answers, only the closing section after it. */
function faqProblems(g: Source): string[] {
  const out: string[] = [];
  const headings = headingsOf(g.content);
  // Found at any level, so a "### Frequently asked questions" is reported as the wrong level and not as a missing section.
  const faqHeadings = headings.filter((h) => /^(?:frequently asked questions?|faqs?)\b/i.test(h.text));
  if (faqHeadings.length === 0) return ['no "## Frequently asked questions" section'];
  if (faqHeadings.length > 1) out.push(`${faqHeadings.length} FAQ headings: one section only`);
  const faq = faqHeadings[0];
  if (faq.level !== 2 || faq.text !== 'Frequently asked questions') {
    out.push(`the FAQ heading reads "${'#'.repeat(faq.level)} ${faq.text}", and code finds the section by "## Frequently asked questions"`);
  }
  const after = headings.filter((h) => h.line > faq.line);
  const closeAt = after.findIndex((h) => h.level <= 2);
  const inside = closeAt === -1 ? after : after.slice(0, closeAt);
  const stray = inside.find((h) => h.level !== 3);
  if (stray) out.push(`only "###" questions may sit inside the FAQ, and "${stray.text}" is a level ${stray.level} heading`);
  const questions = inside.filter((h) => h.level === 3);
  if (questions.length < 3 || questions.length > 5) out.push(`${questions.length} FAQ questions (3 to 5)`);
  const bare = questions.filter((q) => !q.text.endsWith('?'));
  if (bare.length > 0) out.push(`FAQ question without a question mark: "${bare[0].text}"`);
  const items = extractFaq(g.content);
  if (items.length !== questions.length) {
    out.push(`${questions.length - items.length} FAQ question(s) are left out of the FAQPage markup: each needs a "?" and a plain answer (no list, table, image, HTML or brace)`);
  }
  for (const item of items) {
    const n = sentenceCount(item.answer);
    if (n > 3) out.push(`the answer to "${item.question}" runs to ${n} sentences (1 to 3)`);
  }
  const sections = after.filter((h) => h.level <= 2);
  if (sections.length !== 1 || sections[0].text !== CLOSING_HEADING) {
    out.push(`only "## ${CLOSING_HEADING}" may follow the FAQ, and these do: ${sections.map((s) => `"${s.text}"`).join(', ') || 'nothing'}`);
  }
  return out;
}

/** The bold direct answer: 2 to 4 sentences, in bold, first. */
function leadProblems(g: Source): string[] {
  const lead = boldLead(g.content);
  if (!lead) return ['the guide does not open with a bold direct answer'];
  const n = sentenceCount(readable(lead));
  return n >= 2 && n <= 4 ? [] : [`the bold direct answer runs to ${n} sentences (2 to 4)`];
}

/** "## Key takeaways": 4 to 6 bullets, each starting with a bold phrase. */
function takeawayProblems(g: Source): string[] {
  const headings = headingsOf(g.content);
  const heading = headings.find((h) => h.level === 2 && h.text === 'Key takeaways');
  if (!heading) return ['no "## Key takeaways" section'];
  const bullets = sectionAfter(g.content, headings, heading).split('\n').filter((l) => /^[-*+]\s+/.test(l));
  const out: string[] = [];
  if (bullets.length < 4 || bullets.length > 6) out.push(`${bullets.length} key takeaways (4 to 6)`);
  const plain = bullets.filter((b) => !/^[-*+]\s+\*\*[^*\s][^*]*\*\*/.test(b));
  if (plain.length > 0) out.push(`${plain.length} key takeaway(s) do not start with a bold phrase, for example "${plain[0].slice(0, 50)}"`);
  return out;
}

/** At least three question headings ("## ... ?") outside the FAQ, whose questions are "###" headings. */
function questionHeadingProblems(g: Source): string[] {
  const n = headingsOf(g.content).filter((h) => h.level === 2 && h.text.endsWith('?')).length;
  return n >= 3 ? [] : [`${n} question headings ("## ... ?") outside the FAQ (at least 3)`];
}

/** The closing section: last, one paragraph, the studio's facts and the contact link. */
function closingProblems(g: Source): string[] {
  const headings = headingsOf(g.content);
  const h2 = headings.filter((h) => h.level === 2);
  const last = h2[h2.length - 1];
  if (!last || last.text !== CLOSING_HEADING) return [`the last "##" section is ${last ? `"${last.text}"` : 'missing'}, not "${CLOSING_HEADING}"`];
  const tail = sectionAfter(g.content, headings, last).trim();
  const out: string[] = [];
  if (tail.split(/\n\s*\n/).filter(Boolean).length !== 1) out.push('the closing section is not one paragraph');
  if (!tail.includes('](/get-in-touch-pretoria)')) out.push('the closing section does not link to /get-in-touch-pretoria');
  if (!tail.includes(FOUNDED)) out.push(`the closing section does not say the studio was founded in ${FOUNDED}`);
  if (!STREET.test(tail) || !tail.includes(BUSINESS.address.suburb)) out.push(`the closing section does not give the address (${BUSINESS.address.street}, ${BUSINESS.address.suburb})`);
  return out;
}

/** Links: every internal one resolves, none is the guide itself, 3 or more distinct, the contact page among them. */
function linkProblems(g: Source): string[] {
  const out: string[] = [];
  const internal = new Set<string>();
  for (const { href, target } of linksOf(g.content)) {
    if (/^(?:tel|mailto|sms):/i.test(href)) continue;
    if (/^https?:\/\//i.test(href)) {
      let host = '';
      try {
        host = new URL(href).hostname;
      } catch {
        out.push(`"${href}" is not a link`);
        continue;
      }
      if (!EXTERNAL_OK.has(host)) out.push(`links out to ${href}: only ${[...EXTERNAL_OK].join(', ')} is allowed (an authoritative source that returns 200)`);
      continue;
    }
    if (!href.startsWith('/')) {
      out.push(`link "${href}" is not a site path: it must start with "/"`);
      continue;
    }
    if (target === `${BLOG_PATH}/${g.slug}`) out.push('links to itself');
    else if (!routeExists(target)) out.push(`links to ${target}, which is not a page: no such guide or route, or a page that only redirects`);
    else internal.add(target);
  }
  if (internal.size < 3) out.push(`${internal.size} distinct internal links (3 to 6 in the template, and at least 3)`);
  if (!internal.has('/get-in-touch-pretoria')) out.push('no link to /get-in-touch-pretoria');
  return out;
}

const PILLAR = '/web-design-pretoria';
const WEB_PRICES = '/pricing/website-design-pretoria';

/** Anchors keep the keyword ownership (D1): the pillar, the homepage and the logo page each own a phrase. */
function anchorProblems(g: Source): string[] {
  const out: string[] = [];
  for (const { text, target } of linksOf(g.content)) {
    const words = text.toLowerCase().replace(/\s+/g, ' ').trim();
    if ((target === PILLAR || target === WEB_PRICES) && words.includes('web design pretoria')) {
      out.push(`the anchor "${text}" points at ${target}: the pillar owns "web design Pretoria" (D1). Anchor the pillar "web design in Pretoria" and the price page "website design prices and packages"`);
    }
    if (target === '/' && !/home ?page|wl creationx/.test(words)) {
      out.push(`the homepage anchor "${text}": the homepage owns "graphic design company Pretoria" (D1), so anchor it "homepage" or "WL CreationX"`);
    }
    if (/graphic design company(?: in)? pretoria/.test(words)) out.push(`the anchor "${text}": the homepage owns "graphic design company Pretoria" (D1)`);
    if (/logo design(?: in)? pretoria/.test(words) && target !== '/logo-design-pretoria') out.push(`the anchor "${text}" points at ${target}: the logo page owns "logo design Pretoria" (D1)`);
  }
  return out;
}

/** The owner's banned wording, from the one definition in scripts/check-built-schema.mjs. */
function copyProblems(g: Source, c: Checker): string[] {
  const text = copyOfGuide(g);
  const out: string[] = [];
  for (const m of text.matchAll(new RegExp(c.YEAR_2026.source, 'g'))) {
    const at = m.index ?? 0;
    out.push(`says 2026 (say 2027): "${text.slice(Math.max(0, at - 30), at + 20).replace(/\s+/g, ' ')}"`);
  }
  for (const rule of c.CLAIM_RULES) {
    const found = [...new Set(rule.find(text).map((m) => String(m).replace(/\s+/g, ' ').slice(0, 80)))];
    if (found.length > 0) out.push(`breaks the "${rule.id}" rule: "${found[0]}"`);
  }
  for (const rule of c.HYPE_RULES) {
    if (rule.find(text).length > 0) out.push(`hype word "${rule.id}"`);
  }
  return out;
}

/** Claims the owner's rules forbid in a guide (rules 5 and 7, D5): turnaround figures, awards, "best", legal advice. */
const FORBIDDEN: Array<[string, RegExp]> = [
  ['a turnaround or timeline figure (D5: only what the catalogue states)', /\b(?:within|in|takes?|take) (?:about |around |roughly )?\d+\s*(?:-|–|to)?\s*\d*\s*(?:business |working )?(?:days?|weeks?|hours?)\b/i],
  ['a turnaround range in words (D5)', /\b(?:one|two|three|four|five|six|seven|eight|ten) (?:to|-) (?:one|two|three|four|five|six|seven|eight|ten) (?:business |working )?(?:days?|weeks?|months?)\b/i],
  ['an award or certification claim (rule 5)', /award[- ]winning|\baward\b|certified|accredited/i],
  ['a "best" or "leading" claim (rule 5)', /\b(?:best|top|leading|number one|#1|premier) (?:graphic design|web design|branding|design|video|photography)? ?(?:agency|company|studio|designers?)\b/i],
  ['legal or compliance advice (rule 7): say who to ask instead', /consumer protection act|\bcpa\b|\bpopia\b act|information regulator/i],
];

function forbiddenProblems(g: Source): string[] {
  const text = copyOfGuide(g);
  return FORBIDDEN.flatMap(([what, re]) => {
    const m = re.exec(text);
    return m ? [`${what}: "${text.slice(Math.max(0, m.index - 25), m.index + m[0].length + 25).replace(/\s+/g, ' ')}"`] : [];
  });
}

/** Prices are typed the way the site types them (R9,850) and never as a range. Whether an amount is in the catalogue is guards.test.ts's job. */
function priceProblems(g: Source): string[] {
  const text = copyOfGuide(g);
  const out: string[] = [];
  for (const m of text.matchAll(/(?<![A-Za-z0-9])R\d{4,}(?![\d,])/g)) out.push(`"${m[0]}" has no thousands comma: write R9,850`);
  for (const m of text.matchAll(/(?<![A-Za-z0-9])R\s\d|(?<![A-Za-z0-9])R\d{1,3}[   ]\d{3}(?!\d)/g)) out.push(`"${m[0]}": no space after R and none in the thousands (R9,850)`);
  for (const m of text.matchAll(/(?<![A-Za-z0-9])R\d[\d,]*\.\d{2}(?!\d)/g)) out.push(`"${m[0]}" has cents: write R9,850`);
  const range = /(?<![A-Za-z0-9])R\s?\d[\d,]*\s*(?:–|—|-|to)\s*R\s?\d[\d,]*|\bbetween\s+R\s?\d[\d,]*\s+and\s+R\s?\d[\d,]*|\bfrom\s+R\s?\d[\d,]*\s+to\s+R\s?\d[\d,]*/gi;
  for (const m of text.matchAll(range)) out.push(`"${m[0]}" is a price range: name each catalogue item and its price instead`);
  return out;
}

/** MDX that is plain Markdown: no raw HTML or JSX, no import or export line, no unescaped brace. */
function markupProblems(g: Source): string[] {
  const prose = g.content.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const out: string[] = [];
  const tag = /(?<!\\)<(?=[A-Za-z/!?])[^\n]{0,30}/.exec(prose);
  if (tag) out.push(`raw HTML or JSX, or an unescaped "<": "${tag[0]}" (write \\< and use Markdown only)`);
  if (/^(?:import|export)\s/m.test(prose)) out.push('an import or export line: a guide is Markdown only');
  if (/(?<!\\)[{}]/.test(prose)) out.push('an unescaped "{" or "}": write \\{ and \\}');
  // The guide page loads no table plugin (remark-gfm), so a pipe table would print as one paragraph of pipes.
  if (/^\|.*\|[ \t]*$/m.test(prose)) out.push('a Markdown table: the guide page cannot render one, so write one bullet per row');
  return out;
}

/**
 * D2: no software brand, no AI or PSD file type, no "native, editable, source or open files". `fields` holds only the title
 * and the excerpt, which llms.txt copies; `all` adds the seoTitle and the body.
 */
function d2Problems(g: Source, c: Checker, scope: 'fields' | 'all'): string[] {
  const parts = [str(g.data.title), str(g.data.excerpt), ...(scope === 'all' ? [str(g.data.seoTitle), g.content] : [])];
  return parts
    .flatMap((part) => c.d2Hits(part))
    .filter((id, i, all) => all.indexOf(id) === i)
    .map((id) => `names ${id} (D2)`);
}

/** A guide dated 2026-12-01 or later runs 600 to 1,000 words. */
function lengthProblems(g: Source): string[] {
  if (str(g.data.date) < NEW_GUIDE_FROM) return [];
  const n = wordsOf(g.content);
  return n >= 600 && n <= 1000 ? [] : [`${n} words (a guide dated ${NEW_GUIDE_FROM} or later runs 600 to 1,000)`];
}

/** The cornerstone guides: a catalogue price in the bold answer, and a paragraph, not a list, under each question heading. */
function cornerstoneProblems(g: Source): string[] {
  const out: string[] = [];
  const lead = boldLead(g.content);
  const amounts = lead ? amountsIn(lead) : [];
  if (amounts.length === 0) out.push('the bold direct answer carries no price: a cornerstone guide opens with the catalogue price');
  else if (amounts.some((n) => !CATALOGUE.has(n))) out.push(`the bold direct answer shows an amount that is not in the catalogue: ${amounts.filter((n) => !CATALOGUE.has(n)).join(', ')}`);
  const lines = g.content.split('\n');
  for (const h of headingsOf(g.content).filter((x) => x.level === 2 && x.text.endsWith('?'))) {
    const next = lines.slice(h.line).find((l) => l.trim() !== '') ?? '';
    if (/^#{1,6}\s|^\s*(?:[-*+]|\d+\.)\s|^\s*\|/.test(next)) out.push(`"## ${h.text}" opens with "${next.slice(0, 24)}" and not with a direct answer in a paragraph`);
  }
  return out;
}

/** Every check that applies to every guide, for the fixtures. The corpus tests run them one at a time. */
function everyProblem(g: Source, c: Checker): string[] {
  return [
    ...frontMatterProblems(g, c),
    ...faqProblems(g),
    ...leadProblems(g),
    ...takeawayProblems(g),
    ...questionHeadingProblems(g),
    ...closingProblems(g),
    ...linkProblems(g),
    ...anchorProblems(g),
    ...copyProblems(g, c),
    ...forbiddenProblems(g),
    ...priceProblems(g),
    ...markupProblems(g),
    ...d2Problems(g, c, 'all'),
    ...lengthProblems(g),
  ];
}

describe('every guide follows docs/ARTICLE-TEMPLATE.md and the owner rules (hard rule 9)', () => {
  const guides = slugs.map(toSource);
  /** The problems of one check over every guide, one line each, leaving out the guides a named list excuses. */
  const run = (check: (g: Source) => string[], excused: ReadonlySet<string> = new Set()): string[] =>
    guides.filter((g) => !excused.has(g.slug)).flatMap((g) => check(g).map((p) => `${g.slug}: ${p}`));
  const none = (problems: string[], advice: string) => assert.deepEqual(problems, [], `${advice}\n${problems.join('\n')}`);

  test('there are guides to audit, among them the three written in Release 3 and the cornerstones', () => {
    assert.ok(guides.length >= 80, `only ${guides.length} guides`);
    for (const slug of [...WRITTEN_IN_RELEASE_3, ...CORNERSTONES]) assert.ok(guideSlugs.has(slug), `${slug} is not a guide`);
    assert.ok(CORNERSTONES.length >= 10, 'the six Start here guides, the three written in Release 3 (one is on the row) and the two price guides');
  });

  test('front matter: title, seoTitle of 60 characters or fewer, excerpt, date, author, cover image, 3 or more tags, no 2026 in the title, seoTitle or excerpt', async () => {
    const c = await loadChecker();
    none(run((g) => frontMatterProblems(g, c)), 'docs/ARTICLE-TEMPLATE.md, "File and front matter":');
  });

  test('every guide has "## Frequently asked questions" with 3 to 5 "###" questions that end in "?", plain answers, and only the closing section after it', () => {
    none(run(faqProblems), 'docs/ARTICLE-TEMPLATE.md, "The FAQ contract". The FAQPage markup is built from this section, and no guide is exempt:');
  });

  test('every guide opens with a bold direct answer of 2 to 4 sentences', () => {
    none(run(leadProblems, LONG_LEAD), 'docs/ARTICLE-TEMPLATE.md, "Body structure", item 1:');
  });

  test('the long-lead list is not stale: a guide leaves it the day its lead is four sentences', () => {
    const stale = [...LONG_LEAD].filter((slug) => !guideSlugs.has(slug) || leadProblems(toSource(slug)).length === 0);
    none(stale.map((slug) => `${slug} meets the template now: remove it from LONG_LEAD`), 'LONG_LEAD in articles.test.ts is stale:');
  });

  test('"## Key takeaways" has 4 to 6 bullets, each starting with a bold phrase', () => {
    none(run(takeawayProblems), 'docs/ARTICLE-TEMPLATE.md, "Body structure", item 2:');
  });

  test('at least three question headings outside the FAQ', () => {
    none(run(questionHeadingProblems), 'docs/ARTICLE-TEMPLATE.md, "Body structure", item 3:');
  });

  test('the closing section: "## Work with a Pretoria studio", one paragraph, founded 2013, the address and a link to /get-in-touch-pretoria', () => {
    none(run(closingProblems), 'docs/ARTICLE-TEMPLATE.md, "Body structure", item 7 (hard rule 8: the studio facts):');
  });

  test('every internal link resolves, no guide links to itself or to a page that only redirects, and each guide has 3 or more distinct internal links', () => {
    none(run(linkProblems), 'docs/ARTICLE-TEMPLATE.md, "Internal links". Link to a guide that exists or a real page:');
  });

  test('anchors keep the keyword ownership (D1): web design in Pretoria, website design prices and packages, a neutral homepage anchor', () => {
    none(run(anchorProblems), 'Descriptive anchors only, and none that takes a phrase another page owns:');
  });

  test('no 2026, no banned claim and no hype word: free consultation, unlimited, 24/7, ownership wording, "no travel charge" outside Pretoria and Centurion', async () => {
    const c = await loadChecker();
    none(run((g) => copyProblems(g, c)), 'The owner rules (rules 3, 4, 5, 7 and D2, D5, D11), from scripts/check-built-schema.mjs:');
  });

  test('no turnaround or timeline figure, award, "best agency" claim or legal advice', () => {
    none(run(forbiddenProblems), 'Rules 5 and 7 and D5: nothing the catalogue or the repo does not state, and no legal advice (say who to ask):');
  });

  test('prices are typed R9,850 (comma, no space, no cents) and never as a range; amounts are checked against the catalogue in guards.test.ts', () => {
    none(run(priceProblems), 'Hard rule 2: name each catalogue item and its price.');
  });

  test('a guide is plain Markdown: no raw HTML or JSX, no import or export line, no unescaped brace', () => {
    none(run(markupProblems), 'docs/ARTICLE-TEMPLATE.md and the MDX rule: escape "<", "{" and "}" in prose.');
  });

  test('no software brand, AI or PSD file type, or "native, editable, source or open files" (D2), except in the two explainer guides', async () => {
    const c = await loadChecker();
    none(
      guides.flatMap((g) => d2Problems(g, c, EXPLAINERS.has(g.slug) ? 'fields' : 'all').map((p) => `${g.slug}: ${p}`)),
      'Owner decision D2. llms.txt copies the title and the excerpt, so those two fields are held to it in every guide:',
    );
  });

  test('the explainer list is not stale: a guide leaves it the day it stops naming software or file formats', async () => {
    const c = await loadChecker();
    const stale = [...EXPLAINERS].filter((slug) => !guideSlugs.has(slug) || d2Problems(toSource(slug), c, 'all').length === 0);
    none(stale.map((slug) => `${slug} no longer names software or file formats: remove it from EXPLAINERS`), 'EXPLAINERS in articles.test.ts is stale:');
  });

  test('a guide dated 2026-12-01 or later runs 600 to 1,000 words, and the three written in Release 3 are among them', () => {
    const fresh = guides.filter((g) => str(g.data.date) >= NEW_GUIDE_FROM);
    for (const slug of WRITTEN_IN_RELEASE_3) assert.ok(fresh.some((g) => g.slug === slug), `${slug} is not dated ${NEW_GUIDE_FROM} or later`);
    none(fresh.flatMap((g) => lengthProblems(g).map((p) => `${g.slug}: ${p}`)), 'docs/ARTICLE-TEMPLATE.md: aim for 600 to 1,000 words, and never pad.');
  });

  test('the cornerstone guides open with a catalogue price and answer each question heading in a paragraph', () => {
    none(guides.filter((g) => CORNERSTONES.includes(g.slug)).flatMap((g) => cornerstoneProblems(g).map((p) => `${g.slug}: ${p}`)), 'A5 P1 and P2:');
  });
});

/* ------------------------------------------------------------------ */
/* The audit is not blind                                              */
/* ------------------------------------------------------------------ */

describe('the guide audit is not blind: a clean guide passes, and each check fails a guide made to break it', () => {
  const LOGO = '[logo design](/logo-design-pretoria)';
  const PRICES = '[graphic design prices](/pricing/graphic-design-pretoria)';
  const SIBLING = `[the first guide](${BLOG_PATH}/${slugs[0]})`;
  const SECTIONS = [
    '## What does a logo cost?',
    '',
    `A two-concept logo is R2,080. See ${PRICES} for the other options.`,
    '',
    '## How do you brief a designer?',
    '',
    `Send a short brief with your audience and your deadline. Read ${SIBLING} first.`,
    '',
    '## Which package should you choose?',
    '',
    `Choose the number of concepts you need. See our ${LOGO} page.`,
  ].join('\n');
  const FAQ = [
    '## Frequently asked questions',
    '',
    '### Is the price fixed?',
    '',
    'Yes. The price list shows it.',
    '',
    '### Can I change the design?',
    '',
    'Yes. Two rounds of changes are built into the quoted price.',
    '',
    '### How do I start?',
    '',
    'Send a short brief.',
  ].join('\n');
  const CLOSING = `## ${CLOSING_HEADING}\n\nWL CreationX was founded in 2013 and works from 194 Bancor Avenue in Waterkloof Glen, Pretoria. [Send us your brief](/get-in-touch-pretoria).`;
  const TAKEAWAYS = ['- **First:** one.', '- **Second:** two.', '- **Third:** three.', '- **Fourth:** four.'];
  const LEAD = '**A two-concept logo is R2,080 at WL CreationX. The price list shows the other options.**';

  const compose = (over: Partial<{ lead: string; takeaways: string[]; sections: string; faq: string; closing: string }> = {}): string => {
    const p = { lead: LEAD, takeaways: TAKEAWAYS, sections: SECTIONS, faq: FAQ, closing: CLOSING, ...over };
    return [p.lead, '', '## Key takeaways', '', ...p.takeaways, '', p.sections, '', p.faq, '', p.closing].join('\n');
  };
  const DATA = {
    title: 'How Much Does a Logo Cost in South Africa? (2027)',
    seoTitle: 'Logo Cost in South Africa (2027)',
    excerpt: 'A two-concept logo is R2,080 at WL CreationX. This guide explains what the price pays for and how to brief the work.',
    date: '2026-11-30',
    updated: '2026-12-01',
    author: 'WL CreationX Team',
    coverImage: '/images/blog/default.jpg',
    tags: ['logo design', 'pricing', 'south africa'],
    category: 'Guides',
  };
  const fixture = (over: { data?: Record<string, unknown>; content?: string } = {}): Source => ({
    slug: 'fixture-guide',
    data: { ...DATA, ...over.data },
    content: over.content ?? compose(),
  });
  /** `n` plain words, to bring a guide to a length. */
  const pad = (n: number) => Array.from({ length: Math.max(0, n) }, () => 'word').join(' ');
  /** The fixture with a paragraph added to its last question section. */
  const withParagraph = (text: string, data?: Record<string, unknown>) => fixture({ data, content: compose({ sections: `${SECTIONS}\n\n${text}` }) });

  test('a clean guide passes every check', async () => {
    const c = await loadChecker();
    assert.deepEqual(everyProblem(fixture(), c), []);
    assert.deepEqual(cornerstoneProblems(fixture()), []);
  });

  test('the fixture is a real guide shape: extractFaq reads its three questions and it has three question headings', () => {
    assert.equal(extractFaq(fixture().content).length, 3);
    assert.equal(headingsOf(fixture().content).filter((h) => h.level === 2 && h.text.endsWith('?')).length, 3);
  });

  const BREAKS: Array<{ name: string; make: () => Source; expect: RegExp }> = [
    // front matter
    { name: 'a missing title', make: () => fixture({ data: { title: undefined } }), expect: /title is missing/ },
    { name: 'a date that YAML turns into a Date (unquoted)', make: () => fixture({ data: { date: new Date('2026-12-01') } }), expect: /date is missing, empty or not text/ },
    { name: 'a seoTitle of 61 characters', make: () => fixture({ data: { seoTitle: 'x'.repeat(61) } }), expect: /seoTitle is 61 characters/ },
    { name: 'an excerpt that is a few words', make: () => fixture({ data: { excerpt: 'Short.' } }), expect: /excerpt is 6 characters/ },
    { name: 'an excerpt that is too long', make: () => fixture({ data: { excerpt: 'x'.repeat(161) } }), expect: /excerpt is 161 characters/ },
    { name: 'two tags', make: () => fixture({ data: { tags: ['logo', 'brand'] } }), expect: /fewer than 3 tags/ },
    { name: 'a cover image that is not a file', make: () => fixture({ data: { coverImage: '/images/blog/no-such-cover.jpg' } }), expect: /coverImage .* is not a file/ },
    { name: '2026 in the title', make: () => fixture({ data: { title: 'Logo Cost 2026' } }), expect: /title says 2026/ },
    { name: '2026 in the seoTitle', make: () => fixture({ data: { seoTitle: 'Logo Cost (2026)' } }), expect: /seoTitle says 2026/ },
    { name: '2026 in the excerpt', make: () => fixture({ data: { excerpt: `${DATA.excerpt} Prices for 2026.` } }), expect: /excerpt says 2026/ },
    // the FAQ contract
    { name: 'no FAQ section', make: () => fixture({ content: compose({ faq: '' }) }), expect: /no "## Frequently asked questions" section/ },
    { name: 'an FAQ heading that says FAQ', make: () => fixture({ content: compose({ faq: FAQ.replace('Frequently asked questions', 'FAQ') }) }), expect: /the FAQ heading reads "## FAQ"/ },
    { name: 'an FAQ heading at level 3', make: () => fixture({ content: compose({ faq: FAQ.replace('## Frequently', '### Frequently') }) }), expect: /the FAQ heading reads "### Frequently asked questions"/ },
    { name: 'two FAQ questions', make: () => fixture({ content: compose({ faq: FAQ.split('\n').slice(0, 9).join('\n') }) }), expect: /2 FAQ questions/ },
    {
      name: 'six FAQ questions',
      make: () => fixture({ content: compose({ faq: `${FAQ}\n\n### One more?\n\nYes.\n\n### And another?\n\nYes.\n\n### And a last one?\n\nYes.` }) }),
      expect: /6 FAQ questions/,
    },
    { name: 'a question without a question mark', make: () => fixture({ content: compose({ faq: FAQ.replace('How do I start?', 'How to start') }) }), expect: /FAQ question without a question mark/ },
    { name: 'an answer that is a list', make: () => fixture({ content: compose({ faq: FAQ.replace('Send a short brief.', '- one\n- two') }) }), expect: /left out of the FAQPage markup/ },
    { name: 'a question with no answer', make: () => fixture({ content: compose({ faq: FAQ.replace('Send a short brief.', '') }) }), expect: /left out of the FAQPage markup/ },
    { name: 'a four-sentence answer', make: () => fixture({ content: compose({ faq: FAQ.replace('Yes. The price list shows it.', 'Yes. It is fixed. The list shows it. Ask us.') }) }), expect: /runs to 4 sentences/ },
    { name: 'a level-4 heading inside the FAQ', make: () => fixture({ content: compose({ faq: FAQ.replace('### Is the price fixed?', '#### Is the price fixed?') }) }), expect: /only "###" questions may sit inside the FAQ/ },
    { name: 'a section between the FAQ and the closing', make: () => fixture({ content: compose({ faq: `${FAQ}\n\n## More reading\n\nMore.` }) }), expect: /only "## Work with a Pretoria studio" may follow the FAQ/ },
    // the shape
    { name: 'no bold direct answer', make: () => fixture({ content: compose({ lead: 'A logo is R2,080. The list shows more.' }) }), expect: /does not open with a bold direct answer/ },
    { name: 'a one-sentence bold answer', make: () => fixture({ content: compose({ lead: '**A logo costs R2,080 at WL CreationX.**' }) }), expect: /runs to 1 sentences \(2 to 4\)/ },
    { name: 'a five-sentence bold answer', make: () => fixture({ content: compose({ lead: '**One. Two. Three. Four. Five.**' }) }), expect: /runs to 5 sentences \(2 to 4\)/ },
    { name: 'three key takeaways', make: () => fixture({ content: compose({ takeaways: TAKEAWAYS.slice(0, 3) }) }), expect: /3 key takeaways/ },
    { name: 'seven key takeaways', make: () => fixture({ content: compose({ takeaways: [...TAKEAWAYS, '- **Fifth:** five.', '- **Sixth:** six.', '- **Seventh:** seven.'] }) }), expect: /7 key takeaways/ },
    { name: 'a takeaway with no bold phrase', make: () => fixture({ content: compose({ takeaways: [...TAKEAWAYS.slice(0, 3), '- Fourth: four.'] }) }), expect: /do not start with a bold phrase/ },
    { name: 'no key takeaways section', make: () => fixture({ content: compose().replace('## Key takeaways', '## Summary') }), expect: /no "## Key takeaways" section/ },
    { name: 'two question headings', make: () => fixture({ content: compose({ sections: SECTIONS.replace('## Which package should you choose?', '## The packages') }) }), expect: /2 question headings/ },
    { name: 'a closing section that is not last', make: () => fixture({ content: `${compose()}\n\n## One more thing\n\nText.` }), expect: /the last "##" section is "One more thing"/ },
    { name: 'a closing without the contact link', make: () => fixture({ content: compose({ closing: CLOSING.replace('[Send us your brief](/get-in-touch-pretoria)', 'Send us your brief') }) }), expect: /does not link to \/get-in-touch-pretoria/ },
    { name: 'a closing that gives no founding year', make: () => fixture({ content: compose({ closing: CLOSING.replace('founded in 2013', 'founded long ago') }) }), expect: /founded in 2013/ },
    { name: 'a closing that gives no address', make: () => fixture({ content: compose({ closing: CLOSING.replace('194 Bancor Avenue in Waterkloof Glen, ', '') }) }), expect: /does not give the address/ },
    { name: 'a closing of two paragraphs', make: () => fixture({ content: compose({ closing: `${CLOSING}\n\nAnd a second paragraph.` }) }), expect: /not one paragraph/ },
    // links
    { name: 'a link to a page that does not exist', make: () => fixture({ content: compose().replace('/logo-design-pretoria', '/no-such-page') }), expect: /links to \/no-such-page, which is not a page/ },
    { name: 'a link to a guide that does not exist', make: () => fixture({ content: compose().replace(`${BLOG_PATH}/${slugs[0]}`, `${BLOG_PATH}/no-such-guide`) }), expect: /no-such-guide, which is not a page/ },
    ...(REDIRECT_ONLY
      ? [{ name: 'a link to a page that only redirects', make: () => fixture({ content: compose().replace('/logo-design-pretoria', REDIRECT_ONLY) }), expect: new RegExp(`${REDIRECT_ONLY}, which is not a page`) }]
      : []),
    { name: 'a guide that links to itself', make: () => fixture({ content: compose().replace(`${BLOG_PATH}/${slugs[0]}`, `${BLOG_PATH}/fixture-guide`) }), expect: /links to itself/ },
    { name: 'a link out to another site', make: () => fixture({ content: compose().replace('(/logo-design-pretoria)', '(https://example.com/logos)') }), expect: /links out to https:\/\/example\.com\/logos/ },
    { name: 'a relative link', make: () => fixture({ content: compose().replace('(/logo-design-pretoria)', '(logo-design-pretoria)') }), expect: /is not a site path/ },
    {
      name: 'fewer than three distinct internal links',
      make: () => fixture({ content: compose().replace('(/logo-design-pretoria)', '(/get-in-touch-pretoria)').replace('(/pricing/graphic-design-pretoria)', '(/get-in-touch-pretoria)') }),
      expect: /2 distinct internal links/,
    },
    { name: 'no link to the contact page', make: () => fixture({ content: compose({ closing: CLOSING.replace('(/get-in-touch-pretoria)', '(/pricing)') }) }), expect: /no link to \/get-in-touch-pretoria/ },
    { name: '"web design Pretoria" anchored to the pillar', make: () => fixture({ content: compose().replace(LOGO, '[web design Pretoria](/web-design-pretoria)') }), expect: /the pillar owns "web design Pretoria"/ },
    { name: '"web design Pretoria" anchored to the price page', make: () => fixture({ content: compose().replace(LOGO, '[Web Design Pretoria](/pricing/website-design-pretoria)') }), expect: /the pillar owns "web design Pretoria"/ },
    { name: 'a homepage link anchored "graphic design company"', make: () => fixture({ content: compose().replace(LOGO, '[graphic design company](/)') }), expect: /the homepage owns "graphic design company Pretoria"/ },
    { name: '"logo design Pretoria" anchored to another page', make: () => fixture({ content: compose().replace(LOGO, '[logo design Pretoria](/pricing/graphic-design-pretoria)') }), expect: /the logo page owns "logo design Pretoria"/ },
    // the owner's wording
    { name: '2026 in the body', make: () => withParagraph('Prices for 2026.'), expect: /says 2026/ },
    { name: 'a free consultation', make: () => withParagraph('Book a free consultation.'), expect: /"free-offer" rule/ },
    { name: 'unlimited revisions', make: () => withParagraph('We offer unlimited revisions.'), expect: /"unlimited" rule/ },
    { name: '24/7 support', make: () => withParagraph('We give 24/7 support.'), expect: /"24\/7" rule/ },
    { name: 'an ownership promise', make: () => withParagraph('You own the files once the project is paid for.'), expect: /"ownership" rule/ },
    { name: 'a travel promise next to Sandton', make: () => withParagraph('We film in Pretoria and Sandton with no extra travel charge.'), expect: /"travel" rule/ },
    { name: 'a VAT statement', make: () => withParagraph('Prices exclude VAT.'), expect: /"vat" rule/ },
    { name: 'another firm named', make: () => withParagraph('We cost less than Juicy Designs.'), expect: /"other-firms" rule/ },
    { name: 'a hype word', make: () => withParagraph('A seamless process.'), expect: /hype word "seamless"/ },
    { name: 'a turnaround figure', make: () => withParagraph('We deliver within 3 days.'), expect: /a turnaround or timeline figure/ },
    { name: 'a turnaround range in words', make: () => withParagraph('Expect two to three weeks.'), expect: /a turnaround range in words/ },
    { name: 'an award claim', make: () => withParagraph('We are an award-winning studio.'), expect: /an award or certification claim/ },
    { name: 'a "best agency" claim', make: () => withParagraph('We are the best design agency.'), expect: /a "best" or "leading" claim/ },
    { name: 'legal advice', make: () => withParagraph('The Consumer Protection Act says you must do this.'), expect: /legal or compliance advice/ },
    { name: 'a software brand', make: () => withParagraph('We work in Photoshop.'), expect: /names a software brand \(D2\)/ },
    { name: 'the AI file type', make: () => withParagraph('You get AI, EPS and PDF files.'), expect: /names the AI file type \(D2\)/ },
    { name: 'native files', make: () => withParagraph('We hand over the native files.'), expect: /names native, editable, source or open files \(D2\)/ },
    // prices
    { name: 'a price with no comma', make: () => withParagraph('A logo is R2080.'), expect: /has no thousands comma/ },
    { name: 'a price with a space in the thousands', make: () => withParagraph('A logo is R2 080.'), expect: /no space after R/ },
    { name: 'a price with cents', make: () => withParagraph('A logo is R2,080.00.'), expect: /has cents/ },
    { name: 'a range between two prices', make: () => withParagraph('Logos run between R2,080 and R4,160.'), expect: /is a price range/ },
    { name: 'a range with a dash', make: () => withParagraph('Logos are R2,080-R4,160.'), expect: /is a price range/ },
    // markup
    { name: 'a raw HTML tag', make: () => withParagraph('Some <b>bold</b> words.'), expect: /raw HTML or JSX/ },
    { name: 'a JSX component', make: () => withParagraph('<PriceTable />'), expect: /raw HTML or JSX/ },
    { name: 'an import line', make: () => withParagraph("import Thing from './thing'"), expect: /an import or export line/ },
    { name: 'an unescaped brace', make: () => withParagraph('A {brace} here.'), expect: /an unescaped "\{" or "\}"/ },
    { name: 'a Markdown table', make: () => withParagraph('| a | b |\n|---|---|\n| 1 | 2 |'), expect: /a Markdown table/ },
    // the length of a new guide
    { name: 'a new guide of a few words', make: () => fixture({ data: { date: '2026-12-01' } }), expect: /words \(a guide dated 2026-12-01 or later runs 600 to 1,000\)/ },
    { name: 'a new guide of 1,001 words', make: () => withParagraph(pad(1001 - wordsOf(compose())), { date: '2026-12-01' }), expect: /1001 words/ },
  ];

  for (const { name, make, expect } of BREAKS) {
    test(`fails ${name}`, async () => {
      const c = await loadChecker();
      const found = everyProblem(make(), c);
      assert.ok(found.some((p) => expect.test(p)), `no problem matched ${expect}. Found: ${JSON.stringify(found)}`);
    });
  }

  test('the length rule is 600 to 1,000 words for a new guide and applies to nothing older', async () => {
    const c = await loadChecker();
    const long = (words: number, date: string) => withParagraph(pad(words - wordsOf(compose())), { date });
    for (const words of [600, 800, 1000]) assert.deepEqual(lengthProblems(long(words, '2026-12-01')), [], `${words} words`);
    for (const words of [599, 1001]) assert.equal(lengthProblems(long(words, '2026-12-01')).length, 1, `${words} words`);
    assert.equal(wordsOf(long(1000, '2026-12-01').content), 1000, 'the padding lands on the count it asks for');
    assert.deepEqual(lengthProblems(long(2000, '2026-11-30')), [], 'an older guide keeps its length');
    assert.deepEqual(lengthProblems(fixture({ data: { date: '2026-11-30' } })), [], 'and so does a short one');
    assert.equal(lengthProblems(fixture({ data: { date: '2027-01-05' } })).length, 1, 'a guide dated later still counts as new');
    assert.deepEqual(everyProblem(long(800, '2026-12-01'), c), []);
  });

  test('wordsOf counts what a reader sees: link targets, heading marks, list markers and emphasis marks are not words', () => {
    assert.equal(wordsOf('## Two words\n\n- **Bold** then [a link](/a/long/path-name) here.'), 7);
    assert.equal(wordsOf('Plain text.'), 2);
    assert.equal(wordsOf(''), 0);
  });

  test('the cornerstone check fails a guide with no price in the bold answer, a price that is not in the catalogue, or a list under a question', () => {
    const no = cornerstoneProblems(fixture({ content: compose({ lead: '**A logo costs what the list says. Ask us.**' }) }));
    assert.ok(no.some((p) => /carries no price/.test(p)), JSON.stringify(no));
    const wrong = cornerstoneProblems(fixture({ content: compose({ lead: '**A logo costs R2,081. The list shows more.**' }) }));
    assert.ok(wrong.some((p) => /not in the catalogue: 2081/.test(p)), JSON.stringify(wrong));
    const list = cornerstoneProblems(fixture({ content: compose({ sections: SECTIONS.replace('A two-concept logo is R2,080. See', '- A two-concept logo is R2,080. See') }) }));
    assert.ok(list.some((p) => /and not with a direct answer in a paragraph/.test(p)), JSON.stringify(list));
    const sub = cornerstoneProblems(fixture({ content: compose({ sections: SECTIONS.replace('A two-concept logo is R2,080. See', '### Two concepts\n\nA two-concept logo is R2,080. See') }) }));
    assert.ok(sub.some((p) => /and not with a direct answer in a paragraph/.test(p)), JSON.stringify(sub));
  });

  test('routeExists tells a guide, a page, a redirect-only page and a made-up path apart', () => {
    assert.equal(routeExists('/'), true);
    assert.equal(routeExists('/pricing/website-design-pretoria'), true);
    assert.equal(routeExists(`${BLOG_PATH}/${slugs[0]}`), true);
    assert.equal(routeExists(`${BLOG_PATH}/the-history-of-graphic-design-in-south-africa`), true, 'the History article is a route, not an MDX file');
    assert.equal(routeExists(BLOG_PATH), true);
    if (REDIRECT_ONLY) assert.equal(routeExists(REDIRECT_ONLY), false, `${REDIRECT_ONLY} only redirects, so it is not a destination`);
    assert.equal(routeExists('/no-such-page'), false);
    assert.equal(routeExists(`${BLOG_PATH}/no-such-guide`), false);
    assert.equal(routeExists('/pricing/[slug]'), false);
  });

  test('the excused lists name guides that exist, and the explainers still name software', async () => {
    const c = await loadChecker();
    for (const slug of [...LONG_LEAD, ...EXPLAINERS]) assert.ok(guideSlugs.has(slug), `${slug} is not a guide`);
    for (const slug of EXPLAINERS) assert.ok(d2Problems(toSource(slug), c, 'all').length > 0, slug);
    // the check that excuses them is the one that fails any other guide
    const figma = withParagraph('We use Figma.');
    assert.ok(d2Problems(figma, c, 'all').length > 0);
    assert.deepEqual(d2Problems(figma, c, 'fields'), [], 'the fields scope reads the title and the excerpt only');
    assert.ok(d2Problems(fixture({ data: { title: 'Figma tips' } }), c, 'fields').length > 0, 'and it does read those two');
  });
});
