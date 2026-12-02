import type { FAQItem } from './types';
import { clause, clauses } from './terms-clauses';

/*
  /legal-terms-pretoria: the plain-language summary.

  Every answer here IS a clause of the quote terms in src/data/terms.ts, read
  through terms-clauses.ts. Nothing is retyped or paraphrased, so the summary
  can never say something the quote PDF does not. If a clause changes in
  terms.ts, this summary changes with it.

  What is left out on purpose:
   - VAT (clause 10). Owner decision D11: no VAT statement on the site.
   - Ownership of the artwork (clause 7). Hard rule 7 and owner decision D2 allow
     only the STANDARD_INCLUSIONS wording, and only on price and service pages.
     Clause 7 stays in the full terms below. See the owner inputs in the W14 report.
   - The automated quoting assistant (clause 3). Whether to say this on the site
     is an owner decision about AI disclosure.

  No answer here is advice. It states what the quote terms say.
*/
export const TERMS_SUMMARY_HEADING = 'Plain-language summary';

/*
  The answers repeat clauses 1, 2, 4, 5 and 6 of the quote terms. Clauses 3 and
  7 to 10 are not summarised here, and the numbered sections below are a separate
  text, so the intro claims no more than that the answers repeat quote clauses.
*/
export const TERMS_SUMMARY_INTRO = 'These answers repeat clauses from the terms printed on every quote.';

export const TERMS_SUMMARY: FAQItem[] = [
  { question: 'What do I pay to start a project?', answer: clause(4) },
  { question: 'Can the price on a quote change?', answer: clauses(1, 2) },
  { question: 'How many rounds of changes are included?', answer: clause(5) },
  { question: 'What happens if I cancel?', answer: clause(6) },
];
