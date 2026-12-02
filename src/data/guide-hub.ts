/**
 * Copy and registry for the guides hub, /creative-industry-blog-pretoria.
 *
 * The hub is built from CLUSTERS (src/data/guide-clusters.ts): one section per
 * cluster, with the guides listed under it. This file holds only what the
 * clusters cannot say for themselves, so nothing is typed twice:
 *
 *  - CLUSTER_BLURBS: one or two sentences per cluster, keyed by cluster id.
 *    blurbFor() throws on a cluster with no blurb, so a new cluster fails the
 *    build, and src/lib/__tests__/guide-hub.test.ts fails first.
 *  - START_HERE: the cornerstone guides, in the order they appear.
 *  - STATIC_GUIDES: guides that are routes, not MDX files (today only the
 *    history article), so the hub can list them beside the MDX guides.
 *  - the hub's title, description, introduction and FAQ.
 *
 * Titles, excerpts and dates of the MDX guides are read from their front matter
 * when the page renders. They are never copied here. The one static guide takes
 * its first day from the registry in src/data/page-meta.ts, the same place its
 * own markup and the sitemap read it from.
 *
 * Rules for this copy (hard rules 2 to 5 and 10):
 *  - No rand amount is typed here. The guides show prices; the hub does not.
 *  - No claim about readers, traffic or experience, no turnaround, no guarantee.
 *    The only promise about prices is the one guards.test.ts enforces: a price we
 *    give in a guide is in the catalogue. Do not promise how it is worded ("from",
 *    "starts at"): the guides word it more than one way.
 *  - No date is promised for a card. A guide that must not show one (owner decision D3,
 *    see showsVisibleDate in src/lib/blog.ts) shows none, so the copy never says
 *    "with the day each was published".
 *  - The studio's contact details come from business.ts, never typed.
 *  - Plain South African English. No hype words.
 *
 * The introduction and the FAQ answers may carry [label](/path) links; the page
 * renders the introduction with the same Inline helper the other data-driven pages
 * use. FAQ answers are plain text, because FaqSection builds the FAQPage JSON-LD
 * from the same strings.
 */
import { format, parseISO } from 'date-fns';
import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from './business';
import type { FAQItem } from './faqs/types';
import { CLUSTERS } from './guide-clusters';
import { pageDates } from './page-meta';

export const HUB_PATH = '/creative-industry-blog-pretoria';
export const HUB_URL = `${BUSINESS.url}${HUB_PATH}`;

/** The absolute <title>: 60 characters or fewer, so Google does not cut it. */
export const HUB_TITLE = 'Design, Branding and Web Guides | WL CreationX';
export const HUB_H1 = 'Design, Branding and Web Guides';
export const HUB_DESCRIPTION =
  'Guides from a Pretoria design studio: what logos, websites, print, video and marketing cost from our own price list, and how to brief and choose a designer.';

/** How many different guides the clusters list. A guide in two topics counts once. */
export function guideCount(): number {
  return new Set(CLUSTERS.flatMap((c) => c.guides.map((g) => g.slug))).size;
}

/**
 * The hub's introduction: 150 to 250 words, in the studio's voice, on what the
 * library covers and how it is organised. The counts are read from CLUSTERS.
 */
export const HUB_INTRO: readonly string[] = [
  'These guides come from the WL CreationX design studio in Waterkloof Glen, Pretoria. They answer questions about design, branding and web work: what a logo costs, what a brand identity includes, which website suits a small business, how to prepare artwork for print, how to brief a designer and when to rebrand.',
  `The library has ${guideCount()} guides in ${CLUSTERS.length} topics. If you are budgeting or comparing companies, start with the guides in the Start here row. If you already know what you need, go straight to your topic. Each topic opens with a short note on what its guides cover and ends with links to the matching service pages. A guide that fits two topics is listed in both.`,
  'Every price we give in a guide comes from [our price list](/pricing). A guide explains what a price pays for. It cannot quote your job, so for a quote [send us your brief](/get-in-touch-pretoria).',
];

/** One line under the "Start here" heading: what the cornerstone guides cover. */
export const START_HERE_INTRO =
  'These guides cover what a website, a logo, a brand identity and SEO cost, how to choose a web design company and how to set up a Google Business Profile.';

/**
 * The cornerstone guides, in display order. `topic` is the short label on the card;
 * the title and excerpt come from the guide's front matter. A slug whose guide does
 * not exist yet is skipped when the page renders, so the hub never links to a 404.
 */
export const START_HERE: ReadonlyArray<{ slug: string; topic: string }> = [
  { slug: 'website-design-cost-pretoria-2026', topic: 'Website cost' },
  { slug: 'how-much-does-a-logo-cost-south-africa-2026', topic: 'Logo cost' },
  { slug: 'brand-identity-package-cost-south-africa', topic: 'Branding cost' },
  { slug: 'how-to-choose-a-web-design-company-pretoria', topic: 'Choosing a web design company' },
  { slug: 'google-business-profile-guide-south-africa', topic: 'Google Business Profile' },
  { slug: 'seo-cost-south-africa', topic: 'SEO cost' },
];

/**
 * One or two sentences per cluster id. Say what the topic covers, in terms that stay
 * true when a guide is added. Do not list guide titles and do not count them.
 */
