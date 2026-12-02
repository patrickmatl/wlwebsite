import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand } from '@/data/faqs/catalogue';

/** "5", read from the catalogue line "up to 5 gift items" so the description cannot drift. */
const GIFT_ITEMS = includedFigure('corporate-gift-artwork', /up to (\d+) gift items/i);

/**
 * Corporate gift and merchandise ARTWORK, Pretoria. We design the artwork and
 * prepare print-ready files and mockups. We do not supply or print the
 * gifts or garments: suppliers produce them. Prices come from the catalogue
 * (merch-artwork, corporate-gift-artwork, hangtag-bag) through the rand
 * helpers, so none is typed here. In person at the studio, remote elsewhere.
 * Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Merchandise and corporate gift artwork',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'corporate-gift-and-merchandise-artwork-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'Corporate gift and merchandise artwork in Pretoria',
  metaTitle: 'Corporate Gift & Merchandise Artwork Pretoria | WL CreationX',
  metaDescription:
    `Artwork for branded merchandise and corporate gifts in Pretoria: T-shirt and merch artwork at ${rand('merch-artwork')}, gift artwork for up to ${GIFT_ITEMS} items at ${rand('corporate-gift-artwork')}.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Corporate Gift and Merchandise Artwork in Pretoria',
  lead:
    'WL CreationX designs the artwork for branded merchandise and corporate gifts from the studio in Waterkloof Glen, Pretoria: T-shirts and caps, pens, mugs, notebooks, bags and gift sets. We adapt your brand to each item, lay the artwork out on your supplier\'s template and supply print-ready files and mockups. Your supplier then produces the items.',
  ctaLabel: 'Get a merchandise artwork quote',
  quickFacts: [
    { label: 'Merch artwork', value: `${rand('merch-artwork')} per design` },
    { label: 'Corporate gifts', value: `${rand('corporate-gift-artwork')}, up to ${GIFT_ITEMS} items` },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'Branded items are only as good as the artwork on them',
  intro: [
    'Branded gifts and merchandise go home with people and sit on desks for years. When the artwork is good, they are quiet advertising. When it is not, a stretched logo or a muddy print makes the brand look careless. The same logo often needs to be adapted for each item: a pen offers a narrow strip, a mug wraps around, a T-shirt has front and back placement, a bag has a large flat surface.',
    `We design the artwork for each item. For a garment, we prepare a single design with front and back placement, print-ready artwork with spot colours separated and a mockup on the garment. For corporate gifts, we adapt your branding to up to ${GIFT_ITEMS} items, lay the artwork out on each supplier template, prepare print-ready files for every item and produce mockups, so you can see the whole range before anything is ordered.`,
    'We design, and your supplier produces. That keeps the price of the artwork separate from the price of the goods, which makes quotes easier to compare. The studio is in Pretoria, and clients elsewhere in South Africa can work with us by email and video call.',
  ],
  servicesHeading: 'What we design',
  servicesIntro:
    'From the price list. We design the artwork; goods are produced and priced by your supplier.',
  services: [
    {
      title: 'T-shirt and merchandise artwork',
      priceId: 'merch-artwork',
      body:
        'Two unique options and one final design with front and back placement, print-ready artwork with spot colours separated, a mockup on the garment, and files set to your printer\'s specification. Covers one design; additional designs are quoted per design.',
      href: '',
      linkLabel: '',
    },
    {
      title: 'Corporate gift artwork',
      priceId: 'corporate-gift-artwork',
      body:
        `Your branding adapted to up to ${GIFT_ITEMS} gift items, with artwork laid out on each supplier template, print-ready files per item and mockups of every item.`,
      href: '',
      linkLabel: '',
    },
    {
      title: 'Hang tags and shopping bags',
      priceId: 'hangtag-bag',
      body:
        'Hang tag and shopping bag design for retail products and gift packs, designed to carry your brand into customers\' hands.',
      href: '/pricing/packaging-design-pretoria',
      linkLabel: 'Packaging design pricing',
    },
    {
      title: 'Brand identity for consistent merchandise',
      priceId: 'brand-standard-essentials',
      body:
        'If your brand is not yet settled, our brand identity packages give you a logo, colour palette and typography to apply across every item.',
      href: '',
      linkLabel: '',
    },
  ],
  districtsHeading: 'Merchandise needs across Pretoria',
  districtsIntro:
    'Gifts, workwear and giveaways are ordered for different reasons, and the artwork changes with the reason.',
  districts: [
    {
      name: 'Menlyn and Pretoria East',
      note: 'Corporate teams ordering gifts for clients and staff, event giveaways and conference packs.',
    },
    {
      name: 'Centurion',
      note: 'Companies ordering uniforms, caps and branded workwear, and year-end gifts for clients.',
    },
    {
      name: 'Hatfield and the university area',
      note: 'Societies and student groups designing T-shirts, hoodies and event merchandise.',
    },
    {
      name: 'Arcadia and the government precinct',
      note: 'Associations and public bodies producing awareness-campaign items and branded stationery.',
    },
    {
      name: 'Silverton and the industrial areas',
      note: 'Trade and service businesses branding workwear, caps and giveaways for customers.',
    },
  ],
  industriesHeading: 'Advice for different items',
  industries: [
    {
      name: 'Garments and workwear',
      body:
        'Keep artwork simple enough to print or embroider cleanly. Limit colours, and think about placement on the chest, back and sleeve. Embroidery needs a different file from screen printing, so tell your supplier which you will use.',
    },
    {
      name: 'Corporate gifts for clients',
      body:
        'Choose a few items that suit your clients and use your brand with restraint. A well-chosen notebook with a clean logo does more for your brand than a cluttered one. Budget for the goods separately from the artwork.',
    },
    {
      name: 'Event merchandise',
      body:
        'Plan the items together, so the event looks consistent. Order with enough time for proofs and production, particularly in the year-end season.',
    },
    {
      name: 'Retail gift packs',
      body:
        'Consider the whole unboxing: the box, a tag, a card, a bag. We can design them as a family. See our packaging design service.',
    },
  ],
  localWork: [],
  processHeading: 'How a merchandise artwork project runs',
  process: [
    {
      title: 'Brief and supplier details',
      body: 'Tell us the items, the quantities and your supplier. Send your logo, brand colours and the supplier\'s templates and specifications.',
    },
    {
      title: 'Design options',
      body: 'We design the artwork for each item and show mockups so you can see the range.',
    },
    {
      title: 'Refinement',
      body: 'We refine within the rounds of changes in your quote.',
    },
    {
      title: 'Print-ready files',
      body: 'You receive print-ready files for each item, set to your supplier\'s specification.',
    },
  ],
  faqs: [
    {
      q: 'Do you supply the gifts or garments?',
      a: 'No. We design the artwork and prepare the files. Your supplier produces and prices the goods.',
    },
    {
      q: 'How much does merchandise artwork cost?',
      a: `T-shirt and merchandise artwork is ${rand('merch-artwork')} for one design. Corporate gift artwork is ${rand('corporate-gift-artwork')} and covers up to ${GIFT_ITEMS} items. Hang tag and shopping bag design is ${rand('hangtag-bag')}.`,
    },
    {
      q: 'Can you work to my supplier\'s template?',
      a: 'Yes. Send the template or specification at the start and we lay the artwork out to it.',
    },
    {
      q: 'Will you show me what it looks like first?',
      a: 'Yes. Mockups of the garment or every gift item are part of the service.',
    },
    {
      q: 'Can you work outside Pretoria?',
      a: 'Yes. We can work with clients across South Africa by video call and email.',
    },
  ],
  closingHeading: 'Tell us about your merchandise',
  closing:
    'Send the items, the quantities and your supplier. We will confirm a fixed price and show mockups.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/corporate-gifts-and-branded-merchandise-guide-south-africa', label: 'Corporate gifts and branded merchandise guide' },
    { href: '/creative-industry-blog-pretoria/brand-identity-package-cost-south-africa', label: 'Brand identity package cost' },
  ],
};

export default page;
