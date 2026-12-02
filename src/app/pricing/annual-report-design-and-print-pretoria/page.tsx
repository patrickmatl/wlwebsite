import AnnualReportView from './AnnualReportView';
import { FAQS, OFFERS, OWNERSHIP_SENTENCE, PAGE_OFFER, PAGE_URL, REPORT_CARDS } from './content';

/* Server component: every amount comes from the catalogue (content.ts) and is passed to the client view. */
export default function AnnualReportDesignPrintPretoria() {
  return (
    <AnnualReportView
      pageUrl={PAGE_URL}
      faqs={FAQS}
      cards={REPORT_CARDS}
      offers={OFFERS}
      pageOffer={PAGE_OFFER}
      ownership={OWNERSHIP_SENTENCE}
    />
  );
}
