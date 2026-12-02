import Image from 'next/image';
import Link from 'next/link';
import GetStartedButton from '@/components/GetStartedButton';
import CaseStudies from '@/components/CaseStudies';
import VisitStudio from '@/components/VisitStudio';
import { BUSINESS } from '@/data/business';
import { findPriceItem, STANDARD_INCLUSIONS, type PriceItem } from '@/data/pricing';

/**
 * The logo page, and why it exists.
 *
 * An audit of the studio's Search Console data found one commercial keyword
 * within reach: "logo design pretoria", already at position 15 with no page
 * to point at it. It is also the only term on the list where agency pages beat
 * directories: "graphic design pretoria" returns job boards, "graphic design
 * agency" returns review directories, and "branding companies in pretoria"
 * returns signage and golf shirts. This is the one worth a page.
 *
 * Everything here is checkable: the prices, what each option includes, the two
 * rounds of changes and the one ownership sentence are read from
 * src/data/pricing.ts, so the page and the quote agent cannot drift apart. The
 * FAQ answers match the visible copy, so the FAQPage markup describes what a
 * reader can see. No superlatives, no award claims, no rating markup: this
 * domain has one manual action behind it and nothing here is worth a second.
 *
 * What the page says is delivered is limited to the catalogue: unique concepts,
 * one final logo, print-ready files, two rounds of changes, brand colours, codes
 * and fonts documented, one designer, and the ownership sentence. It does not
 * promise logo layouts, colour versions or a list of file formats, because the
 * owner has not yet decided that wording. The format table below only explains
 * what each format is for.
 *
 * This is a server component on purpose. The page needs no state of its own
 * (the enquiry button is its own client component), and as a server component
 * it can read pricing.ts without shipping the whole price list to the browser.
 * Every section renders as plain markup, with no entrance animations, so the
 * copy is in the server-rendered HTML.
 *
 * Coverage wording follows the studio rule: in person at the Pretoria studio,
 * remote everywhere else, on-site work elsewhere by arrangement with travel
 * costed and agreed first. Never state a travel figure here.
 */

const PAGE_URL = 'https://wlcreationx.co.za/logo-design-pretoria';
const GUIDE_FORMATS = '/creative-industry-blog-pretoria/logo-file-formats-explained';
const GUIDE_COST = '/creative-industry-blog-pretoria/how-much-does-a-logo-cost-south-africa-2026';

/** One catalogue item with its amount checked, and the amount written as this page writes it: R2,080. */
function catalogue(id: string): { item: PriceItem; amount: number; price: string } {
  const item = findPriceItem(id);
  if (!item || item.amount === null) {
    throw new Error(`logo-design-pretoria: price item "${id}" is missing from pricing.ts`);
  }
  return { item, amount: item.amount, price: `R${item.amount.toLocaleString('en-US')}` };
}

const REDRAW = catalogue('logo-redraw');
const TWO = catalogue('logo-2');
const FOUR = catalogue('logo-4');
const SIX = catalogue('logo-6');
const EXTRA_ROUND = catalogue('extra-revision');

/** The STANDARD_INCLUSIONS ownership sentence, word for word. It is the only ownership wording this site may use. */
const OWNERSHIP = STANDARD_INCLUSIONS.find((line) => line.startsWith('You own the artwork'));
if (!OWNERSHIP) {
  throw new Error('logo-design-pretoria: the ownership line is missing from STANDARD_INCLUSIONS');
}

/** The catalogue's one-designer standard, word for word, found by how it starts so a reorder cannot swap it. */
const ONE_DESIGNER = STANDARD_INCLUSIONS.find((line) => line.startsWith('One designer stays'));
if (!ONE_DESIGNER) {
  throw new Error('logo-design-pretoria: the one-designer line is missing from STANDARD_INCLUSIONS');
}

