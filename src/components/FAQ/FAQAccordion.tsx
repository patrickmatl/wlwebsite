import { useId } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import type { FAQItem } from '@/data/faqs/types';

// The shape lives in one place, data/faqs/types.ts. It is re-exported here so the
// pages and data modules that still import it from this file keep compiling.
export type { FAQItem };

interface FAQProps {
  faqs: FAQItem[];
}

/**
 * FAQ accordion, used by the home page and the pages that have not moved to
 * <FaqSection variant="list" />.
 *
 * Props have not changed: `faqs` is an array of { question, answer }. Hand the
 * SAME array to generateFAQSchema (src/lib/schema.ts) so the visible FAQ and
 * the FAQPage JSON-LD cannot differ. Put an <h2> above the accordion: each
 * question here renders as an <h3>.
 *
 * Built from native <details> and <summary>, so it is a server component and
 * needs no JavaScript at all:
 *  - Every answer is in the server-rendered HTML, and a visitor can open it
 *    before the page has hydrated, with scripts blocked, or on a slow phone.
 *  - The browser's find-in-page opens a closed question when its answer matches,
 *    which an inert or clipped panel never allowed.
 *  - The keyboard and screen reader behaviour (Enter or Space to toggle, the
 *    expanded state) is the browser's own, not hand-written ARIA.
 *  - A closed answer is closed by the browser, never by zero opacity, a zero
 *    height class, display none or the hidden attribute on our own markup. This
 *    domain has had a hidden-text manual action, so nothing here is styled
 *    out of sight.
 *
 * <summary> may hold heading content, so each question stays an <h3> and the
 * page keeps its heading outline.
 *
 * "Collapsed, not removed": a closed answer is in the HTML but takes no room on
 * screen until the visitor opens it. Where a page wants its answers readable
 * without a click, render the list with <FaqSection variant="list" />
 * (src/components/FaqSection.tsx) instead of this accordion.
 */
const FAQAccordion = ({ faqs }: FAQProps) => {
  // One group name per list, so opening a question closes the one that was open.
  // A browser that does not know the name attribute lets several stay open.
  const group = useId();

  if (faqs.length === 0) return null;

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <details
          key={index}
          name={group}
          className="group border border-[#FFD700]/20 rounded-lg overflow-hidden bg-zinc-900/50"
        >
          <summary className="flex w-full cursor-pointer list-none items-center justify-between p-4 text-left transition-colors duration-200 hover:bg-zinc-800/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFD700]/60 [&::-webkit-details-marker]:hidden">
            <h3 className="text-xl font-semibold text-[#FFD700] pr-8">{faq.question}</h3>
            <FaChevronDown
              aria-hidden="true"
              className="flex-shrink-0 text-[#FFD700] transform transition-transform duration-200 motion-reduce:transition-none group-open:rotate-180"
            />
          </summary>
          <div className="p-4 text-gray-300 bg-zinc-800/30">{faq.answer}</div>
        </details>
      ))}
    </div>
  );
};

export default FAQAccordion;
