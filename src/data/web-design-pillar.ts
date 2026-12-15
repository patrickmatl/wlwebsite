import { BUSINESS, OPENING_HOURS_TEXT } from '@/data/business';
import { STANDARD_INCLUSIONS } from '@/data/pricing';
import { WEB_PACKAGES, catalogueIncludes, catalogueItem } from '@/data/web-packages';
import { fillPrices, plainText } from '@/lib/inline-links';

/**
 * Everything the /web-design-pretoria page says, in one place.
 *
 * READ THIS BEFORE EDITING THE COPY.
 *
 * This is the page for people who want a web design company in Pretoria. The
 * price page, /pricing/website-design-pretoria, is the page for people who want
 * the cost. Keep the two jobs apart: process, handover, search setup and
 * location live here, packages and prices live there.
 *
 * Rules the copy follows (src/lib/__tests__/web-pillar.test.ts checks most of them):
 *  - No amount is typed. Write {{price:id}} and the page reads src/data/pricing.ts.
 *    A token for a "from" item already prints "from", so never write "from" in
 *    front of one. Lists of what a package includes come from the catalogue.
 *  - Titles and copy say 2027 where a year helps, never 2026. The year comes from
 *    PILLAR_YEAR. The dates below are for the JSON-LD only. The page shows no date.
 *  - In person only at the Pretoria studio. Everywhere else is remote. On-site work
 *    elsewhere is by arrangement, with travel costed and agreed first. Never write
 *    "no travel charge" and never state a travel figure. "Pretoria" means the
 *    Pretoria metro, with Centurion and Pretoria East named as the owner confirmed.
 *  - File ownership: only the STANDARD_INCLUSIONS sentence, word for word, and
 *    never as a promise about the site itself. The page does not use the word
 *    "owns" anywhere else. No software brand names.
 *  - Platforms: only "a content management system such as WordPress".
 *  - Nothing the catalogue does not state: no week counts, no rush service, no
 *    training sessions, no support months and no revision counts per package.
 *    Those lived on the old price page and were removed with it (owner decisions
 *    D5 and D12) until the owner confirms them. No deadline promise either.
 *  - SEO setup is described only for the packages whose catalogue "includes" list
 *    has an SEO line (three, six and nine pages). The SEO service is described only
 *    by what Essential SEO includes in the catalogue, never by the content,
 *    link or listing work that belongs to the other plans or to separate items.
 *    "Essential SEO" is always called that. "Essential plan" means the maintenance
 *    plan only, so a sentence that quotes one price never means the other.
 *  - The studio's address and building come from business.ts, so they cannot drift.
 *  - No clients, projects, reviews, awards or numbers that are not in the repo.
 *    The "Websites we have built" block shows only when src/data/case-studies.ts
 *    has permitted web entries, and none are written here.
 *  - No Review or AggregateRating markup. The FAQ below is the only FAQ on the
 *    page: the visible list and the FAQPage JSON-LD both read the same array.
 *  - Written for this page. Do not copy a paragraph from an area page or the price
 *    page, and do not reuse this one for another city.
 *
 * OWNER TO CONFIRM. These statements were on the old price page and the catalogue
 * does not back them, so they are marked "OWNER TO CONFIRM" where they appear:
 *  - Help with a domain transfer, help opening the hosting account in the client's
 *    name, and a separate support account the client can remove (ownership section
 *    and FAQ 6).
 *  - That the XML sitemap, the image and plugin habits, SSL and the business details
 *    check are done on the three, six and nine page packages, and whether the
 *    catalogue website and the shops get the same (found-on-Google section, FAQ 10).
 *  - "The biggest cause of delay is waiting for copy and photos" (process section).
 *  - A 1200x630 "Web design in Pretoria" share image (PILLAR.ogImage).
 *
 * At deploy: set PILLAR_PUBLISHED and PILLAR_UPDATED to the deploy date. Each January:
 * change PILLAR_YEAR.
 */

export const PILLAR_SLUG = 'web-design-pretoria';
export const PILLAR_URL = `${BUSINESS.url}/${PILLAR_SLUG}`;

/**
 * The year in the title. Change it once, each January: the title and the tests
 * both read it. Never a year that has passed.
 */
