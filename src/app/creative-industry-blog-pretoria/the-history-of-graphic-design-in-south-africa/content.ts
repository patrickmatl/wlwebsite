import { BUSINESS, FULL_ADDRESS } from '@/data/business';
import type { FAQItem } from '@/data/faqs/types';
import { STATIC_GUIDES } from '@/data/guide-hub';
import { pageDates } from '@/data/page-meta';

/*
  The history of graphic design in South Africa: copy, sources and dates.

  Every fact on this page was checked against a page that was opened and read on
  2026-12-01, and each fact carries the key of that page in a {{cite:key}} token.
  The page turns the key into a numbered link to the Sources list. Rules for edits:

   - A fact needs a source. If a sentence cannot name one, leave the sentence out.
   - A sentence says what its source says and no more: no "activists" where the source says
     "training", no plural where the source describes one person, and no date that the sources
     do not agree on. (The new flag's first flying date is out for that reason: the government
     page gives 27 April 1994 and South African History Online also gives 10 May 1994.)
   - Write in our own words. Several sources are South African History Online pages, which are
     licensed CC BY-NC-SA 4.0, and this is a commercial site. Facts, names and dates are free
     to use. A source's sentences are not.
   - A source is added only for a page that was opened and read. The list holds its
     title as the page gives it, its publisher and its address.
   - SOURCES is numbered in the order the sources are first cited. The test in
     src/lib/__tests__/guide-hub.test.ts fails when a source is never cited, a key
     does not exist or the order is wrong.
   - Names are people, publications, institutions and bodies. No design firm is named
     (hard rule 7, owner decision D10), and nobody here is described as an expert.
   - No date is shown to the reader (owner decision D3). The days below are for the markup
     only, and they are read from the registry in src/data/page-meta.ts, so this page, the
     guides hub card, the sitemap and the JSON-LD cannot drift apart.
   - Length: 600 to 1,000 words above the Sources list (hard rule 9). guide-hub.test.ts
     counts them. Cut a sentence before you add one.
   - Not in this version, because no source supports them: the old claim that the first
     press was set up at the Cape in 1784 (the printer Ritter arrived that year, but the
     sources opened date the government press to the 1790s), "Art Deco" railway posters,
     gold and diamonds creating a demand for advertising, "underground presses" and their
     "visual language", digital design since 2000, where design is heading, and UCT and UJ
     as the schools that trained the industry. The people and studios the page once listed
     under "influential designers" are gone too. Cut for length: a University of Johannesburg
     news item and the sentence on the design magazine ijusi, whose founder ran design studios.
     Add any of them back only with a source that was opened and read.

  A named fact-checker or reviewer would strengthen this page (owner decision D10).
*/

export const SLUG = 'the-history-of-graphic-design-in-south-africa';
export const PAGE_PATH = `/creative-industry-blog-pretoria/${SLUG}`;
export const PAGE_URL = `${BUSINESS.url}${PAGE_PATH}`;

// The hub card and this page read the same title and description.
const GUIDE = STATIC_GUIDES[SLUG];
export const H1 = GUIDE.title;
export const DESCRIPTION = GUIDE.excerpt;

// The two days come from the registry, never from this file. Neither is shown to the reader.
const DATES = pageDates(PAGE_PATH);
const FIRST_DAY = DATES?.published;
if (!DATES || !FIRST_DAY) {
  throw new Error(`history article: ${PAGE_PATH} needs a published day in src/data/page-meta.ts`);
}

/** The time of day the article's first markup carried. Only the day comes from the registry. */
const PUBLISHED_TIME = 'T19:59:45+02:00';

/** When the article first went up: the registry's day, with that time. The hub card shows the day, "December 25, 2024". */
export const PUBLISHED_AT = `${FIRST_DAY}${PUBLISHED_TIME}`;

/**
 * The day the article was last changed and its facts re-checked: the registry's `updated`. JSON-LD only,
 * because owner decision D3 keeps a visible date off new pages.
 */
export const MODIFIED_ON: string = DATES.updated;

