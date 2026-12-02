import { STANDARD_INCLUSIONS } from '@/data/pricing';
import { includedFigure, priceItem, rand, REVISIONS_SENTENCE } from '@/data/faqs/catalogue';

/*
  /pricing/annual-report-design-and-print-pretoria

  Every rand amount, page count and "what is included" line on this page is read
  from pricing.ts through the catalogue helpers. page.tsx (a server component)
  builds this data and passes it to AnnualReportView, the client component.
*/

export const PAGE_URL = 'https://wlcreationx.co.za/pricing/annual-report-design-and-print-pretoria';

const SMALL_PAGES = includedFigure('annual-report', /up to (\d+) pages/i);
const LARGE_FROM = includedFigure('annual-report-large', /\((\d+)[–-]\d+ pages/);
const LARGE_TO = includedFigure('annual-report-large', /[–-](\d+) pages/);

export const DESCRIPTION = `Annual report design and print in Pretoria: ${rand('annual-report')} for up to ${SMALL_PAGES} pages, ${rand('annual-report-large')} for ${LARGE_FROM}–${LARGE_TO} pages. Financials typeset, infographics and print managed.`;

/** The STANDARD_INCLUSIONS ownership sentence, word for word. */
const ownership = STANDARD_INCLUSIONS.find((line) => line.startsWith('You own the artwork'));
if (!ownership) throw new Error('annual-report page: the ownership line is missing from STANDARD_INCLUSIONS');
export const OWNERSHIP_SENTENCE: string = ownership;

export interface ReportCard {
  id: string;
  name: string;
  price: string;
  features: string[];
}

function card(id: string): ReportCard {
  const item = priceItem(id);
  return { id, name: item.name, price: rand(id), features: [...item.includes] };
}

export const REPORT_CARDS: ReportCard[] = [
  card('annual-report'),
  card('annual-report-large'),
  card('esg-integrated'),
  {
    ...card('annual-report-page'),
    features: [...priceItem('annual-report-page').includes, `For pages beyond the ${LARGE_TO} pages of the largest package`],
  },
];

export const OFFERS = ['annual-report', 'annual-report-large', 'esg-integrated'].map((id) => {
  const item = priceItem(id);
  return { name: item.name, price: String(item.amount) };
});
export const PAGE_OFFER = { name: 'Additional report page', price: String(priceItem('annual-report-page').amount) };

export const FAQS = [
  {
    question: 'How much does annual report design cost in Pretoria?',
    answer: `Our annual report design costs ${rand('annual-report')} for up to ${SMALL_PAGES} pages and ${rand('annual-report-large')} for ${LARGE_FROM}–${LARGE_TO} pages, with each page beyond ${LARGE_TO} at ${rand('annual-report-page')}. A combined annual and ESG report is ${rand('esg-integrated')}. Integrated reports are always scoped on a call, because page count and content volume vary so much. Prices assume you supply final copy and signed-off figures, and printing is quoted separately.`,
  },
  {
    question: 'Is printing included in the price?',
    answer: 'No. Printing is quoted per job once the page count, quantity, paper, binding and finishing are known. We buy print from trade printers, manage the job, check the printer’s proof against the approved file and arrange delivery, or we supply press-ready files to a printer you already use.',
  },
  {
    question: 'What do we need to give you to start?',
    answer: 'Last year’s report, your brand guidelines, the key dates (board, audit committee, auditor’s sign-off and AGM, submission or tabling date), a contact person for content, and then approved copy, photographs and data as each section is ready. The financial statements come last, as the final working files your finance team and auditors use.',
  },
  {
    question: 'Can you typeset our annual financial statements?',
    answer: 'Yes. We set the primary statements and notes in the report’s table style from your final files. We do not change a figure on our own judgement: if something does not add up or a reference does not match, we flag it for finance and the auditors to resolve.',
  },
  {
    question: 'We are a public entity. Can you work within a prescribed structure?',
    answer: 'Yes. Many public entities report under the Public Finance Management Act (PFMA) and follow guidance on the order and content of the annual report from National Treasury or their oversight department. We design within the structure you are given, so the performance information, financial statements and auditor’s report appear where they should. Decisions about what must be disclosed stay with your organisation and its auditors.',
  },
  {
    question: 'When should we contact you?',
    answer: 'As soon as your board and publication dates are known, and ideally before financial year-end, so the flatplan and design system can be agreed before copy and audited figures start arriving. We plan the whole schedule backwards from your fixed dates, so the earlier we have them, the more room there is for review.',
  },
  {
    question: 'How do proof rounds and changes work?',
    answer: `Each proof goes out as a numbered PDF with a list of what changed since the last version. We ask for one consolidated set of comments per round from a single coordinator. Once the figures are locked, changes to numbers are made only on written instruction from finance or the auditors. ${REVISIONS_SENTENCE}`,
  },
  {
    question: 'Can the report be published as an accessible PDF?',
    answer: 'Yes. A tagged, accessible PDF with alternative text on charts and photographs can be added, and it is scoped in your quote. You approve the alternative text, because describing a chart is partly a content decision.',
  },
  {
    question: 'Can you produce an online or interactive version?',
    answer: 'Yes. We can produce an interactive PDF with a clickable contents page and internal links, or prepare content for your website team to publish online. Some organisations now publish online first and print only a short run for the board and AGM.',
  },
  {
    question: 'Do you design combined annual and ESG reports, or integrated reports?',
    answer: `Yes. A combined annual and sustainability report with full data visualisation is ${rand('esg-integrated')}. Integrated reports, which connect strategy, the business model, risks and performance across financial and non-financial information, are scoped on a call. Standalone sustainability reports have their own rates on our ESG report design page.`,
  },
  {
    question: 'Can we meet you in person in Pretoria?',
    answer: 'Yes. Our studio is at 194 Bancor Ave, Waterkloof Glen, and we meet clients there by arrangement for the kick-off and the reviews that matter. Routine proof rounds usually happen by email and video call.',
  },
];
