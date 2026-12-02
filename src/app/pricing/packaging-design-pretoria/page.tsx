import Image from 'next/image';
import Link from 'next/link';
import { FaBox, FaCheck, FaBoxOpen, FaGift, FaTag, FaStickyNote } from 'react-icons/fa';
import type { IconType } from 'react-icons';
import RelatedServices from '@/components/RelatedServices';
import VisitStudio from '@/components/VisitStudio';
import GetInTouchButton from '@/components/GetInTouchButton';
import CaseStudies from '@/components/CaseStudies';
import GetStartedButton from '@/components/GetStartedButton';
import {
  ADDITIONAL_SERVICES,
  FAQS,
  GUIDE_URL,
  OFFERS,
  OTHER_ITEMS,
  OWNERSHIP_SENTENCE,
  PACKAGES,
  PAGE_URL,
  TWO_ROUNDS_SENTENCE,
  type IconKey,
} from './content';

/*
  Server component. Prices, inclusions, the FAQ and the Offer markup come from
  ./content, which reads them from pricing.ts, so this file types no amount.
  The site breadcrumb and its JSON-LD come from the layout, so this page adds none.
*/

const ICONS: Record<IconKey, IconType> = {
  box: FaBox,
  'box-open': FaBoxOpen,
  gift: FaGift,
  'sticky-note': FaStickyNote,
  tag: FaTag,
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Packaging Design in Pretoria',
  serviceType: 'Packaging design',
  description:
    'Label, sleeve, folding carton, pouch, hang tag and range packaging design for producers in Pretoria and across South Africa, set up on the printer\'s dieline with print-ready artwork.',
  url: PAGE_URL,
  provider: { '@id': 'https://wlcreationx.co.za/#business' },
  // In person in Pretoria; delivered digitally everywhere else, so no Gauteng-wide on-site claim.
  areaServed: [
    { '@type': 'City', name: 'Pretoria' },
    { '@type': 'Country', name: 'South Africa' },
  ],
  offers: OFFERS,
};

// Built from the same array as the visible FAQ below, so the schema cannot hold a question the reader cannot see.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

// Captions and alt text name no brand. Until the owner confirms that these are
// real projects and that the brand owners agree to be named (the rule in
// src/data/case-studies.ts), the gallery shows formats, not clients.
const examples = [
  {
    src: '/images/packages/Package1.webp',
    alt: 'Teal takeaway coffee cup with a white lotus logo and a black lid',
    caption: 'Takeaway cup',
  },
  {
    src: '/images/packages/Package2.webp',
    alt: 'Purple stand-up pouch with a window panel showing the biscuits and a short product description',
    caption: 'Stand-up pouch with a window panel',
  },
  {
    src: '/images/packages/Package3.webp',
    alt: 'Perfume bottle and matching white folding carton, both carrying a round teal logo',
    caption: 'Bottle label and matching carton',
  },
  {
    src: '/images/packages/Package4.webp',
    alt: 'White shampoo bottle with a green pump, strawberry imagery and a net quantity line on the label',
    caption: 'Bottle label',
  },
  {
    src: '/images/packages/Package5.webp',
    alt: 'Oil bottle with a maroon wrap-around label and sunflower artwork',
    caption: 'Wrap-around bottle label',
  },
  {
    src: '/images/packages/Package6.webp',
    alt: 'Water bottle with a green and navy sleeve and a logo on a diagonal band',
    caption: 'Bottle sleeve',
  },
];

const deliverables = [
  { title: 'Concepts', text: 'Concept development on your printer\'s dieline, so you judge each direction on the shape of the real pack and not as a flat rectangle.' },
  { title: 'Design to the printer\'s dieline', text: 'Every panel, fold, glue flap and safe zone follows the dieline your printer supplies, so the artwork fits the carton, label or pouch you are actually buying.' },
  { title: 'Print-ready artwork', text: 'Final files built to the printer\'s specification: correct colour mode, bleed, outlined text, and separate layers for the dieline, white ink, varnish or foil where your job uses them.' },
  { title: '3D mockups', text: 'Photorealistic 3D renderings of your packaging from multiple angles are an add-on, priced separately. They suit approvals, investors, retailer presentations and your online shop before the first print run lands.' },
  { title: 'Two rounds of changes', text: `${TWO_ROUNDS_SENTENCE} We make the changes, show you the result and check the details again before anything goes to print.` },
  // The STANDARD_INCLUSIONS ownership line from pricing.ts, word for word.
  { title: 'Final files', text: OWNERSHIP_SENTENCE },
];

