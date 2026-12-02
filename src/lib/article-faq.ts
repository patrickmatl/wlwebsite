/**
 * Reads the FAQ section of a guide, so the guide's FAQPage markup is built from
 * the text a reader sees and can never differ from it.
 *
 * The contract (docs/ARTICLE-TEMPLATE.md, "The FAQ contract"):
 *
 *   ## Frequently asked questions          the heading, level 2, exactly this text
 *   ### Question that ends in a ?          one level-3 heading per question
 *   Answer, one or more plain paragraphs   up to the next heading of any level (or a horizontal rule)
 *   ## Work with a Pretoria studio         the first level-2 heading after it closes the section
 *
 * What comes back:
 *
 *   - `question` is the heading text a reader sees.
 *   - `answer` is the plain paragraphs under it, joined with one space, with the
 *     markdown taken out: a link becomes its text, bold, italics and code marks
 *     go, a backslash escape becomes the character it escapes. That is the text
 *     the page renders, so the JSON-LD and the page say the same words. A mark
 *     goes only where the page would use it: a `*` that cannot open or close an
 *     emphasis (as in "from R1,290*, the pack from R2,490*.") stays, and so does a
 *     backslash that ends a paragraph.
 *
 * What is left out, always on the safe side. The markup may say less than the
 * page, never more:
 *
 *   - a `###` heading that does not end in "?" is not a question,
 *   - a question with no answer,
 *   - a question whose answer holds anything that is not plain prose: a list, a
 *     table, a quote, a code block, an image, an HTML or JSX tag, an
 *     unescaped brace (MDX reads that as code), or a reference-style link (a
 *     `[label]: url` definition line, which the page hides, or a `[text][label]`
 *     link, which the page shows as `text`). Its rendered text cannot be read
 *     back from the source with certainty. Inline links, `[text](/path)`, are fine.
 *
 * `articles.test.ts` renders every guide's FAQ section with the same compiler
 * the site uses and checks that each item is in the rendered text.
 *
 * No dependencies: the blog page, the tests and any script can import it.
 */

export type FaqItem = { question: string; answer: string };

/** The heading text of the FAQ section, as the template writes it. */
export const FAQ_HEADING = 'Frequently asked questions';

