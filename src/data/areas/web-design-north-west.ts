import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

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
  eyebrow: 'North West · built in Pretoria, run remotely',
  h1: 'Web Design for North West Businesses',
  lead:
    'WL CreationX builds business websites, catalogue sites and online shops for companies in Rustenburg, Potchefstroom, Klerksdorp, Mahikeng and Brits. Our studio is in Pretoria. You get the scope and price in writing first, and the design is reviewed on a private link, a video call or WhatsApp.',
  ctaLabel: 'Get a North West website quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria, visits by arrangement' },
    { label: 'Covers', value: 'Any town in the province' },
    { label: 'Reviews', value: 'Private link, call, WhatsApp' },
  ],
  introHeading: 'One province, several very different towns',
  intro: [
    'North West is not one market. Rustenburg is a mining and industrial centre with a supplier base to match. Potchefstroom is a university town with education, research and student-facing businesses. Klerksdorp and the surrounding area mix mining services with farming and retail. Mahikeng is the provincial capital, with government, professional services and the businesses that sell to them. Brits sits close to Pretoria and serves manufacturers and farms.',
    'The searches that matter are specific: a supplier or practice, plus the town. A site that names what you do and where you work, on its own pages, gives search engines something clear to match.',
    'The work is remote. Brits is close to Pretoria and the other towns are a drive away, so a meeting at the studio in Waterkloof Glen is possible by arrangement, but nothing in the project depends on it. The scope is written down first and the design is reviewed on a private link.',
  ],
  servicesHeading: 'Website packages for North West businesses',
  servicesIntro:
    'Each card shows what the package costs and what it covers.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Home, about, two or three service pages and contact, which suits a practice, a contractor, a school or a services firm that wants to be found in its own town.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A starter business website',
      priceId: 'website',
      body:
        'A small business that is just starting out needs three things on its site: what it does, where it is and how to reach it. The starter package covers those and leaves room to add pages.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Starter website detail',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'A mining supplier or an equipment dealer can list a full range with search and filtering. The buyer finds the item and then phones or emails to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'Retailers and producers in the province can sell nationally from a Basic shop: online store, payment gateway and product catalogue.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'Customers search by town, and a supplier in Rustenburg and a practice in Potchefstroom each want to appear for their own. This is the item for that.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'Mining suppliers and schools both collect personal details through enquiry forms. The package comes with a privacy policy, cookie consent and data handling notices. It is not legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA set-up',
    },
  ],
  districtsHeading: 'North West towns and what each needs',
  districtsIntro:
    'Because we work remotely, your town never changes the price.',
  districts: [
    {
      name: 'Rustenburg',
      note: 'Mining suppliers, engineering and fabrication, contractors and a large retail and services trade. Capability and catalogue sites for corporate and mine buyers.',
    },
    {
      name: 'Potchefstroom',
      note: 'A university town with education providers, accommodation, tutoring, medical practices and professional firms. Mobile-first sites that answer questions quickly.',
    },
    {
      name: 'Klerksdorp & Matlosana',
      note: 'Mining services, agriculture, retailers and professional practices. Practical service and catalogue sites.',
    },
    {
      name: 'Mahikeng',
      note: 'Government-facing suppliers, professional services and owner-run businesses in the provincial capital. Clear, credible sites with documentation and contact details up front.',
    },
    {
      name: 'Brits & Madibeng',
      note: 'Manufacturers, agricultural businesses and service firms close to Pretoria. Product and service sites for trade buyers.',
    },
  ],
  industriesHeading: 'Website notes for North West sectors',
  industries: [
    {
      name: 'Mining suppliers and engineering',
      body:
        'Procurement teams look for capabilities, safety and quality credentials and a named contact. Put those first, list your products or services on separate pages, and make company registration and accreditation details easy to find. We will not invent credentials, so we ask for the real documents.',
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
  processHeading: 'How a North West website project runs',
  process: [
    {
      title: 'A call, then a written scope',
      body: 'A video call comes first, covering what you do, who buys it and what content you already have. The email that follows sets out the pages, the features and a fixed price.',
    },
    {
      title: 'Review on a private link',
      body: 'Open the design on a private link whenever it suits you, and send changes as a marked-up PDF or on WhatsApp. Two rounds of changes are built into the quoted price.',
    },
    {
      title: 'Content, build and testing',
      body: 'A mining supplier sends product lists and registration details, and a school sends fees and dates. Each piece has a date for when it reaches us, and the site is tested on mobile and desktop before it goes live.',
    },
    {
      title: 'Launch',
      body: 'The site goes live. If you want to change a price list, a term date or a notice later, content management in the three-, six- and nine-page packages lets you do it yourself.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in North West?',
      a: 'No. WL CreationX has one studio, at 194 Bancor Ave in Waterkloof Glen, Pretoria. Nobody from the team is stationed in the province, and there is no local phone line or meeting room. You can meet us at the studio by arrangement.',
    },
    {
      q: 'Which towns do you work with?',
      a: 'Any business in the province, including Rustenburg, Potchefstroom, Klerksdorp, Mahikeng and Brits. The work is remote, so the town does not affect the price.',
    },
    {
      q: 'How much does a website cost?',
      a: `A six-page website is ${rand('website-6')}, a starter site is ${randInline('website')} and a catalogue website is ${rand('website-catalog')}.  Hosting and domain registration are paid to the provider, not to us.`,
    },
    {
      q: 'How long does a website take?',
      a: 'We have no standard timeline to quote. The pages you choose set the amount of work, and your text, photos and comments set how quickly it moves.',
    },
    {
      q: 'Can you help our business show up for searches in our town?',
      a: 'Basic SEO setup comes with the three-page package, and SEO setup and analytics with the six- and nine-page packages. Local SEO set-up and the monthly SEO packages go further, and nobody can promise a position on Google.',
    },
    {
      q: 'Who holds the domain and the logins?',
      a: 'You or your company should be the registered holder of the domain, and the administrator logins come to you when the site goes live.',
    },
  ],
  closingHeading: 'Tell us what your website has to do',
  closing:
    'Send a short note about your business and when you need the site live. We will arrange a video call, then send a written scope and a fixed quote you can approve from wherever you are in the province.',
};

export default page;