export const BYLINE = `Published and maintained by ${BUSINESS.name}`;

export const LEAD =
  "South Africa's graphic design record includes engraved ochre more than 75,000 years old, a printing press at the Cape from the 1790s, protest posters made under apartheid and a new flag, anthem and coat of arms between 1994 and 2000.";

export type Source = { key: string; title: string; publisher: string; url: string };

/** In the order the sources are first cited. The number the reader sees is the position here plus one. */
export const SOURCES: readonly Source[] = [
  {
    key: 'blombos',
    title: 'Manners from the mists of time',
    publisher: 'UCT News, University of Cape Town',
    url: 'https://news.uct.ac.za/article/-2002-05-28-manners-from-the-mists-of-time',
  },
  {
    key: 'drakensberg',
    title: 'uKhahlamba Drakensberg Park',
    publisher: 'South African History Online',
    url: 'https://www.sahistory.org.za/place/ukhahlamba-drakensberg-park',
  },
  {
    key: 'rabe',
    title: 'The origins of (Dutch) Afrikaans journalism, the period in which it developed, and Abraham Faure as pioneer',
    publisher: 'Lizette Rabe, LitNet',
    url: 'https://www.litnet.co.za/the-origins-of-dutch-afrikaans-journalism-the-period-in-which-it-developed-and-abraham-faure-as-pioneer/',
  },
  {
    key: 'gazette',
    title: 'The Cape Town Gazette and African Advertiser, a bilingual newspaper and the first to publish news and advertisements, is published for the first time',
    publisher: 'South African History Online',
    url: 'https://www.sahistory.org.za/dated-event/cape-town-gazette-and-african-advertiser-bilingual-newspaper-and-first-publish-news-1',
  },
  {
    key: 'pierneef-rupert',
    title: 'JH Pierneef - The Johannesburg Station Panels',
    publisher: 'Rupert Museum',
    url: 'https://rupertmuseum.org/?p=3057',
  },
  {
    key: 'pierneef-saho',
    title: 'Jacob Hendrik Pierneef',
    publisher: 'South African History Online',
    url: 'https://www.sahistory.org.za/people/jacob-hendrik-pierneef',
  },
  {
    key: 'medu',
    title: 'Medu Art Ensemble',
    publisher: 'South African History Online',
    url: 'https://www.sahistory.org.za/article/medu-art-ensemble',
  },
  {
    key: 'protest-art',
    title: 'Protest Art',
    publisher: 'South African History Online',
    url: 'https://sahistory.org.za/article/protest-art',
  },
  {
    key: 'apartheid',
    title: 'Apartheid becomes official policy',
    publisher: 'South African History Online',
    url: 'https://sahistory.org.za/dated-event/apartheid-becomes-official-policy',
  },
  {
    key: 'flag',
    title: 'The introduction of new South African flag 1994',
    publisher: 'South African History Online',
    url: 'https://www.sahistory.org.za/article/south-african-flag',
  },
  {
    key: 'anthem',
    title: 'The National Anthem',
    publisher: 'South African History Online',
    url: 'https://www.sahistory.org.za/article/national-anthem',
  },
  {
    key: 'arms-gov',
    title: 'National Coat of Arms',
    publisher: 'South African Government',
    url: 'https://www.gov.za/about-sa/national-coat-arms-0',
  },
  {
    key: 'arms-saho',
    title: 'The National Coat of Arms',
    publisher: 'South African History Online',
    url: 'https://sahistory.org.za/article/national-coat-arms',
  },
  {
    key: 'indaba',
    title: 'About Design Indaba',
    publisher: 'Design Indaba',
    url: 'https://www.designindaba.com/about-us',
  },
  {
    key: 'wdc',
    title: 'World Design Capital Cape Town 2014',
    publisher: 'World Design Organization',
    url: 'https://wdo.org/programmes/wdc/past-cities/wdccapetown2014/',
  },
  {
    key: 'pretorius-2015',
    title: 'Graphic design in South Africa: A post-colonial perspective',
    publisher: 'Deirdre Pretorius, Journal of Design History 28(3), 2015, pages 293 to 315 (University of Johannesburg research repository)',
    url: 'https://pure.uj.ac.za/en/publications/graphic-design-in-south-africa-a-post-colonial-perspective/',
  },
  {
    key: 'defsa-members',
    title: 'Institutional Members',
    publisher: 'Design Education Forum of Southern Africa',
    url: 'https://defsa.org.za/members',
  },
  {
    key: 'defsa-about',
    title: 'DEFSA Membership',
    publisher: 'Design Education Forum of Southern Africa',
    url: 'https://defsa.org.za/defsa-membership',
  },
];