const packagingTypes = [
  { title: 'Labels', text: 'Front and back labels for jars, bottles, tubs and tins, on paper or synthetic stock, sized to the container and the label printer\'s roll or sheet layout.' },
  { title: 'Sleeves and wraps', text: 'Wrap-around labels and shrink or stretch sleeves that cover the whole container, where the artwork has to allow for the curve and any distortion when the sleeve shrinks.' },
  { title: 'Folding cartons and boxes', text: 'Retail cartons, tuck-end boxes and gift boxes with artwork across every panel, from the front face to the base and the glue flap.' },
  { title: 'Pouches and bags', text: 'Stand-up and flat pouches for snacks, coffee, spices, pet food and dry goods, including window panels and zip or tear-notch areas.' },
  { title: 'Hang tags and shopping bags', text: 'Swing tags with cut lines and eyelet positions, and carrier bags set up on the bag supplier\'s dieline.' },
  { title: 'Inserts and stickers', text: 'Instruction leaflets, thank-you cards, product information sheets, seals and sticker sheets that sit inside or on the pack.' },
  { title: 'Product ranges', text: 'A master layout with a variant colour and naming system so three, five or fifteen products read as one family on the shelf and the next flavour is quick to add.' },
];

const steps = [
  { title: 'Brief and product facts', text: 'We start with the product, who buys it, where it will be sold and what sits next to it on the shelf. You send the product facts and all the text that goes on the pack. Our packaging checklist lists what to gather.' },
  { title: 'Dieline from your printer', text: 'You get the dieline or exact label size from your printer or packaging supplier. We do not guess dimensions: a label that is two millimetres too wide will wrinkle on the container.' },
  { title: 'Concepts', text: 'We design concepts on the dieline and check the front panel at shelf distance, with room kept for the information you supply.' },
  { title: 'Revisions', text: `You choose a direction and send one consolidated set of changes per round. ${TWO_ROUNDS_SENTENCE}` },
  { title: 'Print-ready artwork', text: 'We build the final artwork for every panel and variant to the printer\'s specification and send the files with a short note of colours, finishes and layers used.' },
  { title: 'Proof check with the printer', text: 'Your printer sends a proof. We check it against the artwork with you, and you sign it off. A printed proof on the real material is the only reliable way to judge colour, so ask for one on any large run.' },
];

const audiences = [
  { title: 'Food and beverage producers', text: 'Sauces, spices, baked goods, snacks, coffee, juice and bottled water, where the label carries a lot of information and still has to sell the product.' },
  { title: 'Cosmetics and personal care', text: 'Skincare, hair care, candles and fragrance, where small containers, curved surfaces and premium finishes make layout and print setup demanding.' },
  { title: 'Small manufacturers', text: 'Cleaning products, hardware, pet products and other goods moving from plain packaging or a home-printed label to something a retailer will stock.' },
  { title: 'Start-ups preparing for retail', text: 'Brands getting ready for markets, farm stalls, independent shops or a first chain-store listing, who need packaging that prints correctly the first time.' },
];

const furtherReading = [
  { href: GUIDE_URL, label: 'Packaging design checklist for South African products' },
  { href: '/creative-industry-blog-pretoria/logo-file-formats-explained', label: 'Logo file formats explained' },
  { href: '/creative-industry-blog-pretoria/what-a-brand-identity-includes', label: 'What a brand identity includes' },
  { href: '/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026', label: 'Graphic design cost in Pretoria: 2027 price guide' },
  { href: '/branding-solutions-pretoria', label: 'Branding solutions in Pretoria' },
  { href: '/pricing/print-design-pretoria', label: 'Print design pricing' },
  { href: '/pricing/product-photography-pretoria', label: 'Product photography pricing' },
];

