import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CaseStudies from '@/components/CaseStudies';
import { BUSINESS } from '@/data/business';
import { findPriceItem, formatPrice, STANDARD_INCLUSIONS, type PriceItem } from '@/data/pricing';

/*
  Every price on this page, the card titles and the list of what each package includes,
  the comparison table, the counts the copy quotes (concepts, revision rounds, patterns),
  the Startup brand package answer and the ownership sentence are read from pricing.ts
  rather than typed, so the page and the quote agent cannot drift apart. A missing id, or
  a catalogue line this page cannot read, fails the build instead of quietly printing
  "undefined" or a stale table on a live page.
*/
function priceItem(id: string): PriceItem {
  const item = findPriceItem(id);
  if (!item) throw new Error(`branding-solutions-pretoria: price item "${id}" is missing from pricing.ts`);
  return item;
}

const PACKAGE_IDS = [
  'brand-standard-essentials',
  'brand-standard-basic',
  'brand-standard-extended',
  'brand-illustrative-essentials',
  'brand-illustrative-basic',
  'brand-illustrative-extended',
] as const;

/* Catalogue prices as the rest of the site writes them (R9,999). formatPrice puts a no-break space in the thousands, so this puts a comma there instead. */
const money = (item: Pick<PriceItem, 'amount' | 'unit'>) =>
  formatPrice(item).replace(/(\d)[\u00a0\u202f ](\d{3})/g, '$1,$2');

const PACKAGES = PACKAGE_IDS.map(priceItem);
const [STD_ESS, STD_BASIC, STD_EXT, ILL_ESS, ILL_BASIC, ILL_EXT] = PACKAGES.map(money);
const GUIDELINES = money(priceItem('brand-guidelines'));
const LOGO_REDRAW = money(priceItem('logo-redraw'));
const LOGO_FROM = money(priceItem('logo-2'));
const EXTRA_ROUND = money(priceItem('extra-revision'));
const COMPANY_PROFILE = money(priceItem('company-profile'));

/*
  The Startup brand package is a catalogue bundle (id bundle-startup), published on
  /service-bundles-pretoria. The FAQ answer below uses its name, its price and its
  contents exactly as the catalogue has them: the only change is a lower-case first
  letter on each item so that the list reads inside a sentence.
*/
const STARTUP = priceItem('bundle-startup');
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const STARTUP_CONTENTS =
  STARTUP.includes.length > 1
    ? `${STARTUP.includes.slice(0, -1).map(lowerFirst).join(', ')} and ${lowerFirst(STARTUP.includes[STARTUP.includes.length - 1])}`
    : STARTUP.includes.map(lowerFirst).join('');

/* The STANDARD_INCLUSIONS ownership sentence, word for word. It is the only ownership wording this site may use. */
const OWNERSHIP = STANDARD_INCLUSIONS.find((line) => line.startsWith('You own the artwork'));
if (!OWNERSHIP) throw new Error('branding-solutions-pretoria: the ownership line is missing from STANDARD_INCLUSIONS');

const PAGE_URL = 'https://wlcreationx.co.za/branding-solutions-pretoria';

/* "Brand identity — Standard Essentials" in the catalogue becomes "Standard Essentials" on the card. The card shows it in capitals through CSS. */
const cardTitle = (item: PriceItem) => item.name.replace(/^Brand identity\s+[—–-]\s+/, '');

/*
  What each standard tier includes, read from the catalogue. The catalogue builds each tier on
  the one below it ("Everything in Standard Essentials"), so a line first listed on a tier is
  on that tier and on every tier above it. If the catalogue stops saying that, the build fails
  rather than printing a table that no longer matches it.
*/
const [ESSENTIALS, BASIC, EXTENDED] = PACKAGES;
if (
  !BASIC.includes[0]?.startsWith('Everything in Standard Essentials') ||
  !EXTENDED.includes[0]?.startsWith('Everything in Standard Basic')
) {
  throw new Error(
    'branding-solutions-pretoria: pricing.ts no longer builds each standard package on the one below it, so the comparison table cannot be derived',
  );
}
type Tiers = [boolean, boolean, boolean];
const ownLines = (item: PriceItem) => item.includes.filter((line) => !/^Everything in /i.test(line));
const COMPARISON: Array<{ feature: string; tiers: Tiers }> = [
  ...ownLines(ESSENTIALS).map((feature) => ({ feature, tiers: [true, true, true] as Tiers })),
  ...ownLines(BASIC).map((feature) => ({ feature, tiers: [false, true, true] as Tiers })),
  ...ownLines(EXTENDED).map((feature) => ({ feature, tiers: [false, false, true] as Tiers })),
];