export type Section = {
  id: string;
  /** A question a reader would type. The first sentence under it answers it. */
  heading: string;
  /**
   * Paragraphs of plain text. {{cite:key}} or {{cite:key,key}} after a sentence becomes numbered
   * links to the Sources list, and [label](/path) is an internal link. A paragraph that states a
   * fact has at least one {{cite}}. The only paragraph without one points to another guide.
   */
  paragraphs: readonly string[];
};

export const SECTIONS: readonly Section[] = [
  {
    id: 'earliest',
    heading: 'What was the earliest visual communication in South Africa?',
    paragraphs: [
      'Engraved pieces of ochre from Blombos Cave in the southern Cape are among the oldest known examples of abstract art. Researchers have dated them to more than 75,000 years ago, and both pieces are covered with patterns of crossing lines.{{cite:blombos}}',
      'In the uKhahlamba Drakensberg, San people painted animals, people and many other subjects on rock shelter walls. The paintings represent their spiritual life, they span thousands of years, and the most recent date from the late nineteenth century.{{cite:drakensberg}}',
    ],
  },
  {
    id: 'printing',
    heading: 'When did printing arrive in South Africa?',
    paragraphs: [
      "Printing reached the Cape in the 1790s. In 1793 the Political Council decided on a government press, run by the German printer Johann Christian Ritter, who at first could print only brochures, advertisements and almanacs.{{cite:rabe}}",
      'The first newspaper followed on 16 August 1800. The Cape Town Gazette and African Advertiser was bilingual and carried news and advertisements.{{cite:rabe,gazette}}',
    ],
  },
  {
    id: 'pierneef',
    heading: 'What commercial work did J. H. Pierneef do?',
    paragraphs: [
      "In 1929 the landscape artist J. H. Pierneef received a commission for paintings of scenic and historic places, to be displayed at Johannesburg's railway station. The set was presented in 1932 as 28 landscapes and four paintings of indigenous trees, and it was meant to draw travellers and boost tourism for what was then the South African Railways and Harbours.{{cite:pierneef-rupert}}",
      'Pierneef also illustrated periodicals and books. While he worked on the station paintings he designed catalogues and brochures.{{cite:pierneef-saho}}',
    ],
  },
  {
    id: 'apartheid',
    heading: 'How did apartheid shape South African graphic design?',
    paragraphs: [
      'Under apartheid, resistance groups made protest posters in exile and at home, many of them screen-printed.{{cite:medu,protest-art}}',
      "D. F. Malan's party won the election of 26 May 1948, and apartheid became official policy. Negotiations from the late 1980s to 1993 ended it, and the first democratic elections followed in 1994.{{cite:apartheid}}",
      'In exile in Gaborone, Botswana, the Medu Art Ensemble produced more than 50 political posters in the six years from 1979. A South African Defence Force raid on Gaborone on 14 June 1985 killed members of the group, including the artist Thami Mnyele. Medu ended overnight.{{cite:medu}}',
      'The Screen Training Project in Johannesburg and the Community Arts Project in Cape Town were among the screen-printing resource centres that cultural workers set up. The centres aimed to provide training and to serve the organisations affiliated to the United Democratic Front, formed in 1983. The projects produced thousands of posters, T-shirts, badges and banners, and the security police raided their premises.{{cite:protest-art}}',
    ],
  },
  {
    id: 'after-1994',
    heading: 'What changed in South African design after 1994?',
    paragraphs: [
      "The country's national symbols changed: a new flag in 1994, a combined anthem in 1997 and a new coat of arms in 2000.{{cite:flag,anthem,arms-gov}}",
      'The flag began with an open call: the public and design studios were invited to send in ideas, and about 7,000 sketches came back. Frederick Brownell of the State Herald designed the final flag, which was introduced on 27 April 1994. It replaced a flag that had flown since 31 May 1928.{{cite:flag}}',
      "A proclamation dated 10 October 1997 made a shortened, combined version of Nkosi Sikelel' iAfrika and The Call of South Africa (Die Stem van Suid-Afrika) the national anthem.{{cite:anthem}}",
      "South Africa launched its new coat of arms on Freedom Day, 27 April 2000.{{cite:arms-gov}} It replaced the arms in use since 17 September 1910.{{cite:arms-saho}} Three designers were asked to present concepts to Cabinet, and Iaan Bekker's design was selected.{{cite:arms-gov}}",
      'Design Indaba began in 1995 with a conference and now runs an annual festival in Cape Town.{{cite:indaba}}',
    ],
  },
  {
    id: 'since-2000',
    heading: 'What has happened in South African design since 2000?',
    paragraphs: [
      'Cape Town was World Design Capital for 2014, the first African city to hold the title.{{cite:wdc}}',
      'Deirdre Pretorius\'s 2015 article in the Journal of Design History surveys the history of graphic design in South Africa and then examines categories of the 2013 Loerie Awards. She concludes that graphic design, as represented in the awards, "does not reflect a substantial engagement with post-apartheid transformation challenges".{{cite:pretorius-2015}}',
    ],
  },
  {
    id: 'training',
    heading: 'Where do South African designers train?',
    paragraphs: [
      'Design is taught at universities, universities of technology and private institutions. The Design Education Forum of Southern Africa (DEFSA) lists institutional members that include the Cape Peninsula University of Technology, the Tshwane University of Technology, the University of Johannesburg and the University of South Africa.{{cite:defsa-members}}',
      'DEFSA is a non-profit that gives design academics a platform for research and networking. It is not a school and offers no courses.{{cite:defsa-about,defsa-members}}',
      'For study routes, portfolios and first jobs, read our guide on [how to become a graphic designer in South Africa](/creative-industry-blog-pretoria/how-to-become-a-graphic-designer-south-africa).',
    ],
  },
];

