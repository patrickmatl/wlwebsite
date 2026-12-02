/**
 * One question and its answer, as plain text.
 *
 * Every FAQ data module in this folder exports an array of these, FaqSection
 * renders the array and builds the FAQPage JSON-LD from it, and the accordion in
 * src/components/FAQ/FAQAccordion.tsx takes the same shape. The data modules
 * import this type instead of importing it from a component file.
 */
export interface FAQItem {
  question: string;
  answer: string;
}