/* A count the catalogue states, written as a word: the line "3 creative concepts" gives "three". */
const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
function countWord(noun: string): string {
  for (const line of ESSENTIALS.includes) {
    const match = line.match(new RegExp(`^(\\d+) ${noun}`, 'i'));
    if (match) return NUMBER_WORDS[Number(match[1])] ?? match[1];
  }
  throw new Error(`branding-solutions-pretoria: brand-standard-essentials has no "${noun}" line in pricing.ts`);
}
const CONCEPTS = countWord('creative concepts');
const ROUNDS = countWord('revision rounds');
const PATTERNS = countWord('logo-based patterns');
const sentenceCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/*
  Portfolio pieces chosen from the logo folders. The institutional marks in
  /images/clients (a university, SAPS, a government department, an existing
  beverage brand) are left out on purpose: they are organisations the studio
  has worked for, not identities it designed, and showing them under
  "brand identity work" would claim otherwise.

  Alt text describes what is visible in each file and names no business, the same rule the
  logo page and the project showcase follow. The artwork carries business names, but the repo
  holds no record of which of these marks are client work or whether the client has agreed to
  be named, so the names stay out of the page until the owner confirms them (owner decisions
  D6 and D7, work item W19). When they do, put the wordmark text into the alt text on all
  three pages together, so every visitor gets the same information.
*/
const PORTFOLIO: Array<{ src: string; alt: string; size: number }> = [
  { src: '/images/clients/Client10.webp', size: 500, alt: 'Logo: scales of justice resting on an open hand inside a copper circle on a navy background' },
  { src: '/images/clients/Client13.webp', size: 500, alt: 'Logo: a black geometric emblem of curved lines around a yellow centre above a light sans-serif wordmark' },
  { src: '/images/clients/Client16.webp', size: 500, alt: 'Logo: a seedling topped by a glowing bulb above green fields inside a teal circle' },
  { src: '/images/clients/Client11.webp', size: 500, alt: 'Crest: a white dove over a sunrise and water inside a shield framed by laurel leaves' },
  { src: '/images/clients/Client6.webp', size: 500, alt: 'Logo: a bold slate-blue Z letterform with a water droplet cut into it' },
  { src: '/images/clients/Client17.webp', size: 500, alt: 'Logo: an illustrated map of Africa in red, yellow and green with an aeroplane and a container truck' },
  { src: '/images/clients/Client18.webp', size: 500, alt: 'Logo: a lilac lotus flower under a white arc on a deep green background' },
  { src: '/images/clients/Client2.webp', size: 500, alt: 'Logo: a yellow sun rising over green rolling fields inside a circle' },
  { src: '/images/clients/Client12.webp', size: 500, alt: 'Logo: a green ES monogram inside a circle ringed by the name in heavy black type' },
  { src: '/images/clients/Client8.webp', size: 500, alt: 'Logo: a green frog perched on the roof of a blue house' },
  { src: '/images/logos/Logo31.webp', size: 1024, alt: 'Logo: a white dove carrying an olive branch inside a green heart-shaped ribbon' },
  { src: '/images/logos/Logo28.webp', size: 1024, alt: 'Logo: a gold winged swan above a widely spaced serif wordmark on black' },
];

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: 'How much does a brand identity cost in Pretoria?',
    a: `There are six fixed-price packages: Standard Essentials ${STD_ESS}, Standard Basic ${STD_BASIC} and Standard Extended ${STD_EXT}, then Illustrative Essentials ${ILL_ESS}, Illustrative Basic ${ILL_BASIC} and Illustrative Extended ${ILL_EXT}. Each price covers what that package lists. If you only need a logo, standalone logo design starts at ${LOGO_FROM}. Printing, photography, copywriting and rights-managed stock images are not included in the package prices.`,
  },
  {
    q: 'Which branding agency in Pretoria can do a full brand identity for a startup?',
    a: `WL CreationX can. The ${STARTUP.name} is ${money(STARTUP)} and covers ${STARTUP_CONTENTS}. If you only need the identity and not the website, the brand identity packages on the branding solutions page start with Standard Essentials at ${STD_ESS}.`,
  },
  {
    q: 'What is the difference between a logo and a brand identity?',
    a: 'A logo is one mark. A brand identity is the mark plus the rules and files that make everything else match it: the colour palette with its codes, the typefaces, patterns built from the logo, and the documents your business sends out every day, such as letterheads, email signatures and templates. A logo on its own leaves every supplier to guess the rest.',
  },
  {
    q: 'Do I need a full brand guidelines document?',
    a: `Every package includes a colour palette and a typography guide, which covers what most small businesses need. A full guidelines document, with logo clear-space and minimum sizes, colour and imagery rules and do-and-do-not examples a supplier can follow, is a separate item at ${GUIDELINES}. It earns its price when several people or outside suppliers produce material for you.`,
  },
  {
    q: 'How many rounds of changes are included?',
    a: `The brand identity packages include ${ROUNDS} revision rounds on the concept you choose, against two rounds on standalone design work. On standalone work an additional round is ${EXTRA_ROUND}. If you need more than the ${ROUNDS} in a package, ask and we will quote it.`,
  },
  {
    q: 'Who owns the artwork when the project is finished?',
    a: `${OWNERSHIP}.`,
  },
  {
    q: 'Should we rebrand or refresh our existing logo?',
    a: 'Refresh if customers already recognise you and the problem is that the logo looks dated, reproduces badly or exists only as a low-resolution file. Rebrand if the business itself has changed: a new name, a merger, a different market, or a mark that no longer describes what you do. We will tell you which one we think you need before you pay for either.',
  },
  {
    q: 'Can you print the business cards, letterheads and folders?',
    a: 'Yes. Printing is not part of the package price, but we can arrange it through trade printers and quote it separately once you know the quantities, paper and finish. Every file is checked for print-ready setup before it goes to press.',
  },
  {
    q: 'Do you only work with Pretoria businesses?',
    a: `No. The studio is at ${BUSINESS.address.street}, ${BUSINESS.address.suburb}, and we meet clients in person there. For businesses elsewhere in South Africa, briefs, concept presentations and handover all work by email and video call. On-site work outside Pretoria is by arrangement, with travel costed and agreed with you first.`,
  },
];