export const FAQ_HEADING = 'Frequently asked questions';

/** The page's FAQ. FaqSection renders this array and builds the FAQPage JSON-LD from it. */
export const HISTORY_FAQS: FAQItem[] = [
  {
    question: "Who designed South Africa's flag and coat of arms?",
    answer:
      "Frederick Brownell of the State Herald designed the flag, which was introduced on 27 April 1994. Iaan Bekker's design was selected for the coat of arms, which South Africa launched on 27 April 2000.",
  },
  {
    question: "When was South Africa's current national anthem adopted?",
    answer:
      "A proclamation dated 10 October 1997 made a shortened, combined version of Nkosi Sikelel' iAfrika and The Call of South Africa (Die Stem van Suid-Afrika) the national anthem.",
  },
  {
    question: 'What was the Medu Art Ensemble?',
    answer:
      'Medu was a cultural organisation set up in exile in Gaborone, Botswana. From 1979 it produced more than 50 political posters, and it ended after a South African Defence Force raid on Gaborone on 14 June 1985.',
  },
];

export const CLOSING_HEADING = 'Work with a Pretoria studio';
export const CLOSING =
  `WL CreationX is a design studio founded in ${BUSINESS.foundedYear} and based at ${FULL_ADDRESS}. To talk through a project, [contact the studio](/get-in-touch-pretoria). See also our [graphic design prices](/pricing/graphic-design-pretoria), [types of graphic design explained](/creative-industry-blog-pretoria/types-of-graphic-design-explained) and the other [design, branding and web guides](/creative-industry-blog-pretoria).`;

export const SOURCES_HEADING = 'Sources';
