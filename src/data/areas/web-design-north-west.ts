import type { AreaPage } from '@/data/area-pages';

/**
 * North West province web design: a province-level page that covers several
 * smaller towns together (Rustenburg, Potchefstroom, Klerksdorp, Mahikeng,
 * Brits), because search demand for any single town is too small to justify its
 * own page. Served remotely from the Pretoria studio, which is close to this
 * province, with in-person meetings at the studio. No office, staff or phone
 * number in North West. Read the rules at the top of area-pages.ts. Written for
 * this province on its own; do not copy for another province.
 */
const page: AreaPage = {
  slug: 'web-design-north-west',
  kind: 'web-design',
  coverage: 'remote',
  province: 'North West',
  placeName: 'North West',
  linkLabel: 'Web design for North West businesses',
  metaTitle: 'Web Design North West & Rustenburg | WL CreationX',
  metaDescription:
    'Web design for Rustenburg, Potchefstroom, Klerksdorp, Mahikeng and Brits mining suppliers, farms and professional firms, built remotely from Pretoria.',
  eyebrow: 'Rustenburg to Mahikeng · from our Pretoria studio',
  h1: 'Web Design for North West Businesses',
  lead:
    'A mine’s procurement office in Rustenburg, a parent in Potchefstroom and a department in Mahikeng all check a supplier’s website before they make contact. WL CreationX designs those sites for North West companies from its Pretoria studio, just over the provincial line from Brits. You agree the pages and the price before any design starts, and you follow the build from your own office.',
  ctaLabel: 'Get a North West website quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria, near Brits and Madibeng' },
    { label: 'Covers', value: 'Any town in the province' },
    { label: 'Contact', value: 'Video call, email, courier' },
  ],
  introHeading: 'One province, several very different towns',
  intro: [
    'North West is not one market. Rustenburg is a mining and industrial centre with a supplier base to match. Potchefstroom is a university town with education, research and student-facing businesses. Klerksdorp and the surrounding area mix mining services with farming and retail. Mahikeng is the provincial capital, with government, professional services and the businesses that sell to them. Brits sits close to Pretoria and serves manufacturers and farms.',
    'The searches that matter are specific: a supplier or practice, plus the town. A site that names what you do and where you work, on its own pages, gives search engines something clear to match.',
    'We work with the province remotely, from Pretoria. Briefs and reviews happen over video and email, and anything physical, such as printed brochures to scan or product samples to photograph, can travel by courier. A Brits or Rustenburg client passing through can arrange to meet at the studio, though the project never depends on it.',
  ],
  servicesHeading: 'Website packages for North West businesses',
  servicesIntro:
    'Mine suppliers usually weigh the catalogue against the six-page site; smaller firms in Potchefstroom or Klerksdorp often start with three pages.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Suits an engineering contractor with a few distinct capabilities, a Potchefstroom practice, or a Mahikeng consultancy that needs a page each for its services, its people and its credentials.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Six-page package detail',
    },
    {
      title: 'A starter business website',
      priceId: 'website',
      body:
        'A tutor near the campus, a new practice in Klerksdorp or a one-van contractor gets a home page, an about page and a contact page, and can add more once enquiries come in.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'What the starter site covers',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'Fasteners, PPE, pumps or spares for the platinum belt: a catalogue lets a buyer at the mine filter your range by category and send an enquiry for the line item, without you publishing prices.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue sites for suppliers',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For a North West retailer or farm producer who wants customers in other provinces to order and pay online. The Basic shop has the store, the catalogue and a payment gateway.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'Shop package detail',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'People add the town to the search: “welding Rustenburg”, “physio Potch”. This item works on showing up for the town you trade in.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'Local SEO set-up',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'Schools collecting learner enquiries and suppliers collecting buyer contact details both handle personal information. This adds the policy, a cookie banner and notices about how the data is handled. It is set-up, not legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA add-on',
    },
  ],
  districtsHeading: 'North West towns and what each needs',
  districtsIntro:
    'From Brits to Mahikeng, the rate is identical. Each town’s note is about content, not cost.',
  districts: [
    {
      name: 'Rustenburg',
      note: 'Mining suppliers, engineering and fabrication, contractors and a large retail and services trade. Sites that show capability and a product range to mine buyers.',
    },
    {
      name: 'Potchefstroom',
      note: 'A university town with education providers, accommodation, tutoring, medical practices and professional firms. Mobile-first sites that answer questions quickly.',
    },
    {
      name: 'Klerksdorp & Matlosana',
      note: 'Mining services, agriculture, retail and professional practices. Straightforward sites listing what you do and for whom.',
    },
    {
      name: 'Mahikeng',
      note: 'Government-facing suppliers, professional services and owner-run businesses in the provincial capital. Clear, credible sites with documentation and contact details up front.',
    },
    {
      name: 'Brits & Madibeng',
      note: 'Manufacturers, agricultural businesses and service firms close to Pretoria. Product pages written for the trade buyer.',
    },
  ],
  industriesHeading: 'Website notes for North West sectors',
  industries: [
    {
      name: 'Mining suppliers and engineering',
      body:
        'Procurement teams look for capabilities, safety and quality credentials and a named contact. Put those first, list your products or services on separate pages, and keep registration numbers and accreditations one click away. We publish only credentials you can show us.',
    },
    {
      name: 'Agriculture and agri-suppliers',
      body:
        'Buyers search for a specific product and a phone number, often with a patchy connection. Lead each page with the product, keep it light, and put the number where a thumb can reach it.',
    },
    {
      name: 'Education, accommodation and student services',
      body:
        'Students and parents compare options quickly. Show fees, dates and how to apply or book where they are easy to find, and keep seasonal information current.',
    },
    {
      name: 'Government-facing and professional services',
      body:
        'Clients and buyers look for registration details, references and clear contact routes. Name the people, describe the work you have the capability to do, and keep documents such as company profiles easy to download.',
    },
  ],
  localWork: [],
  processHeading: 'Four steps, run from Pretoria',
  process: [
    {
      title: 'Talk through the buyer',
      body: 'On video we ask who signs off on buying from you, a mine’s procurement officer, a parent, a department, and what they need to see. The pages and the fixed price follow by email.',
    },
    {
      title: 'Gather the paperwork',
      body: 'Supplier sites stand on their documents: product lists, registrations, accreditations, a company profile. Email what you have, or courier printed material that needs scanning.',
    },
    {
      title: 'Check it on site, on your phone',
      body: 'We send a link you can open at the mine gate or the farm office, where the signal is the real test. Two rounds of changes are included in the quote.',
    },
    {
      title: 'Go live',
      body: 'The site launches, and price lists, term dates or notices can be changed from the content management system included in the page-count packages.',
    },
  ],
  faqs: [
    {
      q: 'Which towns do you work with?',
      a: 'Any business in the province, including Rustenburg, Potchefstroom, Klerksdorp, Mahikeng and Brits. There is no WL CreationX office in North West; everything runs from the Pretoria studio, so the town has no bearing on the price.',
    },
    {
      q: 'Can we visit the studio, or can you come to us?',
      a: 'You are welcome at the studio in Waterkloof Glen, Pretoria, by appointment. A visit to your premises is possible by arrangement, with the travel cost quoted and agreed before anything is booked.',
    },
    {
      q: 'We supply the mines. Should our prices be on the website?',
      a: 'Not if you quote each order separately. Then a catalogue site that shows the range and asks for a quote fits better than an online shop with fixed prices.',
    },
    {
      q: 'Will the site work on a weak signal outside town?',
      a: 'We build for it: compressed images, light pages and a phone number that can be tapped. We also check the drafts on a phone before launch.',
    },
    {
      q: 'Can you help our business show up for searches in our town?',
      a: 'Basic SEO setup comes with the three-page package, and SEO setup and analytics with the six- and nine-page packages. Local SEO set-up and the monthly SEO packages go further. No one can guarantee a position on Google.',
    },
  ],
  closingHeading: 'Tell us what your website has to do',
  closing:
    'Say which town you trade from, who buys from you and what they ask before they do. We set up a call, then email the page plan and a fixed quote for you to approve.',
};

export default page;