const FURTHER_READING = [
  {
    href: '/creative-industry-blog-pretoria/what-a-brand-identity-includes',
    title: 'What a brand identity includes',
    note: 'The full list of parts, what a guidelines document should cover, and when a logo alone is enough.',
  },
  {
    href: '/creative-industry-blog-pretoria/brand-identity-package-cost-south-africa',
    title: 'How much branding costs in South Africa',
    note: 'The six brand identity packages, the corporate identity packs and brand guidelines with prices, what each includes and what is left out.',
  },
  {
    href: '/creative-industry-blog-pretoria/startup-brand-identity-south-africa',
    title: 'What a startup should buy first for its brand',
    note: 'What a new business needs first, what can wait, and what to decide before you ask for a quote.',
  },
  {
    href: '/creative-industry-blog-pretoria/logo-file-formats-explained',
    title: 'Logo file formats explained',
    note: 'SVG, EPS, PDF, PNG and JPG: which file goes to the printer, the signwriter and the web developer.',
  },
  {
    href: '/creative-industry-blog-pretoria/how-to-choose-graphic-design-company-pretoria',
    title: 'How to choose a graphic design company in Pretoria',
    note: 'What to ask before you pay a deposit, and the warning signs in a cheap branding offer.',
  },
  {
    href: '/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026',
    title: 'Graphic design cost in Pretoria',
    note: 'Our actual 2027 rates for logos, corporate identity, print and marketing material.',
  },
];

const link = 'text-[#FFD700] hover:underline';
const h2 = 'text-2xl md:text-3xl font-bold font-syne text-[#FFD700] mb-4';
const para = 'text-sm md:text-base leading-relaxed mb-3';

/* One package card. The title is typed in normal case and shown in capitals by CSS, so crawlers read ordinary text. */
const PackageCard = ({ item }: { item: PriceItem }) => (
  <div className="bg-zinc-900 rounded-lg p-6 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-all">
    <h3 className="text-[#FFD700] text-xl font-bold mb-4 uppercase">{cardTitle(item)}</h3>
    <p className="text-2xl font-bold mb-6">{money(item)}*</p>
    <ul className="space-y-3 text-gray-300">
      {item.includes.map((line) => (
        <li key={line}>✓ {line}</li>
      ))}
    </ul>
  </div>
);