export const PILLAR_YEAR = '2027';

/**
 * Real dates for the JSON-LD (owner decision D3: nothing dated is shown on the page).
 * Both are the day the page was built. Set both to the day it goes live when it is
 * deployed: a datePublished earlier than the real release would be untrue.
 */
export const PILLAR_PUBLISHED = '2026-12-15';
export const PILLAR_UPDATED = '2026-12-15';

/** Owner decision D4. Never "written by", never a person's name. */
export const BYLINE = 'Published and maintained by WL CreationX';

/** Plain text, with [label](/path) links and {{price:id}} tokens allowed. */
type Md = string;

/**
 * Standing wording from pricing.ts, used as it stands so it cannot drift.
 * STANDARD_INCLUSIONS is the only place file ownership is described. A line is found
 * by how it starts, never by its position, so reordering the list cannot publish a
 * different sentence under "Our standard terms say". If the owner rewords a line,
 * the build fails here until this page is read again.
 */
function standardLine(startsWith: string): string {
  const line = STANDARD_INCLUSIONS.find((l) => l.startsWith(startsWith));
  if (!line) {
    throw new Error(`web-design-pillar: no line starting "${startsWith}" in STANDARD_INCLUSIONS (pricing.ts)`);
  }
  return line;
}
export const STANDARD_TERMS_SENTENCE = standardLine('You own the artwork');
const ONE_DESIGNER = standardLine('One designer stays');

/**
 * The catalogue sentence in quotation marks, with nothing added inside them: the
 * wording has no final full stop, so none is printed. One quote style for the page.
 */
export const STANDARD_TERMS_QUOTED = `“${STANDARD_TERMS_SENTENCE}”`;

/** Lower-cases the first word of a catalogue line for use mid-sentence, unless it starts with a capitalised abbreviation. */
function lowerFirst(s: string): string {
  return /^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s;
}

/** "software and plugin updates, security monitoring and monthly backups", read from the catalogue. */
function includesSentence(items: readonly string[]): string {
  const lower = items.map(lowerFirst);
  return lower.length <= 1 ? (lower[0] ?? '') : `${lower.slice(0, -1).join(', ')} and ${lower[lower.length - 1]}`;
}
const MAINTENANCE_COVERS = includesSentence(catalogueIncludes('maintenance-essential'));

/** "keyword research, on-page SEO, technical SEO audit and monthly performance reports": all Essential SEO includes. */
const SEO_ESSENTIAL_COVERS = includesSentence(catalogueIncludes('seo-essential'));

/** The catalogue's own SEO line for a package ("Basic SEO setup", "SEO setup and analytics"). Throws if it is gone. */
function seoSetupLine(id: string): string {
  const line = catalogueIncludes(id).find((l) => /\bSEO\b/.test(l));
  if (!line) {
    throw new Error(`web-design-pillar: "${id}" no longer lists SEO setup in pricing.ts, so the SEO setup copy is wrong`);
  }
  return lowerFirst(line);
}

/**
 * Which packages include SEO setup, in the catalogue's own words. The catalogue
 * gives no SEO line to the catalogue website or the online shops, so the page says
 * nothing about it for them. If the six- and nine-page lines ever differ, fail the
 * build instead of printing a sentence that is wrong for one of them.
 */
const SEO_SETUP_SCOPE = (() => {
  const six = seoSetupLine('website-6');
  if (six !== seoSetupLine('website-9')) {
    throw new Error('web-design-pillar: the six- and nine-page packages list different SEO lines in pricing.ts');
  }
  return `The three-page package includes ${seoSetupLine('website')}. The six- and nine-page packages include ${six}.`;
})();

/** The studio's address, from business.ts. Prose spells the street out ("Avenue"), as the rest of the site's copy does. */
const STREET = BUSINESS.address.street.replace(/\bAve$/, 'Avenue');
const BUILDING = BUSINESS.address.building;
const SUBURB = BUSINESS.address.suburb;
const CITY = BUSINESS.address.city;

/**
 * What sets the pace. No figure and no promised deadline: the catalogue carries
 * neither a turnaround time nor a deadline. Both sentences are the studio's own wording
 * from the old price page, minus the week counts and the rush service.
 * OWNER TO CONFIRM: that waiting for copy and photos is the biggest cause of delay.
 */