// The price, the amount and the list of what is included all come from the catalogue
// (ids logo-redraw, logo-2, logo-4, logo-6). Only the card name and "for whom" line are written here.
const TIERS = [
  {
    id: 'logo-redraw',
    name: 'Logo Redraw',
    source: REDRAW,
    forWhom: 'You already have a logo, but only as a JPEG or a photo of a sign.',
    popular: false,
  },
  {
    id: 'logo-2',
    name: '2 Concepts',
    source: TWO,
    forWhom: 'You know roughly what you want and would rather not wade through options.',
    popular: false,
  },
  {
    id: 'logo-4',
    name: '4 Concepts',
    source: FOUR,
    forWhom: 'Enough range to compare directions without decision fatigue. Our suggestion for most businesses.',
    popular: true,
  },
  {
    id: 'logo-6',
    name: '6 Concepts',
    source: SIX,
    forWhom: 'A committee has to agree, or the brand direction is genuinely open.',
    popular: false,
  },
];

// Every item below is catalogue wording (the includes of logo-2, logo-4 and logo-6, and
// STANDARD_INCLUSIONS). Nothing here promises a layout, a colour version or a file format.
const DELIVERABLES = [
  {
    title: 'Original concepts',
    text: 'The number you chose: two, four or six. Each concept is designed from scratch for you, never from a template, and is a different idea from the others.',
  },
  {
    title: 'Two rounds of changes',
    text: `Once you pick a direction, the quoted price covers the changes. If you need another, an additional round is ${EXTRA_ROUND.price}.`,
  },
  {
    title: 'One final logo',
    text: 'The concept you choose is refined into one final logo, supplied as print-ready files. The print setup is checked before anything goes to press.',
  },
  {
    title: 'Colours and fonts written down',
    text: 'Your brand colours, their codes and your fonts are documented with the handover, so the next printer, signwriter or web developer can match them instead of guessing from a screenshot.',
  },
  {
    title: 'Files and ownership',
    text: `${OWNERSHIP}.`,
  },
  {
    title: 'One designer throughout',
    text: 'One designer stays on your project from brief to handover. The person who takes your brief draws the concepts, makes the revisions and prepares the final files.',
  },
];

const FORMATS = [
  {
    format: 'EPS',
    kind: 'Vector',
    use: 'Signwriters, vinyl cutters, embroidery digitisers and promotional-goods suppliers who ask for "a vector file".',
  },
  {
    format: 'PDF',
    kind: 'Vector',
    use: 'Printers. It opens on any computer, can hold vector artwork that stays sharp at any size, and is a safe file to email to a supplier.',
  },
  {
    format: 'SVG',
    kind: 'Vector for screens',
    use: 'Websites and web apps. It stays crisp on any screen and is usually smaller than a PNG.',
  },
  {
    format: 'PNG',
    kind: 'Raster, transparent background',
    use: 'Word and PowerPoint documents, email signatures, social media and anywhere the logo sits on top of a photo or colour.',
  },
  {
    format: 'JPG',
    kind: 'Raster, solid background',
    use: 'Online forms, directory listings and marketplaces that refuse other formats. Never the file to send to a signwriter.',
  },
];

const PROCESS = [
  {
    title: 'The brief',
    text: 'We ask what the business does, who it sells to, what the name means, and which logos you like and dislike. The dislikes are usually more useful. We also ask where the logo will be used most: a bakkie door, a website, embroidered shirts and a product label all pull a design in different directions. We can take the brief by phone or at the studio.',
  },
  {
    title: 'Research',
    text: 'Before drawing anything we look at the logos your competitors use, so yours does not end up resembling the one across the road, and at the practical limits. A logo that will be stitched onto golf shirts needs bolder shapes and fewer fine details than one that only ever appears on a screen.',
  },
  {
    title: 'Concepts',
    text: 'You receive your chosen number of unique concepts to choose from.',
  },
  {
    title: 'Feedback and revisions',
    text: 'Pick a direction and tell us what works and what does not. It helps to gather everyone’s comments into one message and to describe the problem ("it feels too formal") rather than the fix ("make it blue").',
  },
  {
    title: 'Final artwork and handover',
    text: 'We build the final files and check the print setup before release, with your colour codes and fonts noted.',
  },
];

