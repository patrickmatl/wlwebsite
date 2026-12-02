export type FAQ = {
  question: string;
  answer: string;
};

/*
  This file used to hold per-service FAQ answers for six price pages (e-commerce,
  website maintenance, Google Ads, print design, social media and custom
  development). Those answers named platforms and frameworks, gave delivery times
  and promised support the catalogue does not state, so owner decisions D5, D14
  and D15 ruled them out. Each of those pages now has its own content.ts, where
  one FAQ array, read from pricing.ts, feeds both the visible accordion and the
  FAQPage JSON-LD. Only the FAQ type stays here, because two modules import it.
*/