export default function PackagingDesignPage() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Packaging Design in Pretoria</h1>
        <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
          Labels, sleeves, cartons, pouches and full product ranges, designed on your printer&apos;s dieline and delivered as print-ready artwork.
        </p>
        <p className="text-neutral-400 max-w-3xl mx-auto mt-4 leading-relaxed">
          WL CreationX was founded in 2013 and works from a studio in Waterkloof Glen, Pretoria. A pack has to sell the
          product from a metre away, carry its product information and print correctly on the material your printer
          uses. Our prices are published below.
        </p>
      </div>

      {/* Packages Grid */}
      <h2 className="max-w-7xl mx-auto font-syne text-3xl font-bold text-[#FFD700] text-center mb-8">Packaging Design Prices and Packages</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {PACKAGES.map((pkg) => {
          const Icon = ICONS[pkg.icon];
          return (
            <div key={pkg.name} className="bg-zinc-900 rounded-lg p-8 border border-[#FFD700]/20">
              <div className="flex items-center justify-center mb-6">
                <Icon className="w-8 h-8 text-[#FFD700]" />
              </div>
              <h3 className="text-2xl font-bold text-[#FFD700] text-center mb-4">{pkg.name}</h3>
              <p className="text-3xl font-bold text-center mb-1">{pkg.price}</p>
              <p className="text-sm text-neutral-400 text-center mb-8">{pkg.priceNote}</p>
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" />
                    <span className="text-neutral-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <GetStartedButton
                packageName={pkg.name}
                packagePrice={pkg.buttonPrice}
                service="Packaging design"
              />
            </div>
          );
        })}
      </div>

      {/* Other packaging items */}
      <div className="max-w-7xl mx-auto mb-16">
        <h2 className="font-syne text-2xl font-bold text-[#FFD700] text-center mb-8">Cartons, Stickers and Tags</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OTHER_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div key={item.name} className="bg-zinc-900 rounded-lg p-6 border border-[#FFD700]/20 flex flex-col">
                <div className="mb-3">
                  <Icon className="w-6 h-6 text-[#FFD700]" />
                </div>
                <h3 className="text-xl font-bold text-[#FFD700] mb-2">{item.name}</h3>
                <p className="text-2xl font-bold mb-4">{item.price}</p>
                <ul className="space-y-3 flex-1">
                  {item.includes.map((line) => (
                    <li key={line} className="flex items-start">
                      <FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" />
                      <span className="text-neutral-300">{line}</span>
                    </li>
                  ))}
                </ul>
                <GetStartedButton
                  packageName={item.name}
                  packagePrice={item.buttonPrice}
                  service="Packaging design"
                  label="Enquire"
                  className="mt-6 w-full"
                />
              </div>
            );
          })}
        </div>
        <p className="text-sm text-neutral-400 text-center mt-6 max-w-3xl mx-auto">
          The hang tag and bag price assumes you already have a brand identity. New packaging concepts are covered by the packages above.
        </p>
      </div>

      {/* Additional Services */}
      <div className="max-w-7xl mx-auto mb-16">
        <h2 className="text-2xl font-bold text-[#FFD700] text-center mb-8">Additional Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ADDITIONAL_SERVICES.map((service) => (
            <div key={service.name} className="bg-zinc-900 rounded-lg p-6 border border-[#FFD700]/20 flex flex-col">
              <h3 className="text-xl font-bold text-[#FFD700] mb-2">{service.name}</h3>
              <p className="text-2xl font-bold mb-4">{service.price}</p>
              <p className="text-neutral-300 flex-1">{service.description}</p>
              <GetStartedButton
                packageName={service.name}
                packagePrice={service.buttonPrice}
                service="Packaging design"
                label="Enquire"
                className="mt-4 w-full"
              />
            </div>
          ))}
        </div>
      </div>

      {/* What changes the price */}
      <section className="max-w-4xl mx-auto mb-16" aria-labelledby="price-factors">
        <h2 id="price-factors" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">What Changes the Price</h2>
        <p className="text-neutral-300 leading-relaxed mb-4">
          The prices above cover the design work. Printing is not included, because its cost depends on the run length,
          material and finishes you choose with your printer. What moves the design price is mostly the amount of
          artwork to produce:
        </p>
        <ul className="space-y-3 text-neutral-300 mb-4">
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Number of products.</strong> Each product in a range needs its own finished artwork, even when the design system is shared.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Pack formats.</strong> A label, a carton and a pouch for the same product are three different dielines and three sets of artwork. Extra formats are quoted per format.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Variants.</strong> A new flavour, size or scent on an existing design is an add-on label rather than a new project.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Starting point.</strong> If there is no logo or brand identity yet, that work comes first and is priced separately.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Illustration and photography.</strong> Custom illustration, or a product shoot for imagery on the pack, adds to the price when the design needs it.</span></li>
        </ul>
        <p className="text-neutral-400 leading-relaxed">
          For a wider view of design prices in Pretoria, see our{' '}
          <Link href="/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026" className="text-[#FFD700] underline underline-offset-2 hover:text-white">graphic design cost guide for 2027</Link>.
        </p>
      </section>

      {/* What you get */}
      <section className="max-w-5xl mx-auto mb-16" aria-labelledby="what-you-get">
        <h2 id="what-you-get" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">What You Get</h2>
        <p className="text-neutral-300 leading-relaxed mb-8">
          Whichever package you choose, the work follows the same pattern: design that fits the physical pack, and
          artwork your printer can use without fixing it.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {deliverables.map((d) => (
            <div key={d.title} className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-lg font-bold text-white mb-2 flex items-start">
                <FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" />
                {d.title}
              </h3>
              <p className="text-neutral-300 leading-relaxed">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Packaging types */}
      <section className="max-w-5xl mx-auto mb-16" aria-labelledby="packaging-types">
        <h2 id="packaging-types" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">Packaging We Design</h2>
        <p className="text-neutral-300 leading-relaxed mb-8">
          Each format has its own production rules, so the format decides how we set up the file as much as how it looks.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packagingTypes.map((t) => (
            <div key={t.title} className="rounded-lg border border-[#FFD700]/20 bg-zinc-900 p-6">
              <h3 className="text-lg font-bold text-[#FFD700] mb-2">{t.title}</h3>
              <p className="text-neutral-300 leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Examples */}
      <section className="max-w-6xl mx-auto mb-16" aria-labelledby="packaging-examples">
        <h2 id="packaging-examples" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">Packaging Design Examples</h2>
        <p className="text-neutral-300 leading-relaxed mb-8">
          Six examples of the formats above. On every one, the logo and product name have to read from a distance.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {examples.map((p) => (
            <figure key={p.src} className="rounded-lg overflow-hidden border border-white/10 bg-zinc-900">
              <Image
                src={p.src}
                alt={p.alt}
                width={354}
                height={564}
                loading="lazy"
                sizes="(min-width: 768px) 33vw, 50vw"
                className="w-full h-auto"
              />
              <figcaption className="p-3 text-sm text-neutral-300">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-neutral-300">
          More examples are on our{' '}
          <Link href="/project-showcase-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-white">
            project showcase page
          </Link>
          .
        </p>
      </section>

      {/* Process */}
      <section className="max-w-4xl mx-auto mb-16" aria-labelledby="packaging-process">
        <h2 id="packaging-process" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">How a Packaging Project Runs</h2>
        <p className="text-neutral-300 leading-relaxed mb-8">
          Six steps, from the first conversation to the printer&apos;s proof. Most of the risk in packaging sits in the
          first two and the last one, which is why we spend time on them.
        </p>
        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#FFD700] text-black font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{s.title}</h3>
                <p className="text-neutral-300 leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* File formats */}
      <section className="max-w-4xl mx-auto mb-16" aria-labelledby="print-handover">
        <h2 id="print-handover" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">File Formats and Print Handover</h2>
        <p className="text-neutral-300 leading-relaxed mb-6">
          Printers differ in what they want, so we ask for their specification sheet and build to it. These are the
          standards packaging print files are usually built to:
        </p>
        <ul className="space-y-3 text-neutral-300">
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Print-ready PDF</strong>, usually a PDF/X standard (PDF/X-1a or PDF/X-4, whichever your printer asks for), so fonts, colours and image resolution are locked in.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Print-ready files</strong> with the dieline on its own layer and text outlined.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">CMYK or Pantone colour</strong>: CMYK for full-colour work, named Pantone spot colours where a brand colour must match exactly across runs and printers.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Bleed and safe zones</strong> to the printer&apos;s figures, commonly around 3 mm of bleed, with important text kept clear of cuts and folds.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">The dieline on its own layer</strong>, set as a named spot colour that does not print, with white ink, varnish, foil or embossing on separate layers when used.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Images at full resolution</strong> for the printed size (around 300 ppi), and barcodes placed as vector artwork, never as a screenshot.</span></li>
          <li className="flex items-start"><FaCheck className="text-[#FFD700] mr-2 flex-shrink-0 mt-1" /><span><strong className="text-white">Web-ready files</strong> for your online shop, retailer listings and social media.</span></li>
        </ul>
        <p className="text-neutral-400 leading-relaxed mt-6">
          Not sure what the different file types are for? Our guide to{' '}
          <Link href="/creative-industry-blog-pretoria/logo-file-formats-explained" className="text-[#FFD700] underline underline-offset-2 hover:text-white">logo file formats</Link>{' '}
          explains vector, PDF, PNG and the rest in plain language.
        </p>
      </section>

      {/* Shelf and back panel */}
      <section className="max-w-4xl mx-auto mb-16" aria-labelledby="shelf-back-panel">
        <h2 id="shelf-back-panel" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">Designed for the Shelf and the Back Panel</h2>
        <p className="text-neutral-300 leading-relaxed mb-4">
          A shopper decides in seconds, often from a metre or two away. The front panel has one job: say clearly what the
          product is, which brand it belongs to and which variant it is. We test concepts at real size and at a distance,
          check how the pack looks next to its competitors, and keep variant colours distinct enough that a customer can
          find their flavour without picking up every jar.
        </p>
        <p className="text-neutral-300 leading-relaxed mb-4">
          The back and side panels carry the information you supply, such as ingredients, usage instructions, a barcode
          and space for batch or date codes added later. Planning that space from the first concept avoids the familiar
          problem of a beautiful front and a back panel crammed into unreadable type.
        </p>
        <p className="text-neutral-300 leading-relaxed mb-4">
          What a label has to say depends on what you sell, and we do not advise on labelling rules. Confirm the wording
          with the relevant authority or your own adviser, and we lay out exactly what you approve. If you sell through
          retailers, have the barcode number ready before the artwork is finished.
        </p>
        <p className="text-neutral-300 leading-relaxed">
          Our{' '}
          <Link href={GUIDE_URL} className="text-[#FFD700] underline underline-offset-2 hover:text-white">packaging design checklist for South African products</Link>{' '}
          walks through all of this in detail, from the dieline to the printer&apos;s proof.
        </p>
      </section>

      {/* Common problems */}
      <section className="max-w-4xl mx-auto mb-16" aria-labelledby="common-problems">
        <h2 id="common-problems" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">Packaging Problems Worth Avoiding</h2>
        <p className="text-neutral-300 leading-relaxed mb-6">
          Most packaging problems are expensive because they are found after printing. These are the ones we check for
          on every job:
        </p>
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">A label that does not fit the container</h3>
            <p className="text-neutral-300 leading-relaxed">Designing to a guessed size, or to a different supplier&apos;s jar, leads to wrinkles, gaps and overlaps. Working from the printer&apos;s dieline and the actual container prevents it.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Back panels with no room</h3>
            <p className="text-neutral-300 leading-relaxed">When the information is added at the end, it ends up in tiny type. We place it in the first concept, using the real copy where you have it.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Colours that print differently</h3>
            <p className="text-neutral-300 leading-relaxed">Screen colours rarely match print, and the same ink looks different on kraft, white board or clear film. We set up colour for the actual material and recommend a printed proof.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Barcodes that will not scan</h3>
            <p className="text-neutral-300 leading-relaxed">Barcodes placed too small, in the wrong colour, across a fold or without a clear margin can be rejected at the till. We place them as vector artwork in a safe position.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">A range that drifts</h3>
            <p className="text-neutral-300 leading-relaxed">Products designed one at a time, by different people, rarely look like a family. A master layout and variant system keeps the range consistent as it grows.</p>
          </div>
        </div>
      </section>

      {/* Who it suits */}
      <section className="max-w-5xl mx-auto mb-16" aria-labelledby="who-it-suits">
        <h2 id="who-it-suits" className="font-syne text-3xl font-bold text-[#FFD700] mb-4">Who Our Packaging Design Suits</h2>
        <p className="text-neutral-300 leading-relaxed mb-8">
          Our packaging service is built for producers who make the product themselves and need
          packaging that looks the part and prints without surprises.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {audiences.map((a) => (
            <div key={a.title} className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-lg font-bold text-white mb-2">{a.title}</h3>
              <p className="text-neutral-300 leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
        <p className="text-neutral-300 leading-relaxed mt-6">
          No logo or brand identity yet? Start with our{' '}
          <Link href="/branding-solutions-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-white">branding solutions</Link>{' '}
          and read{' '}
          <Link href="/creative-industry-blog-pretoria/what-a-brand-identity-includes" className="text-[#FFD700] underline underline-offset-2 hover:text-white">what a brand identity includes</Link>
          , so the packaging is built on a system rather than a one-off design.
        </p>
      </section>

      <CaseStudies service="packaging" heading="Recent packaging projects" />

      {/* FAQ Section */}
      <section className="py-20 bg-neutral-800 -mx-4 sm:-mx-6 lg:-mx-8 px-4" aria-labelledby="packaging-faq">
        <div className="max-w-4xl mx-auto">
          <h2 id="packaging-faq" className="font-syne text-3xl font-bold text-white text-center mb-12">
            Packaging Design: Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {FAQS.map((faq) => (
              <div key={faq.q} className="bg-neutral-900 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-3">{faq.q}</h3>
                <p className="text-neutral-300 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Further reading */}
      <section className="max-w-4xl mx-auto py-16" aria-labelledby="further-reading">
        <h2 id="further-reading" className="font-syne text-2xl font-bold text-[#FFD700] mb-6">Further Reading</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {furtherReading.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="text-neutral-200 hover:text-[#FFD700] underline underline-offset-4">
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Related Services */}
      <RelatedServices
        currentService="Packaging Design"
        services={[
          {
            title: 'Print Design',
            description: 'Flyers, posters, brochures, pull-up banners and menus, with print-ready files.',
            href: '/pricing/print-design-pretoria',
            anchor: 'View Print Design Services'
          },
          {
            title: 'Product Photography',
            description: 'Photographs of your finished packaging for online shops and listings.',
            href: '/pricing/product-photography-pretoria',
            anchor: 'View Product Photography'
          },
          {
            title: 'Graphic Design',
            description: 'Logo design in 2, 4 or 6 concepts, and design packages that bundle a logo with stationery and a social media kit.',
            href: '/pricing/graphic-design-pretoria',
            anchor: 'View Graphic Design Services'
          },
          {
            title: 'Marketing Materials',
            description: 'Business cards, letterheads, brochures and presentation templates in three published packages.',
            href: '/pricing/marketing-materials-pretoria',
            anchor: 'View Marketing Materials'
          }
        ]}
      />

      {/* Where the studio is. The map is a card until the visitor asks for it, so Google's frame never
          costs this page its load time. */}
      <section className="max-w-4xl mx-auto py-12">
        <VisitStudio variant="compact" />
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Packaging?
          </h2>
          <p className="text-xl text-neutral-300 mb-8">
            Send us the product, the printer&apos;s dieline if you have it, and where you plan to sell. We will reply with a quote.
          </p>
          <GetInTouchButton variant="primary" text="Start Your Project" className="text-lg" />
        </div>
      </section>
      {/* Contextual link to homepage with varied phrasing */}
      <div className="max-w-4xl mx-auto px-4 text-center mt-6">
        <p className="text-neutral-400 text-sm">
          Learn more about our <Link href="/" className="text-[#FFD700] underline underline-offset-2 hover:text-white">graphic design company Pretoria</Link> on the homepage.
        </p>
      </div>
    </div>
  );
}