// Images are from the studio portfolio (public/images/logos). Alt text describes what is
// visible in each file and names no business. The artwork carries business names, but the
// repo holds no record of which of these logos are client work or whether the client has
// agreed to be named, so the names stay out of the page until the owner confirms (work item W19).
const PORTFOLIO = [
  { n: 1, alt: 'Logo: a navy letter Z with a blue water droplet at its base' },
  { n: 2, alt: 'Logo: a yellow lemon slice inside a navy circle with a single leaf' },
  { n: 3, alt: 'Logo: a black city skyline set against an orange sun' },
  { n: 4, alt: 'Logo: a woman’s profile with flowing patterned hair inside a navy circle' },
  { n: 5, alt: 'Logo: a line drawing of a bull standing in front of a rust-red sun' },
  { n: 6, alt: 'Logo: a green frog peering over the roof of a blue house' },
  { n: 7, alt: 'Logo: a thatched rondavel with a solar-panel roof beneath a rising sun' },
  { n: 8, alt: 'Logo: a navy elephant head surrounded by orange cardboard boxes' },
  { n: 9, alt: 'Logo: a geometric face built from bold blocks of red, orange and teal' },
  { n: 10, alt: 'Logo: two patterned masks inside a multicoloured circle' },
  { n: 11, alt: 'Logo: a simple orange sun setting over horizontal lines' },
  { n: 13, alt: 'Logo: a golden sun with leaf and wave shapes on a dark navy background' },
  { n: 14, alt: 'Logo: a farmhouse, hills and birds inside a navy circle above ploughed rows' },
  { n: 15, alt: 'Logo: two hands holding a woven nest in front of a gold sun' },
  { n: 19, alt: 'Logo: a white lotus flower inside a circle on a teal background' },
];

const LOGO_TYPES = [
  {
    name: 'Wordmark',
    text: 'The business name set in distinctive lettering, with no symbol. Works best for short, unusual names that are easy to read. A long name makes for a wide, small logo.',
  },
  {
    name: 'Lettermark',
    text: 'Initials or a monogram. Useful when the full name is long or already shortened in conversation, which is common with professional firms. It takes longer for people to connect the letters with the business.',
  },
  {
    name: 'Pictorial mark',
    text: 'A recognisable picture: an animal, a tool, a building. Strongest when the picture connects to the name or the trade, such as an elephant for a business whose name means elephant in isiZulu.',
  },
  {
    name: 'Abstract mark',
    text: 'A shape that does not depict anything literal. Flexible and easy to keep unique, but the meaning has to be built up over time, so it usually travels with the name at first.',
  },
  {
    name: 'Combination mark',
    text: 'A symbol and the name together. The most common choice for a new business, because the name does the explaining while the symbol becomes familiar. Most of the work shown above is this type.',
  },
  {
    name: 'Emblem',
    text: 'The name enclosed in a badge, seal or crest. Suits schools, clubs, breweries and anything with a sense of tradition. Fine detail and small type make it harder to read at small sizes.',
  },
  {
    name: 'Illustrative logo',
    text: 'A drawn illustration such as a character, mascot or detailed scene. It involves custom illustration work, so it is priced differently from the concept tiers above. It also needs a simplified version for small uses.',
  },
];