const BrandIdentityPackages = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Service + Offer markup: one Offer per package, figures from pricing.ts. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${PAGE_URL}#service`,
            name: 'Brand identity design',
            serviceType: 'Brand identity design',
            url: PAGE_URL,
            description:
              'Brand identity packages from a Pretoria design studio: logo, colour palette, typography guide, logo-based patterns, stationery and templates, with standard or illustrative logos.',
            provider: { '@id': 'https://wlcreationx.co.za/#business' },
            areaServed: [
              { '@type': 'City', name: 'Pretoria' },
              { '@type': 'City', name: 'Centurion' },
              { '@type': 'Country', name: 'South Africa' },
            ],
            offers: PACKAGES.map((p) => ({
              '@type': 'Offer',
              name: p.name,
              description: p.includes.join('; '),
              price: String(p.amount),
              priceCurrency: 'ZAR',
              url: PAGE_URL,
            })),
          }),
        }}
      />
      {/* FAQPage markup describes only the questions visible on this page. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 uppercase bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] to-[#FFA500]">
          Branding agency in Pretoria
        </h1>
        <p className="text-lg mb-4">
          Six brand identity packages, each a fixed price for a defined list of pieces. The smallest,
          Standard Essentials, is {STD_ESS}.
        </p>
        <p className="text-gray-300 max-w-3xl mx-auto">
          WL CreationX is a branding company in Pretoria, founded in {BUSINESS.foundedYear}. We work from a studio at{' '}
          {BUSINESS.address.street}, {BUSINESS.address.suburb}, and you can see what you are buying
          before you pick up the phone. If all you need is a mark, our{' '}
          <Link href="/logo-design-pretoria" className={link}>
            logo design service
          </Link>{' '}
          covers that. If you need the mark plus the system that makes your business look the same
          on a letterhead, a proposal and a social post, this is the page.
        </p>
        <p className="text-gray-300 max-w-3xl mx-auto mt-4">
          Starting a business? The{' '}
          <Link href="/service-bundles-pretoria" className={link}>
            {STARTUP.name}
          </Link>{' '}
          combines an identity with a basic website. What it contains is{' '}
          <a href="#faq" className={link}>
            listed in the questions at the bottom of this page
          </a>
          .
        </p>
      </div>

      {/* Packages grid. Each card reads its price and its list of what is included from
          pricing.ts (brand-standard-* and brand-illustrative-*), so the cards cannot drift
          from the catalogue. */}
      <h2 className="max-w-7xl mx-auto text-center text-2xl md:text-3xl font-bold font-syne text-[#FFD700] mb-8">
        Brand identity packages and prices
      </h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {PACKAGES.slice(0, 3).map((item) => (
          <PackageCard key={item.id} item={item} />
        ))}
      </div>

      {/* Illustrative packages */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {PACKAGES.slice(3).map((item) => (
          <PackageCard key={item.id} item={item} />
        ))}
      </div>

      {/* Disclaimer. The exclusions are the catalogue notes on these packages. */}
      <div className="max-w-7xl mx-auto text-sm text-gray-400 italic">
        *Prices exclude native files, rights-managed stock photos or illustrations, proofreading,
        copywriting, content generation, printing and photography. The standard packages also exclude
        custom illustration work, which the illustrative packages include.
      </div>

  {/*
    The page ranked for "branding companies in pretoria" on six price cards and
    barely three hundred words — a grid with nothing on it a buyer could use to
    choose. The prose below is not padding: it answers the two questions every
    enquiry about these packages actually asks, which is standard versus
    illustrative, and which of the three tiers. Content that answers the
    decision is what earns the ranking; a longer price list is not.
  */}
  <div className="max-w-4xl mx-auto mt-16 space-y-8 text-gray-300 text-left">
    <section>
      <h2 className="text-2xl font-bold font-syne text-[#FFD700] mb-3">
        Standard or illustrative: which one do you need?
      </h2>
      <p className="text-sm leading-relaxed mb-3">
        Every standard package has an illustrative twin that costs more:
        Standard Essentials is {STD_ESS} and Illustrative Essentials is{' '}
        {ILL_ESS}, and the table further down pairs the other two tiers. A
        standard logo is built from letterforms and geometry: a lettermark, a wordmark, an abstract shape or a simple
        pictorial mark. It reproduces cleanly at any size, survives being
        embroidered onto a golf shirt or etched into signage, and it is what
        most professional services, consultancies and B2B businesses should be
        buying.
      </p>
      <p className="text-sm leading-relaxed">
        An illustrative identity adds custom drawn artwork: a character, a
        detailed scene or a hand-built emblem. It is the right answer when the
        drawing is doing commercial work: on packaging that has to be picked up
        off a shelf, for a food or beverage brand, a school or club with a
        crest, or anywhere the mark itself is the story. If you are choosing it
        because it looks nicer on the pitch document, buy the standard package
        instead and put the difference into printing.
      </p>
    </section>

    <section>
      <h2 className="text-2xl font-bold font-syne text-[#FFD700] mb-3">
        Essentials, Basic or Extended
      </h2>
      <p className="text-sm leading-relaxed mb-3">
        All three tiers include the same core: {CONCEPTS} creative concepts, {ROUNDS}{' '}
        rounds of changes, the final logo package, a colour palette, a
        typography guide, logo-based patterns, letterhead and email signatures.
        That covers the identity itself. Basic and Extended add pieces for
        particular jobs.
      </p>
      <p className="text-sm leading-relaxed">
        Basic adds business cards and social media templates, which matters if
        you meet clients in person or post regularly. Extended adds a folder
        design, a PowerPoint template and a cover page, and it earns its price
        for businesses that pitch. If your team sends proposals or presents to
        boards, a branded deck template stops six people building six different
        looking documents. If none of that describes how you actually trade, the
        cheaper tier is the right one and we will say so.
      </p>
    </section>

    <section>
      <h2 className="text-2xl font-bold font-syne text-[#FFD700] mb-3">
        What happens after you choose
      </h2>
      <p className="text-sm leading-relaxed">
        A 50% deposit books the work into the schedule and the balance is
        due on handover. Concepts are presented as a set for you to choose
        from, not one option to approve, and the {ROUNDS} revision rounds are for
        refining the direction you pick. Everything is designed from scratch
        for you, and we never work from templates. One designer stays on your
        project from brief to handover.
      </p>
    </section>
  </div>

      {/* ── What you receive ─────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto mt-20 text-gray-300 text-left">
        <section aria-labelledby="whats-included">
          <h2 id="whats-included" className={h2}>
            What a brand identity from WL CreationX includes
          </h2>
          <p className={para}>
            A brand identity is the set of decisions and files that make your business look like
            itself wherever it appears. The logo is the visible part; the rest of the kit stops your
            printer, your signwriter and whoever does your social posts from each inventing their
            own version. Here is what the packages hand over, piece by piece.
          </p>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="font-syne font-bold text-white">The logo and its logo package</dt>
              <dd className={para}>
                One final mark, refined from the concept you choose and supplied as the logo
                package. The print setup is checked before anything goes to press.
              </dd>
            </div>
            <div>
              <dt className="font-syne font-bold text-white">Brand colour palette</dt>
              <dd className={para}>
                Your primary and supporting colours, each written down with its codes. Without
                those codes, the same green comes back from three suppliers as three different
                greens.
              </dd>
            </div>
            <div>
              <dt className="font-syne font-bold text-white">Brand typography guide</dt>
              <dd className={para}>
                Which typefaces the brand uses for headings and body text, and how they are set. It
                is the difference between documents that look related and documents that merely
                share a logo.
              </dd>
            </div>
            <div>
              <dt className="font-syne font-bold text-white">{sentenceCase(PATTERNS)} logo-based patterns</dt>
              <dd className={para}>
                Graphic devices built from the shapes in your mark, for backgrounds, the reverse of
                business cards, packaging, wall graphics and social posts. They let the brand show
                up in places where repeating the logo would look heavy-handed.
              </dd>
            </div>
            <div>
              <dt className="font-syne font-bold text-white">Letterhead and email signatures</dt>
              <dd className={para}>
                Both are in every tier. A quotation on a letterhead and one signature across the
                team keep everything you send looking like the same business.
              </dd>
            </div>
            <div>
              <dt className="font-syne font-bold text-white">Business cards and social media templates (Basic and Extended)</dt>
              <dd className={para}>
                Cards for people who meet clients face to face, and templates so your posts share
                one layout, one type style and one colour logic rather than whatever the day&apos;s app
                suggested.
              </dd>
            </div>
            <div>
              <dt className="font-syne font-bold text-white">Folder, PowerPoint template and cover page (Extended)</dt>
              <dd className={para}>
                The pitching kit. A PowerPoint template for your presentations, a cover page for
                proposals and reports, and a folder for printed documents handed over in meetings.
              </dd>
            </div>
            <div>
              <dt className="font-syne font-bold text-white">Custom illustration (Illustrative packages)</dt>
              <dd className={para}>
                The illustrative tiers replace the standard logo with drawn artwork: a character, a
                crest or a detailed emblem, with the same supporting pieces as the matching standard
                tier.
              </dd>
            </div>
          </dl>

          <h3 className="font-syne text-xl font-bold text-white mt-10 mb-4">The packages side by side</h3>
          <div className="relative overflow-x-auto rounded-lg border border-[#FFD700]/20">
            <table className="w-full min-w-[480px] text-sm text-left">
              <caption className="sr-only">Brand identity package comparison</caption>
              <thead className="bg-zinc-900 text-[#FFD700]">
                <tr>
                  <th scope="col" className="p-3 font-syne">Included</th>
                  <th scope="col" className="p-3 font-syne text-center">Essentials</th>
                  <th scope="col" className="p-3 font-syne text-center">Basic</th>
                  <th scope="col" className="p-3 font-syne text-center">Extended</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.feature} className="border-t border-white/10">
                    <th scope="row" className="p-3 font-normal text-gray-300">{row.feature}</th>
                    {row.tiers.map((has, i) => (
                      <td key={i} className="p-3 text-center">
                        {has ? (
                          <span className="text-[#FFD700]">✓<span className="sr-only"> included</span></span>
                        ) : (
                          <span className="text-gray-500">–<span className="sr-only"> not included</span></span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-[#FFD700]/30 bg-zinc-900">
                  <th scope="row" className="p-3 text-white">Price with a standard logo</th>
                  <td className="p-3 text-center text-white">{STD_ESS}</td>
                  <td className="p-3 text-center text-white">{STD_BASIC}</td>
                  <td className="p-3 text-center text-white">{STD_EXT}</td>
                </tr>
                <tr className="border-t border-white/10 bg-zinc-900">
                  <th scope="row" className="p-3 text-white">Price with an illustrative logo</th>
                  <td className="p-3 text-center text-white">{ILL_ESS}</td>
                  <td className="p-3 text-center text-white">{ILL_BASIC}</td>
                  <td className="p-3 text-center text-white">{ILL_EXT}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm leading-relaxed mt-4">
            Read the footnote under the cards before you budget. The package prices cover design
            only: printing, photography, copywriting and proofreading, rights-managed stock images
            and native working files are separate. A full brand guidelines document, with clear-space
            rules, minimum sizes, imagery direction and do-and-do-not examples, is also a separate
            item at {GUIDELINES} on our{' '}
            <Link href="/pricing/graphic-design-pretoria" className={link}>
              graphic design price list
            </Link>
            . Most small businesses are well served by the palette and typography guide in the
            package; the full document pays off once several people or outside suppliers are
            producing material for you.
          </p>
        </section>

        {/* ── Strategy ─────────────────────────────────────────────────── */}
        <section aria-labelledby="positioning" className="mt-16">
          <h2 id="positioning" className={h2}>
            Before anything is drawn: the positioning questions
          </h2>
          <p className={para}>
            A logo designed without a brief is a guess about taste. The useful work happens before
            the first sketch, when we pin down what the identity has to do. These are the questions
            we work through with you at the start of every brand project, in plain language:
          </p>
          <ol className="list-decimal pl-5 space-y-3 text-sm md:text-base leading-relaxed mt-4">
            <li>
              <strong className="text-white">Who buys from you, and who signs off the purchase?</strong>{' '}
              A homeowner choosing a plumber, a procurement committee choosing a supplier and a
              parent choosing a school read a brand very differently.
            </li>
            <li>
              <strong className="text-white">Who else are they considering?</strong> Name the three
              businesses your customer would call if you did not answer the phone. The identity has
              to be told apart from those, not from every business in Pretoria.
            </li>
            <li>
              <strong className="text-white">What should people believe about you at a glance?</strong>{' '}
              Pick two or three words, such as established, careful, quick, affordable, premium or
              local. You cannot be all of them, and the choice drives colour, type and the style of
              the mark.
            </li>
            <li>
              <strong className="text-white">Where will the brand mostly appear?</strong> A logo that
              lives on a WhatsApp profile picture and embroidered shirts needs different handling
              from one that lives on tender documents and a boardroom screen.
            </li>
            <li>
              <strong className="text-white">What must stay?</strong> For an existing business:
              the name, a colour customers already associate with you, a symbol with history.
              Throwing away recognition you have paid for is rarely smart.
            </li>
            <li>
              <strong className="text-white">What are the constraints?</strong> Industry
              conventions, several languages on one sign, a print budget that favours one or two
              colours, or a parent organisation&apos;s rules you have to sit within.
            </li>
            <li>
              <strong className="text-white">Where is the business going?</strong> A name and mark
              that suit one suburb today may need to carry a national business in five years.
            </li>
          </ol>
          <p className={`${para} mt-4`}>
            The answers become the written brief, and the brief is the yardstick for the concepts.
            When you choose between the {CONCEPTS} directions, the question is which one does what
            the brief asks, not only which one you like best on the day.
          </p>
        </section>

        {/* ── Process ──────────────────────────────────────────────────── */}
        <section aria-labelledby="process" className="mt-16">
          <h2 id="process" className={h2}>
            How a brand identity project runs, from enquiry to handover
          </h2>
          <ol className="space-y-5 mt-4">
            {[
              ['Enquiry and quote', 'Tell us about the business and which package you are considering, or ask which one fits. You get a written quote for the package and anything outside it, such as printing or copywriting.'],
              ['Deposit and scheduling', 'A 50% deposit books the work into our schedule.'],
              ['Brief and discovery', 'We work through the positioning questions above, look at your competitors and anything you already have, and write the brief together.'],
              [`${sentenceCase(CONCEPTS)} concepts`, `${sentenceCase(CONCEPTS)} distinct directions are presented as a set, so you compare approaches rather than approve or reject a single idea.`],
              ['Refinement', `You choose one direction and the ${ROUNDS} included revision rounds go into getting it right: proportions, colour, type and detail.`],
              ['Roll-out', 'The approved logo is built into the rest of your tier: palette, typography, patterns, stationery and, depending on the package, templates.'],
              ['Final artwork check', 'The print setup is checked before anything goes to press.'],
              ['Handover', 'You receive the final files with colour codes and fonts documented, and the balance is due on handover.'],
            ].map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex-none w-9 h-9 rounded-full bg-[#FFD700] text-black font-bold font-syne flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-syne font-bold text-white">{title}</h3>
                  <p className="text-sm md:text-base leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Files ────────────────────────────────────────────────────── */}
        <section aria-labelledby="files" className="mt-16">
          <h2 id="files" className={h2}>
            The files you receive
          </h2>
          <p className={para}>
            A brand that only exists as a JPEG attached to an old email is a brand you will pay to
            have redrawn. You receive the final print-ready and web-ready files, with your colour
            codes and fonts documented.
          </p>
          <p className={para}>
            If you have ever been asked by a supplier for &ldquo;the vector&rdquo; and not known
            which file to send, our guide to{' '}
            <Link href="/creative-industry-blog-pretoria/logo-file-formats-explained" className={link}>
              logo file formats
            </Link>{' '}
            explains SVG, EPS, PDF, PNG and JPG and which supplier needs which. {OWNERSHIP}.
          </p>
        </section>

        {/* ── Rebrand vs refresh ───────────────────────────────────────── */}
        <section aria-labelledby="rebrand" className="mt-16">
          <h2 id="rebrand" className={h2}>
            Rebrand or refresh?
          </h2>
          <p className={para}>
            Most established businesses do not need to start again. They need a{' '}
            <strong className="text-white">refresh</strong>: the same name, the same basic idea and
            colours customers already recognise, redrawn so it reproduces cleanly, works small on a
            phone screen and comes with the palette and type rules it never had. If the logo is fine
            and the only problem is that nobody can find a decent file, a vector redraw costs{' '}
            {LOGO_REDRAW} and may be all you need.
          </p>
          <p className={para}>
            A <strong className="text-white">rebrand</strong> is for when the business itself has
            changed: a merger, a new name, a move from residential to commercial work, a name that
            clashes with someone else&apos;s, or a mark that describes what you did ten years ago.
            It starts from the positioning questions with nothing assumed.
          </p>
          <p className={para}>
            Either way, list every place the old identity lives (signage, vehicles, uniforms,
            templates, website, Google Business Profile, tender documents) before launch. Switch
            the digital items at once and replace physical ones as they are reprinted.
          </p>
        </section>

        {/* ── Who it suits ─────────────────────────────────────────────── */}
        <section aria-labelledby="who" className="mt-16">
          <h2 id="who" className={h2}>
            Who these packages suit
          </h2>
          <ul className="space-y-3 text-sm md:text-base leading-relaxed">
            <li>
              <strong className="text-white">Professional services</strong> such as attorneys,
              accountants, engineers and consultancies, where a standard mark and a disciplined
              Extended kit (proposal cover, presentation template, folder) matter more than
              decoration.
            </li>
            <li>
              <strong className="text-white">Businesses that bid for tenders.</strong>{' '}
              A bid goes out under deadline pressure. A cover page and presentation template
              designed for your business save you building one from scratch each time. If the
              profile itself needs designing, our{' '}
              <Link href="/company-profile-design-pretoria" className={link}>
                company profile design
              </Link>{' '}
              is {COMPANY_PROFILE}.
            </li>
            <li>
              <strong className="text-white">Retail and product brands</strong>, where the mark has
              to work on shelves and labels as well as on screens. The illustrative tiers often earn
              their place here, and the identity carries straight into{' '}
              <Link href="/pricing/packaging-design-pretoria" className={link}>
                packaging design
              </Link>
              .
            </li>
            <li>
              <strong className="text-white">Hospitality</strong>: guest houses, restaurants, venues
              and wellness businesses, where signage, menus and social media carry most of the brand.
            </li>
            <li>
              <strong className="text-white">NPOs, schools and associations</strong>, which often
              need a crest or emblem, donor-facing documents and a look volunteers can apply without
              a designer on hand.
            </li>
            <li>
              <strong className="text-white">New businesses</strong>: Standard Essentials gives you
              a complete identity to carry onto a website when you need one, built yourself or
              through our{' '}
              <Link href="/web-design-pretoria" className={link}>
                web design service
              </Link>
              . If you would rather have the identity and a basic website together, the{' '}
              <Link href="/service-bundles-pretoria" className={link}>
                {STARTUP.name}
              </Link>{' '}
              covers both.
            </li>
          </ul>
        </section>
      </div>

      {/* ── Portfolio ──────────────────────────────────────────────────── */}
      <section aria-labelledby="portfolio" className="max-w-6xl mx-auto mt-20">
        <h2 id="portfolio" className={`${h2} text-center`}>
          Sample logo designs
        </h2>
        <p className="text-sm md:text-base text-gray-300 text-center max-w-3xl mx-auto mb-8">
          A selection of sample logo designs. More are in our{' '}
          <Link href="/project-showcase-pretoria" className={link}>
            project showcase
          </Link>
          .
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {PORTFOLIO.map((item) => (
            <figure key={item.src} className="rounded-lg overflow-hidden border border-[#FFD700]/20 bg-zinc-900">
              <Image
                src={item.src}
                alt={item.alt}
                width={item.size}
                height={item.size}
                loading="lazy"
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                className="w-full h-auto"
              />
            </figure>
          ))}
        </div>
        <p className="text-center mt-8">
          <Link
            href="/project-showcase-pretoria"
            className="inline-flex items-center justify-center px-6 py-3 rounded font-semibold border-2 border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all duration-300"
          >
            See the full project showcase
          </Link>
        </p>
      </section>

      <CaseStudies service="branding" heading="Recent brand identity projects" />

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section aria-labelledby="faq" className="max-w-4xl mx-auto mt-20 text-gray-300 text-left">
        <h2 id="faq" className={h2}>
          Brand identity questions we are asked most
        </h2>
        <div className="space-y-6">
          {FAQS.map((f) => (
            <div key={f.q} className="border-b border-white/10 pb-5">
              <h3 className="font-syne font-bold text-white text-lg mb-2">{f.q}</h3>
              <p className="text-sm md:text-base leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="text-sm leading-relaxed mt-6">
          Still deciding? Send us a short description of the business and the package you are
          leaning towards through our{' '}
          <Link href="/get-in-touch-pretoria" className={link}>
            contact page
          </Link>{' '}
          and we will tell you honestly whether a smaller one would do. Names, taglines and
          wording sit outside the package prices and can be quoted through our{' '}
          <Link href="/pricing/copywriting-services-pretoria-johannesburg" className={link}>
            copywriting service
          </Link>
          . The {STARTUP.name} is on our{' '}
          <Link href="/service-bundles-pretoria" className={link}>
            service bundles
          </Link>{' '}
          page.
        </p>
      </section>

      {/* ── Further reading ────────────────────────────────────────────── */}
      <section aria-labelledby="further-reading" className="max-w-4xl mx-auto mt-16 text-left">
        <h2 id="further-reading" className={h2}>
          Further reading
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {FURTHER_READING.map((r) => (
            <li key={r.href} className="rounded-lg border border-[#FFD700]/20 bg-zinc-900 p-5">
              <Link href={r.href} className="font-syne font-bold text-[#FFD700] hover:underline">
                {r.title}
              </Link>
              <p className="text-sm text-gray-300 mt-2 leading-relaxed">{r.note}</p>
            </li>
          ))}
        </ul>
      </section>

  {/*
    This page ranks first for "branding companies in pretoria" and, until now,
    linked out exactly once — to the home page. A page with authority and no
    outbound internal links passes none of it on, so the terms that actually
    pay saw nothing from it. Each link below is descriptive on purpose: the
    anchor text is what tells a crawler what sits at the other end.
  */}
  <div className="max-w-7xl mx-auto mt-10 text-center">
    <p className="text-neutral-400 text-sm">
      Not sure which package fits? Compare our{' '}
      <Link href="/pricing/graphic-design-pretoria" className="text-[#FFD700] hover:underline">
        graphic design prices in Pretoria
      </Link>
      ,{' '}
      <Link href="/pricing/website-design-pretoria" className="text-[#FFD700] hover:underline">
        website design prices in Pretoria
      </Link>
      ,{' '}
      <Link href="/pricing/packaging-design-pretoria" className="text-[#FFD700] hover:underline">
        packaging design prices
      </Link>{' '}
      and{' '}
      <Link href="/company-profile-design-pretoria" className="text-[#FFD700] hover:underline">
        company profile design
      </Link>
      , or see{' '}
      <Link href="/project-showcase-pretoria" className="text-[#FFD700] hover:underline">
        sample logo and packaging designs
      </Link>
      .
    </p>
    <p className="text-neutral-400 text-sm mt-3">
      Everything <Link href="/" className="text-[#FFD700] hover:underline">WL CreationX</Link> offers,
      from design to web, video and photography, is listed on our{' '}
      <Link href="/pricing" className="text-[#FFD700] hover:underline">
        pricing page
      </Link>
      .
    </p>
  </div>
    </div>
  );
};

export default BrandIdentityPackages;
