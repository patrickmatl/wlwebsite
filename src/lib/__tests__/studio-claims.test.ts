/**
 * Claims about who does the studio's work.
 *
 * The repo records no team, crew, edit suite or in-house production, and the studio's own checks
 * class "In-house team" as an unsupported team claim (hard rule 5; owner decisions, row 11). The
 * word "in-house" is not banned. A guide uses it for a client's own staff or photos, and pricing.ts
 * and the quote agent use it to say print is NOT done in-house. This test is narrower: it fails
 * when page, layout, component or data copy says the studio's OWN work is made in-house, such as
 * "filmed and edited in-house", "an in-house team" or "our in-house studio".
 *
 * That wording was in the videography description (which is also the og and twitter description)
 * and on the About page's Videography card until it was caught by hand. If the owner confirms in
 * writing that the studio's own people film and edit, this test and the copy can change together.
 *
 *   npm test
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

// Copy lives in the pages, layouts, components and data. The studio, portal and API are internal tools,
// pricing.ts is the catalogue (it says print is not done in-house), and test files quote the wording.
const DIRS = ['src/app', 'src/components', 'src/data'];
const SKIP = [/^src\/app\/(studio|portal|api)\//, /^src\/components\/crm\//, /^src\/data\/pricing\.ts$/, /\.test\.tsx?$/];

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) walk(rel, out);
    else if (/\.tsx?$/.test(entry.name) && !SKIP.some((r) => r.test(rel))) out.push(rel);
  }
  return out;
}

/** What a reader can see: comments are history, not copy. */
function copyOf(rel: string): string {
  return fs
    .readFileSync(path.join(ROOT, rel), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
}

/**
 * "filmed and edited in-house", "shot in-house", "an in-house team", "our in-house studio", "the editing is in-house".
 * A verb of making within 40 characters of the word, or a noun for the studio's people or premises straight after it.
 */
const STUDIO_MADE_IN_HOUSE =
  /\b(?:shot|filmed|edited|retouched|produced|designed|made|built)\b[^.]{0,40}\bin-house\b|\bin-house\s+(?:team|crew|studio|designers?|videographers?|photographers?|production|editing|editors?)\b|\b(?:team|crew|studio|production|editing)\s+is\s+in-house\b/i;

describe('the studio claims no in-house production, crew or team', () => {
  const files = DIRS.flatMap((d) => walk(d));

  test('the pattern catches the wording that was removed, and leaves honest uses alone', () => {
    for (const bad of [
      'Filmed and edited in-house. Get a quote.',
      'Corporate video, event coverage and brand films, filmed in Pretoria and Centurion and edited in-house.',
      'all filmed and finished by the same in-house team',
      'In-house team',
      'Photos are shot and retouched in-house by WL CreationX',
    ]) {
      assert.ok(STUDIO_MADE_IN_HOUSE.test(bad), `not caught: ${bad}`);
    }
    // pricing.ts says print is "not produced in-house", which this pattern cannot tell from a claim, so that file is skipped.
    for (const fine of [
      'even when the photos are taken in-house',
      'Footage you already have can be edited and graded remotely.',
      'Your in-house marketing manager can approve the proofs.',
    ]) {
      assert.ok(!STUDIO_MADE_IN_HOUSE.test(fine), `wrongly caught: ${fine}`);
    }
  });

  test('no page, layout, component or data copy says the studio makes its work in-house', () => {
    assert.ok(files.length > 100, `only ${files.length} files were scanned`);
    const hits = files.flatMap((file) => {
      const found = copyOf(file).match(new RegExp(STUDIO_MADE_IN_HOUSE.source, 'gi'));
      return found ? found.map((text) => `${file}: "${text.trim()}"`) : [];
    });
    assert.deepEqual(hits, [], 'the repo records no in-house team or production. Remove the wording, or get the owner to confirm it in writing:\n' + hits.join('\n'));
  });
});