const FAQS = [
  {
    q: 'How much does a logo cost in Pretoria?',
    a: `Ours are ${REDRAW.price} to redraw an existing logo as vector artwork, ${TWO.price} for two original concepts, ${FOUR.price} for four and ${SIX.price} for six. The price is set by how many concepts you want to choose from, not by how long it takes us. Two rounds of changes are built into the quoted price.`,
  },
  {
    q: 'Are you a logo design company or a freelance logo designer?',
    // The studio's own facts only: the address from business.ts and the catalogue's one-designer standard.
    a: `WL CreationX is a design studio at ${BUSINESS.address.street}, ${BUSINESS.address.suburb}, ${BUSINESS.address.city}, founded in ${BUSINESS.foundedYear}. ${ONE_DESIGNER}.`,
  },
  {
    q: 'How many concepts should I ask for?',
    a: 'We suggest four for most businesses. Two is enough when you already know the direction; six is worth it when several people have to agree or the brand could genuinely go more than one way. More concepts is not the same as a better logo: past about six, choosing tends to get harder, not easier.',
  },
  {
    q: 'How long does a logo take?',
    a: 'We do not publish a standard timeline. The schedule is confirmed when the 50% deposit books the job. From there, how long a logo takes depends on how many concepts you chose and how quickly your comments come back, because each round of changes starts when your feedback reaches us.',
  },
  {
    q: 'What files do I get?',
    a: `${OWNERSHIP}.`,
  },
  {
    q: 'Which file does a printer, signwriter or embroiderer ask for?',
    a: 'Printers usually ask for a PDF. Signwriters and vinyl cutters want a vector file, such as an EPS or a PDF with the artwork kept as shapes. Embroiderers also want a vector file, which they convert into a stitch file themselves. For anything on a screen, SVG or PNG works. If you are unsure what a supplier needs, ask them. Our guide to logo file formats explains each one.',
  },
  {
    q: 'What happens if I do not like any of the concepts?',
    a: 'Tell us early rather than politely. If the whole direction is wrong we would rather hear it at concept stage than after the final files are built. We will talk through what missed and agree the next step with you.',
  },
  {
    q: 'Can you fix a logo I already have?',
    a: 'Yes. The Logo Redraw rebuilds your existing logo as clean vector artwork from whatever you have: a low-resolution JPEG, a screenshot or a photo of a sign. It also suits logos made with online tools or AI image generators that only exist as a small picture file.',
  },
  {
    q: 'Can I register the logo as a trade mark?',
    a: 'In South Africa trade marks are registered through the Companies and Intellectual Property Commission (CIPC). We are designers, not attorneys, so for a search and an application, speak to a trade mark attorney.',
  },
  {
    q: 'Do you design the rest of the brand as well?',
    a: 'Yes. A logo on its own is rarely the whole job: business cards, letterheads, email signatures and social templates usually follow. Those are priced separately so you are never paying for something you did not ask for.',
  },
  {
    q: 'Can we meet in person?',
    a: `Yes. The studio is at ${BUSINESS.address.street}, ${BUSINESS.address.suburb}, and briefings and artwork reviews happen there. Book a time by phone or email first. If your business is outside Pretoria, we work with you remotely.`,
  },
];

const FURTHER_READING = [
  {
    href: GUIDE_COST,
    title: 'How much does a logo cost in South Africa?',
    text: 'Our 2027 logo prices, what changes the cost, and the questions to ask before you pay.',
  },
  {
    href: GUIDE_FORMATS,
    title: 'Logo file formats explained',
    text: 'EPS, PDF, SVG, PNG, JPG and WebP: what each one is and which to send for print, web, signage and embroidery.',
  },
  {
    href: '/creative-industry-blog-pretoria/how-to-write-a-logo-design-brief',
    title: 'How to write a logo design brief',
    text: 'The questions to answer, and what to send, before a designer starts.',
  },
  {
    href: '/creative-industry-blog-pretoria/what-a-brand-identity-includes',
    title: 'What a brand identity includes',
    text: 'Where the logo stops and the rest of the identity begins.',
  },
  {
    href: '/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026',
    title: 'How much graphic design costs in Pretoria',
    text: 'Our 2027 prices for logos, identities, print and more, and what drives the cost.',
  },
  {
    href: '/creative-industry-blog-pretoria/how-to-choose-graphic-design-company-pretoria',
    title: 'How to choose a graphic design company in Pretoria',
    text: 'The questions to ask before you pay a deposit.',
  },
  {
    href: '/creative-industry-blog-pretoria/packaging-design-checklist-south-africa',
    title: 'Packaging design checklist for South Africa',
    text: 'For when the logo is about to go onto a product.',
  },
];

