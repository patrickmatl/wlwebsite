import FAQAccordion from '@/components/FAQ/FAQAccordion';
import type { FAQItem } from '@/data/faqs/types';
import { generateFAQSchema } from '@/lib/schema';

/**
 * FaqSection: one heading, one list of questions and the page's one FAQPage
 * JSON-LD node, all built from the SAME `faqs` array. A question that is in the
 * markup but not on the page cannot happen, because there is only one list.
 *
 * Server component: no hooks, no browser code of its own. The accordion it
 * renders (src/components/FAQ/FAQAccordion.tsx) is native details and summary:
 * every answer is in the HTML, and opening one needs no JavaScript.
 *
 * Rules for the data you pass in (kept in src/data/faqs/):
 *  - Put each page's questions in a data module and import them here. Do not
 *    keep a second copy in the page or in a schema block.
 *  - Answers are plain text. Prices come from pricing.ts, never typed.
 *  - One FaqSection per page, so there is one FAQPage node per page.
 *
 * variant="accordion" (default) renders the site's usual accordion, each
 * question an <h3> inside its <summary>. variant="list" renders every
 * question and answer open, for text that should always be on screen.
 *
 * This domain has had a hidden-text manual action, so every page that uses this
 * component today passes variant="list": the seven niche price pages, the
 * pricing hub, the service-areas page and the plain-language summary of the
 * terms. Use the accordion only where the owner has accepted collapsed answers.
 */
export interface FaqSectionProps {
  /** The <h2> above the questions, for example "Event branding questions". */
  heading: string;
  faqs: FAQItem[];
  /** Anchor id for the section. One FaqSection per page, so the default is fine. */
  id?: string;
  /** One line under the heading. */
  intro?: string;
  variant?: 'accordion' | 'list';
  /** Replaces the default container classes, to fit the width of the page it sits in. */
  className?: string;
}

/**
 * The FAQPage JSON-LD as a string that is safe inside a <script> element:
 * "<" is escaped so no answer can close the tag early. JSON.parse of the result
 * returns the same text the page shows.
 */
export function faqJsonLd(faqs: FAQItem[]): string {
  return generateFAQSchema(faqs).replace(/</g, '\\u003c');
}

export default function FaqSection({
  heading,
  faqs,
  id = 'faq',
  intro,
  variant = 'accordion',
  className = 'mx-auto max-w-4xl px-4 py-16',
}: FaqSectionProps) {
  if (faqs.length === 0) return null;

  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <h2 id={headingId} className="font-syne text-3xl font-bold text-[#FFD700] mb-4">
        {heading}
      </h2>
      {intro ? <p className="text-gray-300 mb-8">{intro}</p> : <div className="mb-4" />}

      {variant === 'list' ? (
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="border-b border-white/10 pb-6 last:border-b-0 last:pb-0">
              <h3 className="text-xl font-semibold text-[#FFD700] mb-2">{faq.question}</h3>
              <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      ) : (
        <FAQAccordion faqs={faqs} />
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqs) }} />
    </section>
  );
}