const PACE =
  'The biggest cause of delay is waiting for copy and photos, so having those ready shortens the timeline more than anything else. Catalogue and e-commerce sites take longer because products have to be loaded and tested.';

export type PillarFaq = { q: string; a: Md };
export type PillarStep = { title: string; we: Md; you?: Md };

export const PILLAR = {
  /** 59 characters. Set with title.absolute so the root template does not add the brand again. */
  metaTitle: `Web Design Pretoria ${PILLAR_YEAR} | Company Since ${BUSINESS.foundedYear} | ${BUSINESS.name}`,
  /**
   * Each amount sits next to its own product. "Website design" leads, because it is the larger
   * half of the searches this page is for ("web design" is in the title and the H1). The year is
   * the year the studio was founded: the repo backs no earlier start for web work, so the
   * sentence says "founded in", not "web design since".
   */
  metaDescription: fillPrices(
    `Website design in ${CITY} by a studio founded in ${BUSINESS.foundedYear}. Business websites {{price:website}}, online shops from {{price:ecommerce}}. Get a fixed quote.`,
  ),
  /**
   * The share image. It is the site-wide text card, which reads "Graphic Design
   * Company, Pretoria, South Africa", so the alt text says that and not the H1.
   * OWNER TO CONFIRM: a dedicated 1200x630 "Web design in Pretoria" card is an owner or
   * designer asset. When it exists, change the url and the alt together.
   */
  ogImage: {
    url: '/images/og-image.jpg',
    width: 1200,
    height: 630,
    alt: 'WL CreationX, Graphic Design Company, Pretoria, South Africa',
  },
  eyebrow: `Web design studio · ${SUBURB}, ${CITY}`,
  h1: 'Web Design and Development in Pretoria',
  lead: `WL CreationX is a web design company at ${STREET} in ${SUBURB}, ${CITY}. Our website design and development covers business websites, catalogue sites and online shops, and we have been designing for Pretoria businesses since ${BUSINESS.foundedYear}. Our prices are published by page count: a three-page website is {{price:website}}.`,
  primaryCta: { label: 'Get a fixed quote', href: '/get-in-touch-pretoria' },
  secondaryCta: { label: 'See website prices', href: '/pricing/website-design-pretoria' },
  quickFacts: [
    { label: 'Business websites', value: '{{price:website}} for three pages' },
    { label: 'Studio', value: `${SUBURB}, ${CITY}` },
    { label: 'Open', value: OPENING_HOURS_TEXT },
  ] as { label: string; value: Md }[],

  whatYouGet: {
    id: 'what-you-get',
    tocLabel: 'What you get',
    heading: 'What do you get from a web design company in Pretoria?',
    directAnswer:
      'A web design company in Pretoria designs and builds your website, then hands it over with the logins. At WL CreationX a business website is {{price:website}} for three pages, {{price:website-6}} for six and {{price:website-9}} for nine. A catalogue website is {{price:website-catalog}}. Online shops start at {{price:ecommerce}}.',
    paragraphs: [
      `Ask any web design company who will do the work. At WL CreationX the same studio designs and builds the site. ${ONE_DESIGNER}.`,
    ] as Md[],
    takeawaysHeading: 'Key takeaways',
    takeaways: [
      {
        lead: 'Prices are published.',
        text: 'The package prices are the ones published on this site.',
      },
      {
        lead: 'Content sets the pace.',
        text: 'Copy and photos that are ready at the start keep the project moving.',
      },
      {
        lead: 'You get the logins.',
        text: "The domain should be in your name or your company's name, and you receive the administrator logins at launch.",
      },
      {
        lead: 'You can edit the site yourself.',
        text: 'It is built on a content management system such as WordPress, so you can change text and images without touching code.',
      },
      {
        lead: 'Meet at the studio or work online.',
        text: `Meetings are at our ${SUBURB} studio. Clients elsewhere in South Africa work with us online.`,
      },
      {
        lead: 'No ranking promises.',
        text: 'Our business website packages include SEO setup before launch. Nobody can promise a Google position.',
      },
    ] as { lead: string; text: Md }[],
  },

  designOrDevelopment: {
    id: 'design-or-development',
    tocLabel: 'Design or development',
    heading: 'Do you need website design or website development in Pretoria?',
    intro: [
      'Our three-, six- and nine-page packages cover web design and build together. Web design is how the site looks and how a visitor moves through it. Web development is what the site can do: take payment, hold a product catalogue, give clients a login, exchange data with software you already use.',
      'A shop, a client login or a connection to other software is development on top of the design, and each has its own line on our price list. Start with what the site has to do, because that decides the package.',
    ] as Md[],
    tableCaption: 'Website types and what they cost',
    tableHeads: ['Your need and our package', 'Price'] as const,
    rows: [
      {
        want: 'Explain your business and get enquiries',
        choose: '[Business website](/pricing/website-design-pretoria) of three, six or nine pages',
        price: '{{price:website}} for three pages, {{price:website-6}} for six, {{price:website-9}} for nine',
      },
      {
        want: 'Show a range and let buyers ask for a quote',
        choose: '[Catalogue website](/pricing/website-design-pretoria) with search and filtering',
        price: '{{price:website-catalog}}',
      },
      {
        want: 'Sell and take payment online',
        choose: '[Online shop](/pricing/ecommerce-pretoria): Basic, Advanced or Premium',
        price: 'Basic {{price:ecommerce}}, Advanced {{price:ecommerce-advanced}}, Premium {{price:ecommerce-premium}}',
      },
      {
        want: 'Give clients or staff logins, or connect two systems',
        choose: '[Custom web application](/pricing/custom-development-pretoria) or integration work',
        price: '{{price:custom-web-app}} for an application, {{price:custom-api-integration}} for integration work',
      },
      {
        want: 'Keep the site updated, backed up and monitored',
        choose: '[Maintenance plan](/pricing/website-maintenance-pretoria)',
        price: 'Essential plan {{price:maintenance-essential}}',
      },
    ] as { want: string; choose: Md; price: Md }[],
    landingNote:
      '[A campaign landing page](/pricing/google-ads-pretoria) for Google Ads is {{price:ads-landing-page}} and is scoped on the brief.',
    developerParagraph:
      'If you are looking for website developers rather than a designer, start with the [custom development page](/pricing/custom-development-pretoria). Custom applications and integrations are scoped individually, so you see the price in a quote before any work starts. Our guide to [web design versus web development](/creative-industry-blog-pretoria/web-design-vs-web-development) explains where design ends and development starts.',
    fit: [
      'Some jobs do not need a studio. If you want one page, a phone number and a contact form, and you are happy to set it up and look after it yourself, a website builder may be enough. Our guide to [website builders and web designers](/creative-industry-blog-pretoria/website-builder-vs-web-designer-south-africa) shows where the line falls. [Types of websites](/creative-industry-blog-pretoria/types-of-websites-which-does-your-business-need) describes each kind in more detail.',
    ] as Md[],
    cta: '[Tell us which of these you need](/get-in-touch-pretoria) and we will confirm the package.',
  },

  included: {
    id: 'included',
    tocLabel: 'What is included',
    heading: 'What does a website price include, and what does it not?',
    intro:
      "Put any quote next to this table, ours or anyone else's. It lists what each package on our price list includes, and the prices are in the table above.",
    tableCaption: 'What each website package includes',
    tableHeads: ['Package', 'What the price includes'] as const,
    afterTable: [
      'Two rounds of changes are built into the quoted price. Further rounds are quoted before we start them.',
      'The [website design prices and packages](/pricing/website-design-pretoria) page shows the same packages with the add-ons and the payment terms.',
    ] as Md[],
    notIncludedHeading: 'What the price does not include',
    notIncluded: [
      'Hosting and domain registration, which you pay to the provider.',
      'Copy and photography. If writing is the hold-up, copywriting is {{price:copywriting}}, and a page is roughly 400 to 500 words.',
      'POPIA setup, {{price:popia}}. It adds a privacy policy, cookie consent and data handling notices. It is practical setup, not legal advice.',
      'Campaign landing pages and custom development, which are priced separately.',
    ] as Md[],
    payment: 'A 50% deposit books your project, and we invoice the balance at handover.',
    outro:
      'To compare us with other companies, use the questions in [how to choose a web design company in Pretoria](/creative-industry-blog-pretoria/how-to-choose-a-web-design-company-pretoria).',
  },

  process: {
    id: 'process',
    tocLabel: 'How a project runs',
    heading: 'How does a website project run?',
    intro: 'Every project follows the same seven steps. Two of them lean on you more than on us: content and review.',
    steps: [
      {
        title: 'Brief and sitemap',
        we: 'We talk through what the site has to do, at the studio or online, and agree the list of pages and how they link. That fixes the package and the price before any design starts.',
        you: 'You tell us who the site is for and what you want visitors to do.',
      },
      {
        title: 'Content',
        we: 'We tell you what each page needs and roughly how many words, and flag gaps early.',
        you: 'You gather the copy, photos, logo files and any product information. If writing is the hold-up, our [copywriting service](/pricing/copywriting-services-pretoria-johannesburg) drafts pages at {{price:copywriting}}.',
      },
      {
        title: 'Design',
        we: 'We design the home page and one main inner page first, so you see layout, type and colour on your own content.',
        you: 'You use your rounds of changes here, while they are quick to make.',
      },
      {
        title: 'Build',
        we: 'Once you approve the design, we build the remaining pages, set up the content management system, and connect forms and social links. On catalogue and shop sites this is when products, categories and payment settings go in.',
      },
      {
        title: 'Review',
        we: 'We test forms, links and loading on different screens and browsers, and fix what we find.',
        you: 'You get a private preview link and check every page on your own phone and computer.',
      },
      {
        title: 'Launch and handover',
        we: 'We connect the domain, switch on the SSL certificate and check that the live site behaves like the preview.',
        you: 'You receive the administrator logins.',
      },
      {
        title: 'After launch',
        we: 'We can make once-off changes, or look after the site on a [maintenance plan](/pricing/website-maintenance-pretoria).',
        you: 'You can also edit text and images yourself.',
      },
    ] as PillarStep[],
    readyHeading: 'What we ask you to have ready',
    ready: [
      'Which pages you need',
      'Your logo files',
      'Copy and photos',
      'Product information, if you are building a catalogue or a shop',
      'Access to your domain',
    ],
    readyNote:
      'The [website project checklist](/creative-industry-blog-pretoria/website-project-checklist-south-africa) and the [website content checklist](/creative-industry-blog-pretoria/website-content-checklist-south-africa) go through each item.',
    timelineHeading: 'How long does it take?',
    timeline: `How long a project takes depends mostly on you. ${PACE}`,
    cta: '[Start with the brief](/get-in-touch-pretoria), and we will come back with a fixed quote.',
  },

  ownership: {
    id: 'ownership',
    tocLabel: 'Domain, hosting and logins',
    // Not the same text as the FAQ question further down: one heading text per question.
    heading: 'Domain, hosting and logins: who holds what?',
    // No claim about what the studio "most often sees": nobody has confirmed one.
    intro:
      "A business can end up locked out of its own website: the domain was registered by a previous developer, the hosting is in someone else's name, or the person who set it all up has moved on. This is how we handle each of those.",
    // OWNER TO CONFIRM (these lines were on the old price page, which the catalogue
    // does not back): the help with a transfer, the help opening the hosting account
    // in the client's name, and the separate support account the client can remove.
    items: [
      'The domain should be registered to you or your company. If someone else holds it today, we can guide you through the transfer.',
      'Hosting is not part of the package price. We recommend a suitable plan, help you open the account in your name, and set up the site, email records and SSL certificate on it.',
      'At launch you receive the administrator logins. Any access we keep for support or maintenance is a separate account, and you can remove it at any time.',
    ] as Md[],
    standardTermsLead: 'Our standard terms for design work say:',
    /** The catalogue sentence already in quotation marks. The page prints it as it stands, with nothing added. */
    standardTermsQuoted: STANDARD_TERMS_QUOTED,
    outro:
      'Ask any web designer for the same answers in writing: who holds the domain, whose name the hosting account is in, and who has the logins. Our guide to [hosting and content management systems](/creative-industry-blog-pretoria/web-hosting-for-your-business-south-africa-what-to-look-for) explains the terms.',
  },

  foundOnGoogle: {
    id: 'found-on-google',
    tocLabel: 'Found on Google',
    heading: 'How do you set a website up to be found on Google?',
    // The scope sentence is read from the catalogue. OWNER TO CONFIRM: the old price page
    // said these basics, the sitemap and analytics were done "on every build". The
    // catalogue gives an SEO line only to the three, six and nine page packages, so the
    // page says nothing about the catalogue website or the shops.
    intro: `${SEO_SETUP_SCOPE} Before a site on one of those packages goes live, we put these basics in place.`,
    items: [
      'Each page gets its own title and description, one main heading and a readable web address. Images get descriptive alt text.',
      'We generate an XML sitemap that lists every page.',
      'Photos are resized and compressed so pages load quickly on a phone. We keep plugins and third-party scripts to what the site uses, because each one adds weight and something else to update.',
      'An SSL certificate is set up at launch, so browsers show the site as secure.',
      'Your business name, address and phone number appear the same way everywhere on the site, and they match your Google Business Profile. Our [Google Business Profile guide](/creative-industry-blog-pretoria/google-business-profile-guide-south-africa) covers that side.',
    ] as Md[],
    // The SEO service is described by the catalogue's own list for Essential SEO and
    // nothing else. Content, link and listing work are not in that list, so they are not
    // named next to its price.
    notPromised: `That gives Google a clean site to read. It does not earn a position by itself, and we will not pretend it does. Ranking for busy searches takes ongoing work, and that is a separate service. [SEO in Pretoria](/pricing/seo-pretoria) starts with Essential SEO at {{price:seo-essential}}, which covers ${SEO_ESSENTIAL_COVERS}.`,
  },

  afterLaunch: {
    id: 'after-launch',
    tocLabel: 'After launch',
    heading: 'Can you update the website yourself after launch?',
    paragraphs: [
      'Yes. Sites are built on a content management system such as WordPress, so you can change text, swap images and add posts without touching code.',
      `A website still needs looking after. The content management system, its plugins and its themes release updates, some of them security fixes, and backups have to run in case something breaks. You can do that yourself, ask us for once-off changes or take a [maintenance plan](/pricing/website-maintenance-pretoria). Our Essential maintenance plan is {{price:maintenance-essential}} and covers ${MAINTENANCE_COVERS}. The guide to [what maintenance includes and costs](/creative-industry-blog-pretoria/website-maintenance-what-it-includes-and-costs) helps you decide whether you need one.`,
    ] as Md[],
  },

  whereWeWork: {
    id: 'where-we-work',
    tocLabel: 'Where we work',
    heading: 'Where do you work, and can we meet in person?',
    // Pretoria is defined only as far as the owner confirmed it: the Pretoria metro, with
    // Centurion and Pretoria East named. Building, street and suburb come from business.ts.
    paragraphs: [
      `Our Pretoria web design studio is in the ${BUILDING} at ${STREET}, ${SUBURB}. Meetings happen there. Phone or email first to book a time, so the designer who will work on your site is in.`,
      'For us, Pretoria includes Centurion and Pretoria East, and businesses anywhere in the Pretoria metro can book a time at the studio. Both have their own pages: [web design in Pretoria East](/web-design-pretoria-east) and [web design in Centurion](/web-design-centurion).',
      'Everywhere else in South Africa we work remotely, by video call, WhatsApp and email. If you need someone on site outside Pretoria, we can arrange it. Travel is costed and agreed with you first.',
    ] as Md[],
    remoteLead:
      'The [service areas page](/service-areas-pretoria) lists every place we cover. We have web design pages for some of the places we serve remotely from Pretoria:',
    ctaLabel: 'Book a time at the studio',
  },

  oneStudio: {
    id: 'one-studio',
    tocLabel: 'One studio',
    heading: 'What if the logo, copy or photos are missing?',
    intro: 'A website project can stall when any of these is missing. The table shows what we offer for each, with the prices from our price list.',
    tableCaption: 'What holds a website up, and what we offer for it',
    tableHeads: ['If this is missing', 'What we offer'] as const,
    rows: [
      {
        missing: 'No logo or brand files',
        offer:
          '[Logo design](/logo-design-pretoria) with two concepts is {{price:logo-2}}. For a full identity, see [brand identity design](/branding-solutions-pretoria).',
      },
      {
        missing: 'No copy for the pages',
        offer:
          '[Copywriting](/pricing/copywriting-services-pretoria-johannesburg) is {{price:copywriting}}. A page is roughly 400 to 500 words.',
      },
      {
        missing: 'No usable photos',
        offer:
          '[Photography](/photography-services-pretoria) covers product, team and event shoots. A corporate or team shoot is {{price:photo-corporate}}, and product photography for up to 15 products is {{price:photo-product}}.',
      },
      {
        missing: 'Nobody to keep the site updated',
        offer: 'A [maintenance plan](/pricing/website-maintenance-pretoria) starts at {{price:maintenance-essential}}.',
      },
      {
        missing: 'Nobody to work on search after launch',
        offer: '[SEO plans](/pricing/seo-pretoria) start with Essential SEO at {{price:seo-essential}}.',
      },
    ] as { missing: string; offer: Md }[],
    outro: [
      'Need a company profile to go with the site? [Company profile design](/company-profile-design-pretoria) is {{price:company-profile}}.',
      'The guide to [what a brand identity includes](/creative-industry-blog-pretoria/what-a-brand-identity-includes) explains how a logo, colours and fonts feed into the site.',
    ] as Md[],
  },

  /** Shown only when src/data/case-studies.ts holds permitted web entries. */
  ourWork: {
    id: 'our-work',
    tocLabel: 'Websites we have built',
    heading: 'Websites we have built',
    link: '[See more of our work](/project-showcase-pretoria)',
  },

  faq: {
    id: 'faq',
    tocLabel: 'Questions',
    heading: 'Web design in Pretoria: your questions answered',
  },

  /** The one FAQ. The visible list and the FAQPage JSON-LD both read this array. */
  faqs: [
    {
      q: 'What should a small business in Pretoria look for in a web design company?',
      a: 'Ask each company for five answers in writing. How many pages does the price cover? Is the design made for you or lifted from a template? What search setup is done before launch? Who holds the domain and the logins at handover? What happens after launch? Put the answers side by side before you compare totals. Ours are published: prices by page count, a design made from scratch for you, a title, description and sitemap for every page, the domain in your name with the logins handed over, and a maintenance plan if you want one. The guide to [choosing a web design company](/creative-industry-blog-pretoria/how-to-choose-a-web-design-company-pretoria) has the full checklist.',
    },
    {
      q: 'What is the difference between a website designer and a website developer?',
      a: 'A designer works on what visitors see and how they find their way around the site. A developer works on what happens behind it: orders, bookings, logins, links to other software. A brochure site is mostly design, and our three-, six- and nine-page packages include the build. An online shop is development as well, and it has its own published packages: Basic, Advanced and Premium, with extra features priced separately. A custom application, or work that connects your site to other software, needs a developer too, and those jobs are scoped individually. See [online shop prices](/pricing/ecommerce-pretoria) and [custom web application development](/pricing/custom-development-pretoria).',
    },
    {
      q: 'Do you publish your prices, and how do I get a quote?',
      a: 'Yes. A three-page website is {{price:website}}, six pages {{price:website-6}} and nine pages {{price:website-9}}. A catalogue website is {{price:website-catalog}}, online shops start at {{price:ecommerce}}, and optional POPIA setup is {{price:popia}}. Hosting and domain registration are paid to the provider. To get a quote, send us the pages you need and what the site must do, and we confirm the package and any extras in a fixed quote. See [website design prices and packages](/pricing/website-design-pretoria).',
    },
    {
      q: 'How long does a website take?',
      a: 'It depends mostly on how quickly your copy and photos are ready, and catalogue and e-commerce sites take longer because products are loaded and tested. The schedule is confirmed when the 50% deposit books the job. [How a project runs](#process) sets out the seven steps and which of them wait on you.',
    },
    {
      q: 'Do you meet clients in person, or work online?',
      a: `Both. In Pretoria we meet at our studio in ${SUBURB}, and you can book a time by phone or email. Centurion and Pretoria East count as Pretoria. Clients elsewhere in South Africa work with us by video call, WhatsApp and email. On-site work outside Pretoria is by arrangement, and travel is costed and agreed with you first.`,
    },
    {
      q: 'Who holds the domain, the hosting and the logins?',
      // OWNER TO CONFIRM: the help with setting up the domain and hosting, and the separate
      // support account the client can remove (see the ownership section).
      a: `Your domain should be registered to you or your company, and the hosting account should be in your name. We help you set up both. At launch you receive the administrator logins, and any access we keep for support is a separate account you can remove at any time. For design work, our standard terms say: ${STANDARD_TERMS_QUOTED}.`,
    },
    {
      q: 'What do you need from me before you start?',
      a: 'Which pages you want, your logo files, the copy and photos, product information if you are building a catalogue or a shop, and access to your domain. If writing is the hold-up, copywriting is {{price:copywriting}}. The [website project checklist](/creative-industry-blog-pretoria/website-project-checklist-south-africa) and the [website content checklist](/creative-industry-blog-pretoria/website-content-checklist-south-africa) go through each item.',
    },
    {
      q: 'Can I update the website myself after launch?',
      a: 'Yes. On a content management system such as WordPress you can change text, swap images and add posts without touching code. You can keep editing yourself, ask us for once-off changes or take a maintenance plan, which is {{price:maintenance-essential}} for the Essential plan. See [website maintenance plans](/pricing/website-maintenance-pretoria).',
    },
    {
      q: 'Can you redesign or take over a website someone else built?',
      a: 'Usually, yes. We start by finding out who holds the domain, the hosting and the logins. Then we look at which pages of the current site bring in enquiries and rank on Google, so they survive the move, and we redirect the old addresses to the new ones. Whether the site is improved or rebuilt depends on what that check shows. The guide to [website redesign: when and how](/creative-industry-blog-pretoria/website-redesign-when-and-how-south-africa) explains the steps.',
    },
    {
      q: 'Will my new website rank on Google?',
      a: `Not on its own, and nobody can promise a Google position. ${SEO_SETUP_SCOPE} Before launch that means a title and description for each page, headings, readable web addresses, image alt text and an XML sitemap, which gives Google a clean site to read. Ranking for busy searches takes ongoing work, and that is a separate service. Essential SEO is {{price:seo-essential}} and covers ${SEO_ESSENTIAL_COVERS}. See [SEO services in Pretoria](/pricing/seo-pretoria).`,
    },
  ] as PillarFaq[],

  closing: {
    heading: 'Tell us what the website needs to do',
    text: 'Send a short note on what your business does and what the site has to achieve. We will reply with a fixed quote.',
  },
};

