import type { AreaPage } from '@/data/area-pages';
import { rand } from '@/data/faqs/catalogue';

/**
 * Port Elizabeth (Gqeberha) web design: served remotely from the Pretoria
 * studio, with in-person meetings at the studio. No office, staff or phone
 * number in Nelson Mandela Bay. Read the rules at the top of area-pages.ts.
 * Written for Port Elizabeth on its own; do not copy for another city.
 */
const page: AreaPage = {
  slug: 'web-design-port-elizabeth',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Eastern Cape',
  placeName: 'Gqeberha (Port Elizabeth)',
  linkLabel: 'Web design for Port Elizabeth (Gqeberha) businesses',
  metaTitle: 'Web Design Port Elizabeth (Gqeberha) | WL CreationX',
  metaDescription:
    'Web design for Gqeberha (Port Elizabeth) automotive suppliers, exporters and tourism operators, built remotely from Pretoria at published prices.',
  eyebrow: 'Gqeberha · Nelson Mandela Bay, built remotely',
  h1: 'Web Design for Port Elizabeth (Gqeberha) Businesses',
  lead:
    'Port Elizabeth, officially Gqeberha, is a city of automotive suppliers, harbours, citrus exporters and coastal tourism. WL CreationX builds websites and online shops for Nelson Mandela Bay businesses from a Pretoria studio: the scope and price are written down first, and the design is reviewed on a link and a call.',
  ctaLabel: 'Get a Port Elizabeth website quote',
  quickFacts: [
    { label: 'Names used', value: 'Port Elizabeth and Gqeberha' },
    { label: 'Studio', value: 'One studio, in Pretoria' },
    { label: 'Quotes', value: 'By page count and features' },
  ],
  introHeading: 'Websites for a city that sells to the rest of the world',
  intro: [
    'Nelson Mandela Bay trades far beyond its own borders. Component makers supply vehicle plants, exporters ship citrus and manufactured goods through the port, and tourism operators sell the coast to visitors who have never been here. Their websites have to work for buyers who are not local, which changes what a good site looks like.',
    'A supplier or exporter site is read by procurement teams and overseas buyers who want proof you are a serious operation: what you make, to what standard, your certifications and a person to contact. A tourism or hospitality site is read on phones, often by someone planning a trip, so speed, clear prices and a simple booking or enquiry route matter more than elaborate design.',
    'People in the Bay still search for both names, Port Elizabeth and Gqeberha, and a good site uses the name its own customers use. The work is remote: a written scope, a private staging link for review and a call to talk it through.',
  ],
  servicesHeading: 'Website packages for Nelson Mandela Bay businesses',
  servicesIntro:
    'These are the published rates for each package.',
  services: [
    {
      title: 'A nine-page business website',
      priceId: 'website-9',
      body:
        'Manufacturers, exporters and larger service firms usually need a page for each product line or service, a page for quality and certifications, and a clear contact route. Nine pages gives that room.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Six pages fit a smaller firm, a practice or a guest house: home, about, key services or rooms, a gallery or case-study page and contact.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Six-page website detail',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'Component suppliers and trade distributors can list products with search and filtering, so a buyer finds the right part and phones or emails to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For retailers and producers who sell outside the Eastern Cape. The Basic package starts with an online store and a product catalogue, with payment gateway integration.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'A custom web application',
      priceId: 'custom-web-app',
      body:
        'A supplier portal or a quoting tool is beyond what a standard website does. The price is confirmed only after the work has been scoped.',
      href: '/pricing/custom-development-pretoria',
      linkLabel: 'Custom development pricing',
    },
    {
      title: 'Technical SEO audit',
      priceId: 'seo-technical-audit',
      body:
        'A site that exporters and procurement teams cannot find needs diagnosing before it is rebuilt. The audit shows what is holding it back.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
  ],
  districtsHeading: 'Nelson Mandela Bay business areas and the sites they need',
  districtsIntro:
    'Remote work means one price for every suburb. The notes show what each part of the Bay tends to need.',
  districts: [
    {
      name: 'Central & Richmond Hill',
      note: 'Professional practices, restaurants and independent retailers. Sites that put the address, hours and contact route first.',
    },
    {
      name: 'Newton Park & Greenacres',
      note: 'Offices, medical practices and retail. Service sites with a clear page for each offering.',
    },
    {
      name: 'Summerstrand & Humewood',
      note: 'Guest houses, hotels and beachfront hospitality. Mobile-first sites with clear prices and an easy booking or enquiry route.',
    },
    {
      name: 'Struandale & Deal Party',
      note: 'Component makers and industrial suppliers. Sites that put capability and product lists in front of procurement teams.',
    },
    {
      name: 'Coega & the port area',
      note: 'Logistics, export and industrial businesses. Credible, clear sites for overseas and corporate buyers.',
    },
  ],
  industriesHeading: 'Website notes for Nelson Mandela Bay sectors',
  industries: [
    {
      name: 'Automotive and component suppliers',
      body:
        'A procurement team checks capability, quality standards and who to phone. Show your products or processes, certifications and contact details early, and give each product line a page.',
    },
    {
      name: 'Exporters and logistics',
      body:
        'Overseas buyers read in plain English and expect clear information about what you ship, where, and how to get a quote. A short quote request form and visible contact details on every page help.',
    },
    {
      name: 'Tourism and hospitality',
      body:
        'Visitors browse on phones while planning. Keep photos fast to load, prices and room types clear, and the booking or enquiry button visible without scrolling.',
    },
    {
      name: 'Professional and medical practices',
      body:
        'Make the location, the practitioner and the booking route the first things a visitor sees, then give each service its own page.',
    },
  ],
  localWork: [],
  processHeading: 'How a remote Nelson Mandela Bay website project runs',
  process: [
    {
      title: 'A call, then the scope in writing',
      body: 'On a video call we go through your buyers, what you supply and the content you have. Pages, features and a fixed price then come back in a written scope by email.',
    },
    {
      title: 'Design shared on a staging link',
      body: 'The design is reviewed on a staging link, on whatever devices you use. Changes can come back as a marked-up PDF or a WhatsApp message. Two rounds of changes are built into the quoted price.',
    },
    {
      title: 'Content, build and testing',
      body: 'A component maker supplies quality and capability details, and a guest house supplies rates and room photographs. These reach us on dates we agree, and the finished site is tested on mobile and desktop before launch.',
    },
    {
      title: 'Launch and handover',
      body: 'The site goes live. Because content management is part of the three-, six- and nine-page packages, your team can change copy and images without us.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Port Elizabeth?',
      a: 'No. Our only studio is at 194 Bancor Ave, Waterkloof Glen, Pretoria, with no office, staff or phone line in Port Elizabeth or Gqeberha. Nelson Mandela Bay sites are built remotely by the team that works with our Pretoria clients.',
    },
    {
      q: 'Should the site say Port Elizabeth or Gqeberha?',
      a: 'It depends on what your customers call the city. Many people still search for Port Elizabeth, and the official name is Gqeberha. We can use both where it reads naturally, so people searching either name can find you.',
    },
    {
      q: 'How much does a website cost?',
      a: `A six-page site is ${rand('website-6')} and a nine-page site is ${rand('website-9')}. A catalogue website for a supplier is ${rand('website-catalog')}. The rates are the same for every client, and hosting and domain registration are paid separately to the provider.`,
    },
    {
      q: 'How long does a website take?',
      a: 'We do not publish a standard timeline. The number of pages matters, and so does how soon the technical information and photographs are ready.',
    },
    {
      q: 'Can you build a site for an exporter or supplier?',
      a: 'Yes. We structure the site around what a buyer needs: products or capabilities, quality information and a clear route to a quote. We will not invent certifications or claims, so we ask you for the real information.',
    },
    {
      q: 'Who holds the domain and the logins?',
      a: 'The domain is best registered to you or your company, and the administrator logins reach you at launch.',
    },
  ],
  closingHeading: 'What should your site show buyers?',
  closing:
    'Tell us what you make or sell, who buys it and when the site has to be live. A video call comes first, then a written scope and a fixed quote that you can approve from Port Elizabeth.',
};

export default page;
