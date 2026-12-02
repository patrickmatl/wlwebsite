import { QUOTE_TERMS } from '@/data/terms';

/*
  The quote terms, one clause at a time.

  src/data/terms.ts holds the quote terms as ONE string ("1) ... 2) ... 10) ...")
  because the quote PDF prints them that way, and that file is not ours to
  change. The plain-language summary on /legal-terms-pretoria and the answers on
  /pricing both need single clauses, so this module splits the same string back
  up. Nothing is retyped: if terms.ts changes, the summary changes with it.

  If someone reformats QUOTE_TERMS so that it no longer splits cleanly into
  "N) text" clauses numbered 1, 2, 3 ..., this module throws and the build fails
  instead of publishing half a clause.
*/

function splitClauses(terms: string): string[] {
  // A clause starts after a space with "N) ". "(see 2)." inside clause 1 has a
  // full stop after the bracket, so it does not match.
  const parts = terms.split(/\s(?=\d{1,2}\) )/);
  return parts.map((part, index) => {
    const match = /^(\d{1,2})\) (.+)$/.exec(part.trim());
    if (!match || Number(match[1]) !== index + 1) {
      throw new Error(
        `src/data/terms.ts: QUOTE_TERMS clause ${index + 1} is not written as "${index + 1}) ..." (found "${part.slice(0, 40)}")`,
      );
    }
    // "(see 2)" points at a clause number that the page does not show.
    return match[2].replace(/\s*\(see \d+\)/g, '').trim();
  });
}

/** Clause text without its number, in order. Index 0 is clause 1. */
export const TERM_CLAUSES: readonly string[] = splitClauses(QUOTE_TERMS);

/** Clause `n` (1-based), exactly as terms.ts words it. */
export function clause(n: number): string {
  const text = TERM_CLAUSES[n - 1];
  if (!text) throw new Error(`src/data/terms.ts: QUOTE_TERMS has no clause ${n}`);
  return text;
}

/** Several clauses read as one answer. */
export function clauses(...numbers: number[]): string {
  return numbers.map(clause).join(' ');
}

/** The number in a clause, found by a pattern, or a build error. */
export function figureIn(n: number, pattern: RegExp): string {
  const found = pattern.exec(clause(n));
  if (!found?.[1]) throw new Error(`src/data/terms.ts: clause ${n} no longer matches ${pattern}`);
  return found[1];
}