/**
 * The page's JSON-LD: one WebPage, one Service and one FAQPage, linked by @id to
 * the LocalBusiness and WebSite nodes the root layout already emits. The root
 * layout also emits the BreadcrumbList, so this page must not.
 */
export function pillarJsonLd() {
  const offers = WEB_PACKAGES.map(({ id, label }) => {
    const item = catalogueItem(id);
    const base = {
      '@type': 'Offer',
      name: label,
      priceCurrency: 'ZAR',
      url: `${BUSINESS.url}${item.url}`,
    };
    return item.unit === 'from'
      ? { ...base, priceSpecification: { '@type': 'PriceSpecification', minPrice: item.amount, priceCurrency: 'ZAR' } }
      : { ...base, price: item.amount };
  });

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${PILLAR_URL}#webpage`,
      url: PILLAR_URL,
      name: PILLAR.metaTitle,
      description: PILLAR.metaDescription,
      inLanguage: 'en-ZA',
      isPartOf: { '@id': `${BUSINESS.url}/#website` },
      about: { '@id': `${PILLAR_URL}#service` },
      publisher: { '@id': `${BUSINESS.url}/#business` },
      datePublished: PILLAR_PUBLISHED,
      dateModified: PILLAR_UPDATED,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${PILLAR_URL}#service`,
      name: 'Web design and development in Pretoria',
      serviceType: 'Web design and development',
      description: PILLAR.metaDescription,
      // The one real studio. In person in the Pretoria metro, remote for the rest of
      // South Africa. Same list as the site-wide LocalBusiness node.
      provider: { '@id': `${BUSINESS.url}/#business` },
      areaServed: BUSINESS.areaServed,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Website packages',
        itemListElement: offers,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: PILLAR.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
      })),
    },
  ];
}