export const CLUSTER_BLURBS: Readonly<Record<string, string>> = {
  'logo-brand':
    'Logo and brand identity costs, what a brand identity includes, how to brief the work and when to rebrand. The history of South African graphic design sits here too.',
  'design-buying':
    'How to compare design companies, what to put in a brief and what graphic design costs in Pretoria, plus when a do-it-yourself design tool is enough and how people become designers.',
  print:
    'Business cards, flyers, brochures, company profiles and packaging: what to include in each, what it costs and how to prepare artwork for the printer.',
  web: 'What a website costs, how to choose a web design company and what to prepare before a build, plus online shops, hosting and your Google Business Profile.',
  reports:
    'Annual reports, ESG reports, presentation decks and company profiles: what goes into each document, how to plan the design and what it costs.',
  media:
    'What business photography, corporate video, drone footage and video editing cost, and how to prepare so a shoot or an edit goes smoothly.',
  social:
    'Digital marketing in plain language: social media design, your Google Business Profile, SEO tips, Google Ads and short video, and what each is for.',
  publishing:
    'For authors and self-publishers: what book layout costs, how to prepare a manuscript, how copy editing differs from proofreading and the steps to a printed book.',
  'design-services':
    'Signs, vehicle branding, wedding invitations, CVs, pull-up banners and branded merchandise: how each is designed and what the design costs.',
  apps: 'What a mobile app costs to build, how the work runs from idea to app store and how to choose between a progressive web app and a native app.',
  industries:
    'One guide for each kind of business, such as restaurants, law firms, schools, farms and gyms: what that business needs designed and what it costs.',
};

/** The blurb for a cluster. Throws when there is none: add one to CLUSTER_BLURBS. */
export function blurbFor(clusterId: string): string {
  const blurb = CLUSTER_BLURBS[clusterId];
  if (!blurb) {
    throw new Error(`guide-hub: cluster "${clusterId}" has no blurb. Add one to CLUSTER_BLURBS in src/data/guide-hub.ts.`);
  }
  return blurb;
}

/**
 * How a hub card writes a day, for example "December 25, 2024". It is the pattern visibleDate in
 * src/lib/blog.ts uses for a guide's own date, so a static guide reads the way an MDX guide does.
 * guide-hub.test.ts formats every guide's day through both and compares them.
 */
export function formatCardDate(day: string): string {
  return format(parseISO(day), 'MMMM dd, yyyy');
}

/**
 * The first day of a static guide, read from the registry in src/data/page-meta.ts so the hub card,
 * the guide's own markup and the sitemap cannot name different days. Throws when the registry has none.
 */
function firstDayOf(slug: string): string {
  const day = pageDates(`${HUB_PATH}/${slug}`)?.published;
  if (!day) {
    throw new Error(`guide-hub: ${slug} has no published day in src/data/page-meta.ts. Add one to PAGE_META.`);
  }
  return day;
}

/**
 * Guides that are routes, not MDX files. The history article is a hand-built page
 * (src/app/creative-industry-blog-pretoria/the-history-of-graphic-design-in-south-africa),
 * so the hub cannot read it from front matter. The page reads the same entry for
 * its own headline and description.
 */
export type StaticGuide = {
  slug: string;
  title: string;
  excerpt: string;
  /** The day it was first published (YYYY-MM-DD), from the registry. The hub card shows it, as it always did. */
  published: string;
};

export const STATIC_GUIDES: Readonly<Record<string, StaticGuide>> = {
  'the-history-of-graphic-design-in-south-africa': {
    slug: 'the-history-of-graphic-design-in-south-africa',
    title: 'The History of Graphic Design in South Africa',
    excerpt:
      'A sourced timeline of graphic design in South Africa: rock art, the first press at the Cape, apartheid-era protest posters and the post-1994 national symbols.',
    published: firstDayOf('the-history-of-graphic-design-in-south-africa'),
  },
};

/** The closing section, the same one-paragraph close the guides end on (docs/ARTICLE-TEMPLATE.md). */
export const HUB_STUDIO_HEADING = 'Work with a Pretoria studio';
export const HUB_STUDIO_NOTE = `WL CreationX was founded in ${BUSINESS.foundedYear} and works from ${FULL_ADDRESS}. To talk through a project, [contact the studio](/get-in-touch-pretoria).`;

/** The hub's FAQ. FaqSection renders this array and builds the FAQPage JSON-LD from it. */
export const GUIDE_HUB_FAQS: FAQItem[] = [
  {
    question: 'What do these guides cover?',
    answer: `Design, branding and web work, plus the print, video and marketing that go with it. The ${guideCount()} guides cover questions such as what a service costs, how to brief a designer and how to prepare artwork for print.`,
  },
  {
    question: 'Are the prices in the guides the same as your price list?',
    answer:
      'Yes. Every price we give in a guide comes from the price list we quote from. Your own quote depends on your brief.',
  },
  {
    question: 'How do I ask a question the guides do not answer?',
    answer: `Send it through the contact page, email ${BUSINESS.email} or call ${BUSINESS.phoneDisplay}. Our hours are ${OPENING_HOURS_TEXT}, and visits to the studio are by arrangement.`,
  },
];