type Heading = { index: number; level: number; text: string };

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const ATX_HEADING = /^ {0,3}(#{1,6})(?:[ \t]+|$)/;

/**
 * A line that starts something other than a plain paragraph (a thematic break is handled apart): a list item, a
 * quote, a table row, a tag, a fence, a setext underline, a footnote definition, or a link reference definition
 * (`[label]: /url "Title"`). The last one is invisible on the page, so reading it as prose would put its words
 * into the markup and not into the page.
 */
const NOT_PROSE_LINE = /^ {0,3}(?:[-*+](?:[ \t]|$)|\d{1,9}[.)](?:[ \t]|$)|>|\||<|`{3,}|~{3,}|=+[ \t]*$|\[\^[^\]]+\]:|\[[^\]]+\]:[ \t]*\S)/;
/**
 * A link reference definition, as the document defines it. The footnote form `[^1]:` is not one. A definition
 * defines for the whole document even inside a list item or a quote (`- [1]: /pricing`), so those count too:
 * over-reading one only makes extractFaq more careful.
 */
const REFERENCE_DEFINITION = /^[ \t]*(?:(?:>[ \t]?|[-*+][ \t]+|\d{1,9}[.)][ \t]+)[ \t]*)*\[([^\]^][^\]]*)\]:[ \t]*\S/;
const INDENTED_CODE = /^(?: {4,}|\t)\S/;
/** A horizontal rule: three or more of the same mark, alone on the line. */
const THEMATIC_BREAK = /^ {0,3}(?:(?:-[ \t]*){3,}|(?:\*[ \t]*){3,}|(?:_[ \t]*){3,})$/;

/** Private-use characters that fence off text which the markdown rules must not touch. */
const OPEN = String.fromCharCode(0xe000);
const CLOSE = String.fromCharCode(0xe001);
const PARKED = new RegExp(`${OPEN}(\\d+)${CLOSE}`, 'g');

/** The character references a guide may use, by name. Numeric ones are decoded for any code point. */
const NAMED_ENTITIES = new Map<string, string>([
  ['amp', '&'],
  ['lt', '<'],
  ['gt', '>'],
  ['quot', '"'],
  ['apos', "'"],
  ['nbsp', String.fromCodePoint(0xa0)],
  ['ndash', String.fromCodePoint(0x2013)],
  ['mdash', String.fromCodePoint(0x2014)],
  ['lsquo', String.fromCodePoint(0x2018)],
  ['rsquo', String.fromCodePoint(0x2019)],
  ['ldquo', String.fromCodePoint(0x201c)],
  ['rdquo', String.fromCodePoint(0x201d)],
  ['hellip', String.fromCodePoint(0x2026)],
  ['middot', String.fromCodePoint(0xb7)],
  ['bull', String.fromCodePoint(0x2022)],
  ['times', String.fromCodePoint(0xd7)],
  ['copy', String.fromCodePoint(0xa9)],
  ['reg', String.fromCodePoint(0xae)],
  ['trade', String.fromCodePoint(0x2122)],
]);

function decodeEntity(whole: string, body: string): string {
  if (body[0] === '#') {
    const code = body[1]?.toLowerCase() === 'x' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
    return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
  }
  return NAMED_ENTITIES.get(body.toLowerCase()) ?? whole;
}

/** Whitespace, punctuation or a symbol: what CommonMark treats as "not a word character" beside a delimiter run. */
const EDGE = '\\s\\p{P}\\p{S}';

/**
 * `*text*`, `**text**` or `***text***`: a run of exactly `n` asterisks that CAN OPEN, then one that CAN CLOSE,
 * by CommonMark's flanking rules. A star that cannot open or close stays a star, as it does on the page: in
 * "from R1,290*, the pack from R2,490*." neither star can open (each follows a digit and precedes punctuation),
 * so both are printed and the markup must keep them.
 *
 *   can open   not before whitespace, and either not before punctuation, or after whitespace/punctuation/start
 *   can close  not after whitespace, and either not after punctuation, or before whitespace/punctuation/end
 */
function starPair(n: number): RegExp {
  const run = `\\*{${n}}(?!\\*)`;
  const open = `(?<!\\*)(?:(?<![^${EDGE}])${run}(?=\\S)|(?<=[^${EDGE}])${run}(?=[^${EDGE}]))`;
  const close = `(?<!\\*)(?:(?<=[^${EDGE}])${run}|(?<=[\\p{P}\\p{S}])${run}(?![^${EDGE}]))`;
  return new RegExp(`${open}([\\s\\S]*?\\S)${close}`, 'gu');
}

/** A link label as a definition and a use agree on it: case and runs of spaces do not matter. */
const normaliseLabel = (label: string): string => label.trim().replace(/\s+/g, ' ').toLowerCase();

/**
 * The words a reader sees for a run of inline markdown, or null when the run holds
 * something that renders differently from its source (an image, an HTML or JSX
 * tag, an unescaped brace, a reference-style link).
 *
 * Handles what a guide's prose uses: links, bold, italics, code spans, backslash
 * escapes, character references and autolinks. Whitespace is collapsed to single
 * spaces, as a browser shows it.
 *
 * `defined` holds the labels of the link reference definitions in the whole document (lower-cased, spaces
 * collapsed). A bare `[label]` that one of them names is a link on the page, shown as `label`, so a run that
 * holds one is not plain. `extractFaq` passes it in; with none, only the explicit `[text][label]` forms count.
 */
export function stripInlineMarkdown(raw: string, defined: ReadonlySet<string> = new Set()): string | null {
  const parked: string[] = [];
  const park = (text: string) => `${OPEN}${parked.push(text) - 1}${CLOSE}`;
  let text = raw;

  // Code spans first: nothing inside one is markdown, not even a backslash.
  text = text.replace(/(`+)(?!`)([\s\S]*?[^`])\1(?!`)/g, (_whole, _ticks: string, code: string) => {
    const inner = code.replace(/\s+/g, ' ');
    return park(/^ .*[^ ].* $/.test(inner) ? inner.slice(1, -1) : inner);
  });
  // A backslash before punctuation is a literal character, not markup.
  text = text.replace(/\\([!-/:-@[-`{-~])/g, (_whole, ch: string) => park(ch));
  // Character references.
  text = text.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (whole, body: string) => park(decodeEntity(whole, body)));
  // Autolinks: <https://example.com> shows the address.
  text = text.replace(/<((?:https?:\/\/|mailto:)[^\s<>]+)>/gi, (_whole, url: string) => park(url.replace(/^mailto:/i, '')));

  // What is left must be prose.
  if (/!\[/.test(text) || /<\/?[A-Za-z!?]/.test(text) || /[{}]/.test(text)) return null;

  // Links: [text](destination "title") shows the text. Link text may hold one level of brackets.
  const link = /\[((?:[^[\]]|\[[^[\]]*\])*)\]\(\s*(?:<[^>\n]*>|[^\s()]*(?:\([^\s()]*\)[^\s()]*)*)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;
  for (let pass = 0; pass < 3; pass += 1) {
    const next = text.replace(link, '$1');
    if (next === text) break;
    text = next;
  }

  // Reference-style links render as links, so their source is not the text a reader sees: [text][label],
  // [text][] and a bare [label] that a definition names. (The definition line itself is not prose either:
  // see NOT_PROSE_LINE.) By now every inline link above has been reduced to its text.
  if (/\]\[/.test(text)) return null;
  if (defined.size > 0) {
    for (const group of text.matchAll(/\[([^[\]]+)\]/g)) {
      if (defined.has(normaliseLabel(group[1]))) return null;
    }
  }

  // Emphasis. Asterisks follow the flanking rules (starPair); an underscore inside a word stays.
  const marks: RegExp[] = [
    starPair(3),
    starPair(2),
    /(?<![A-Za-z0-9])__(?=\S)([\s\S]*?\S)__(?![A-Za-z0-9])/g,
    starPair(1),
    /(?<![A-Za-z0-9])_(?=\S)([\s\S]*?\S)_(?![A-Za-z0-9])/g,
  ];
  for (let pass = 0; pass < 4; pass += 1) {
    const before = text;
    for (const mark of marks) text = text.replace(mark, '$1');
    if (text === before) break;
  }

  return text
    .replace(PARKED, (_whole, i: string) => parked[Number(i)] ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Level-1 to level-6 headings outside fenced code. */
function headingsOf(lines: string[]): Heading[] {
  const found: Heading[] = [];
  let fence: string | null = null;
  lines.forEach((line, index) => {
    const marker = FENCE.exec(line)?.[1];
    if (fence) {
      if (marker && marker[0] === fence[0] && marker.length >= fence.length) fence = null;
      return;
    }
    if (marker) {
      fence = marker;
      return;
    }
    const heading = ATX_HEADING.exec(line);
    if (heading) {
      const text = line
        .replace(/^ {0,3}#{1,6}[ \t]*/, '')
        .replace(/[ \t]+#+[ \t]*$/, '')
        .trim();
      found.push({ index, level: heading[1].length, text });
    }
  });
  return found;
}

/**
 * A backslash that ends a line inside a paragraph is a hard line break and shows no character. That needs an
 * ODD run of backslashes (an even run is escaped backslashes) and a line after it: at the end of a paragraph
 * the backslash is an ordinary character and the page prints it. Takes the break's backslash off and leaves
 * any escaped pairs for stripInlineMarkdown.
 */
const withoutHardBreak = (line: string): string => line.replace(/(?<!\\)((?:\\\\)*)\\$/, '$1');

/**
 * The plain text of an answer, or null when the lines are not plain prose.
 *
 * A horizontal rule after a blank line ends the answer: older guides close the FAQ with a rule and a
 * closing paragraph, and neither belongs to the last answer. A rule or an "=====" line right under
 * a line of text turns that text into a heading, so such an answer is not plain prose.
 */
function answerText(lines: string[], defined: ReadonlySet<string>): string | null {
  const paragraphs: string[][] = [[]];
  for (const line of lines) {
    if (line.trim() === '') {
      if (paragraphs[paragraphs.length - 1].length > 0) paragraphs.push([]);
      continue;
    }
    const current = paragraphs[paragraphs.length - 1];
    if (THEMATIC_BREAK.test(line)) {
      if (current.length > 0) return null;
      break;
    }
    if (NOT_PROSE_LINE.test(line) || (current.length === 0 && INDENTED_CODE.test(line))) return null;
    current.push(line.trim());
  }
  const words: string[] = [];
  for (const paragraph of paragraphs) {
    if (paragraph.length === 0) continue;
    // A hard break only counts when a line follows it; the last line of a paragraph keeps its backslash.
    const joined = paragraph.map((line, i) => (i < paragraph.length - 1 ? withoutHardBreak(line) : line)).join(' ');
    const text = stripInlineMarkdown(joined, defined);
    if (text === null) return null;
    if (text) words.push(text);
  }
  return words.length > 0 ? words.join(' ') : null;
}

/** The labels of the link reference definitions in a document, outside code fences. */
function referenceLabels(lines: string[]): Set<string> {
  const labels = new Set<string>();
  let fence: string | null = null;
  for (const line of lines) {
    const marker = FENCE.exec(line)?.[1];
    if (fence) {
      if (marker && marker[0] === fence[0] && marker.length >= fence.length) fence = null;
      continue;
    }
    if (marker) {
      fence = marker;
      continue;
    }
    const definition = REFERENCE_DEFINITION.exec(line);
    if (definition) labels.add(normaliseLabel(definition[1]));
  }
  return labels;
}

/**
 * The questions and answers in a guide's FAQ section, in the order the page shows
 * them. Empty when the guide has no FAQ section.
 */
export function extractFaq(content: string): FaqItem[] {
  const lines = content.replace(/\r\n?/g, '\n').split('\n');
  const headings = headingsOf(lines);
  // A bare [label] anywhere in the guide may be a link to a definition elsewhere in it.
  const defined = referenceLabels(lines);

  const start = headings.findIndex(
    (h) => h.level === 2 && stripInlineMarkdown(h.text, defined)?.toLowerCase() === FAQ_HEADING.toLowerCase(),
  );
  if (start === -1) return [];

  // The section runs to the next heading of level 1 or 2, or to the end of the guide.
  const after = headings.slice(start + 1);
  const closing = after.find((h) => h.level <= 2);
  const end = closing ? closing.index : lines.length;
  const inside = after.filter((h) => h.index < end);

  const items: FaqItem[] = [];
  inside.forEach((heading, i) => {
    if (heading.level !== 3) return;
    const question = stripInlineMarkdown(heading.text, defined);
    if (!question || !question.endsWith('?')) return;
    const answerEnd = i + 1 < inside.length ? inside[i + 1].index : end;
    const answer = answerText(lines.slice(heading.index + 1, answerEnd), defined);
    if (answer) items.push({ question, answer });
  });
  return items;
}