const linkClass = 'text-[#FFD700] hover:underline';

export default function LogoDesignPretoriaPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* FAQPage markup describes only questions visible on this page. */}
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
      {/* Service markup: the offers are the four visible price cards. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Logo design',
            serviceType: 'Logo design',
            url: PAGE_URL,
            // In person at the Pretoria studio (Centurion counts as Pretoria); remote everywhere else in South Africa.
            areaServed: [
              { '@type': 'City', name: 'Pretoria' },
              { '@type': 'City', name: 'Centurion' },
              { '@type': 'Country', name: 'South Africa' },
            ],
            provider: { '@id': 'https://wlcreationx.co.za/#business' },
            offers: TIERS.map((t) => ({
              '@type': 'Offer',
              name: `Logo design: ${t.name}`,
              price: t.source.amount,
              priceCurrency: 'ZAR',
              url: PAGE_URL,
            })),
          }),
        }}
      />

      <section className="mx-auto max-w-4xl px-4 pt-28 pb-12">
        <h1 className="font-syne text-4xl md:text-5xl font-bold mb-6 text-[#FFD700]">
          Logo Design in Pretoria
        </h1>
        <p className="text-lg text-neutral-300 mb-4">
          WL CreationX is a logo design company, founded in {BUSINESS.foundedYear}. We draw logos at our studio in{' '}
          {BUSINESS.address.suburb}, {BUSINESS.address.city}. A redraw of a logo you already have is{' '}
          {REDRAW.price}. Two original concepts are {TWO.price}, four are {FOUR.price} and six are{' '}
          {SIX.price}. The prices are below rather than behind a form.
        </p>
        <p className="text-neutral-400">
          Two rounds of changes are built into the quoted price, and every option comes with
          print-ready files.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-syne text-2xl font-bold mb-8 text-[#FFD700]">What a logo costs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col rounded-lg bg-zinc-900 p-6 ${
                tier.popular ? 'border-2 border-[#FFD700]' : 'border border-[#FFD700]/20'
              }`}
            >
              {tier.popular && (
                <span className="mb-3 self-start rounded-full bg-[#FFD700] px-3 py-1 text-xs font-bold text-black">
                  Recommended
                </span>
              )}
              <h3 className="text-xl font-bold text-[#FFD700]">{tier.name}</h3>
              <p className="mt-1 text-3xl font-bold">{tier.source.price}</p>
              <p className="mt-3 text-sm text-neutral-400">{tier.forWhom}</p>
              <ul className="mt-4 mb-6 space-y-2 text-sm text-neutral-300">
                {tier.source.item.includes.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <div className="mt-auto">
                <GetStartedButton
                  packageName={tier.name}
                  packagePrice={tier.source.price}
                  service="Logo design"
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-400">
          A 50% deposit books the job and the balance is due on handover. For everything else
          we design, see our{' '}
          <Link href="/pricing/graphic-design-pretoria" className={linkClass}>
            graphic design prices
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="font-syne text-2xl font-bold mb-4 text-[#FFD700]">What you get</h2>
        <p className="text-neutral-300 mb-8">
          Every option except the redraw follows the same pattern: you choose from a set of original
          concepts, we refine the one you pick, and you leave with one finished logo and print-ready
          files. In detail:
        </p>
        <dl className="space-y-6">
          {DELIVERABLES.map((d) => (
            <div key={d.title} className="border-l-2 border-[#FFD700]/40 pl-4">
              <dt className="font-bold text-white mb-1">{d.title}</dt>
              <dd className="text-neutral-300">{d.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-neutral-400">
          The Logo Redraw is simpler: no new concepts, just your existing logo rebuilt accurately as
          vector artwork from whatever you have, such as a blurry JPEG, a screenshot or a photo of
          your shopfront sign, and supplied as one final logo with print-ready files.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="font-syne text-2xl font-bold mb-4 text-[#FFD700]">
          What each file format is for
        </h2>
        <p className="text-neutral-300 mb-6">
          Vector files are drawn with mathematical paths, so they can be enlarged to a billboard
          without losing sharpness. Raster files are made of pixels and only look right at the size
          they were saved. Printers and signwriters usually ask for the first, and websites and
          email signatures usually use the second.
        </p>
        <div className="relative overflow-x-auto rounded-lg border border-[#FFD700]/20">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900 text-[#FFD700]">
              <tr>
                <th scope="col" className="px-4 py-3 font-bold">Format</th>
                <th scope="col" className="px-4 py-3 font-bold">Type</th>
                <th scope="col" className="px-4 py-3 font-bold">Usually used for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-neutral-300">
              {FORMATS.map((f) => (
                <tr key={f.format} className="align-top">
                  <th scope="row" className="px-4 py-3 font-bold text-white">{f.format}</th>
                  <td className="px-4 py-3">{f.kind}</td>
                  <td className="px-4 py-3">{f.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-neutral-300">
          A simple rule: when a supplier asks for &ldquo;a vector&rdquo;, they mean a PDF or EPS
          with the artwork kept as shapes. When the logo is going on a screen, SVG or PNG is the
          usual choice. Print work uses CMYK and screen work uses RGB, so colours come out as close
          as each medium allows. Our guide,{' '}
          <Link href={GUIDE_FORMATS} className={linkClass}>
            logo file formats explained
          </Link>
          , goes through each format, colour modes and Pantone, and what to check at handover.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="font-syne text-2xl font-bold mb-6 text-[#FFD700]">How the work runs</h2>
        <ol className="space-y-5 text-neutral-300">
          {PROCESS.map((step, i) => (
            <li key={step.title}>
              <strong className="text-white">
                {i + 1}. {step.title}.
              </strong>{' '}
              {step.text}
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16" aria-labelledby="logo-outside-pretoria">
        <h2 id="logo-outside-pretoria" className="font-syne text-2xl font-bold mb-4 text-[#FFD700]">
          Logo design for businesses outside Pretoria
        </h2>
        <p className="text-neutral-300 mb-4">
          We meet clients in person at the studio in {BUSINESS.address.suburb}, {BUSINESS.address.city}.
          If your business is anywhere else in South Africa, logo design works remotely: briefs,
          concept presentations and handover all happen by email and video call, and the final files
          are sent online.
        </p>
        <p className="text-neutral-300">
          On-site work outside Pretoria is possible by arrangement, with travel costed and agreed with
          you first. For what logo design costs across the country, read our guide to{' '}
          <Link href={GUIDE_COST} className={linkClass}>
            logo prices in South Africa
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16" aria-labelledby="logo-portfolio">
        <h2 id="logo-portfolio" className="font-syne text-2xl font-bold mb-4 text-[#FFD700]">
          Sample logo designs
        </h2>
        <p className="text-neutral-300 mb-8 max-w-4xl">
          A selection of sample logo designs. Notice how many pair a simple symbol with the name: that
          combination holds up best when the logo has to shrink onto a business card or a phone
          screen.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PORTFOLIO.map((p) => (
            <figure key={p.n} className="overflow-hidden rounded-lg bg-zinc-900">
              <Image
                src={`/images/logos/Logo${p.n}.webp`}
                alt={p.alt}
                width={1024}
                height={1024}
                loading="lazy"
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full"
              />
            </figure>
          ))}
        </div>
        <p className="mt-6 text-neutral-400">
          There is more in the{' '}
          <Link href="/project-showcase-pretoria" className={linkClass}>
            full project showcase
          </Link>
          , including packaging work.
        </p>
      </section>

      <CaseStudies service="logo" heading="Recent logo projects" />

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="font-syne text-2xl font-bold mb-4 text-[#FFD700]">Types of logo</h2>
        <p className="text-neutral-300 mb-6">
          You do not need to choose a type before the brief. Recommending one is part of the job,
          but it helps to know the options, because each solves a different problem.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LOGO_TYPES.map((t) => (
            <div key={t.name} className="rounded-lg border border-[#FFD700]/20 bg-zinc-900 p-5">
              <h3 className="font-bold text-[#FFD700] mb-2">{t.name}</h3>
              <p className="text-sm text-neutral-300">{t.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-neutral-400">
          Illustrative logos and identities are priced on our{' '}
          <Link href="/branding-solutions-pretoria" className={linkClass}>
            branding packages page
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="font-syne text-2xl font-bold mb-4 text-[#FFD700]">
          Why not use a template or an AI logo generator?
        </h2>
        <p className="text-neutral-300 mb-6">
          Template sites and AI image generators will produce something that looks like a logo in
          minutes, and for a market stall or an idea you are still testing that may be enough. The
          trouble starts when the name goes onto vehicles, signage, uniforms and packaging, because
          changing it then costs far more than the logo did. Three practical problems come up again
          and again.
        </p>
        <div className="space-y-5 text-neutral-300">
          <p>
            <strong className="text-white">The licence may limit what you can do.</strong> Template
            logos are usually sold to many buyers under a licence, and some licences rule out
            exclusive use or trade mark registration, so read the terms before you print. What you
            may do with an AI generator&rsquo;s output depends on that tool&rsquo;s terms.
          </p>
          <p>
            <strong className="text-white">It may not be unique.</strong> A template is, by
            definition, available to the next buyer. Generators lean on the most common visual
            patterns, so similar marks turn up for similar businesses. If a competitor in the same
            town has the same lion head, it helps neither of you.
          </p>
          <p>
            <strong className="text-white">It usually is not usable artwork.</strong> AI image
            generators produce pixel images at a fixed size, often with misspelt or warped
            lettering. They cannot be enlarged for a sign, cut in vinyl or stitched without being
            redrawn as vectors first. If you already have one you are attached to, that is exactly
            what the Logo Redraw is for.
          </p>
        </div>
        <p className="mt-6 text-sm text-neutral-500">
          This is general information, not legal advice. For trade mark questions, speak to a trade
          mark attorney.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="font-syne text-2xl font-bold mb-6 text-[#FFD700]">
          Questions we get asked about logo design
        </h2>
        <div className="space-y-6">
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="font-bold text-white mb-2">{f.q}</h3>
              <p className="text-neutral-300">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="font-syne text-2xl font-bold mb-6 text-[#FFD700]">Further reading</h2>
        <ul className="space-y-4">
          {FURTHER_READING.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className={`${linkClass} font-bold`}>
                {r.title}
              </Link>
              <span className="block text-sm text-neutral-400">{r.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Where the studio is. The map is a card until the visitor asks for it, so Google's frame never
          costs this page its load time. */}
      <section className="mx-auto max-w-4xl px-4 pb-16">
        <VisitStudio variant="compact" />
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-24">
        <p className="text-neutral-400">
          A logo is usually the first piece of a larger job. When you are ready, we also do{' '}
          <Link href="/branding-solutions-pretoria" className={linkClass}>
            full brand identity
          </Link>{' '}
          and{' '}
          <Link href="/pricing/packaging-design-pretoria" className={linkClass}>
            packaging design
          </Link>
          , and the rest of our design work is on the{' '}
          <Link href="/pricing/graphic-design-pretoria" className={linkClass}>
            graphic design prices
          </Link>{' '}
          page. You can also see{' '}
          <Link href="/project-showcase-pretoria" className={linkClass}>
            work from our Pretoria studio
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
