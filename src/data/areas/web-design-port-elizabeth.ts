import type { AreaPage } from '@/data/area-pages';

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
    'Port Elizabeth, officially Gqeberha, is a city of automotive suppliers, harbours, citrus exporters and coastal tourism. Many of the people reading a Bay company’s website have never been to the Eastern Cape. WL CreationX designs for that reader from Pretoria, agreeing the pages and the fee before design begins and sharing each stage online.',
  ctaLabel: 'Get a Port Elizabeth website quote',
  quickFacts: [
    { label: 'Names used', value: 'Port Elizabeth and Gqeberha' },
    { label: 'Studio', value: 'One studio, in Pretoria' },
    { label: 'Written for', value: 'Plant buyers, importers, visitors' },
  ],
  introHeading: 'Websites for a city that sells to the rest of the world',
  intro: [
    'Nelson Mandela Bay trades far beyond its own borders. Component makers supply vehicle plants, exporters ship citrus and manufactured goods through the port, and tourism operators sell the coast to visitors who have never been here. Their websites have to work for buyers who are not local, which changes what a good site looks like.',
    'A supplier or exporter site is read by procurement teams and overseas buyers who want proof you are a serious operation: what you make, to what standard, your certifications and a person to contact. A tourism or hospitality site is read on phones, often by someone planning a trip, so speed, clear prices and a simple booking or enquiry route matter more than elaborate design.',
    'People in the Bay still search for both names, Port Elizabeth and Gqeberha, and a good site uses the name its own customers use. Our studio is at the other end of the country, in Pretoria, which suits a business used to selling at a distance: the brief, the drafts and the sign-off all happen by email and video.',
  ],
  servicesHeading: 'Website packages for Nelson Mandela Bay businesses',
  servicesIntro:
    'Exporters and component makers mostly need the nine-page or catalogue site; guest houses and practices, six pages.',
  services: [
    {
      title: 'A nine-page business website',
      priceId: 'website-9',
      body:
        'Manufacturers, exporters and larger service firms usually need a page for each product line or service, a page for quality and certifications, and a clear contact route. Nine pages gives that room.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Nine-page website detail',
    },
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'A Summerstrand guest house might use the six for home, rooms, the area, a photo gallery, rates and booking. A Newton Park practice would swap rooms for practitioners and treatments.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Six-page website detail',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'Struandale and Deal Party component makers can publish part ranges by vehicle platform or material, with filters, and let a plant buyer request a quote against a specific item.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For a Bay brand that wants customers in Johannesburg or Cape Town to buy without phoning first. Basic comes with the store, a product catalogue and payment gateway integration.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'Online shop pricing',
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
        'An existing site that importers cannot find is worth diagnosing before anyone rebuilds it. The audit shows what is holding it back.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'Technical audit pricing',
    },
  ],
  districtsHeading: 'Nelson Mandela Bay business areas and the sites they need',
  districtsIntro:
    'Summerstrand or Coega, the fee is identical. These notes are about what each part of the Bay should put first.',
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
        'Overseas buyers read in plain English and expect clear information about what you ship, where, and how to ask for a price. A short request form and a named contact help.',
    },
    {
      name: 'Tourism and hospitality',
      body:
        'Visitors browse on phones while planning. Keep photos fast to load, prices and room types clear, and the booking or enquiry button visible without scrolling.',
    },
    {
      name: 'Professional and medical practices',
      body:
        'Make the location, the practitioner and the booking route the first things a visitor sees, then split the treatments or services across separate pages.',
    },
  ],
  localWork: [],
  processHeading: 'How a remote Nelson Mandela Bay website project runs',
  process: [
    {
      title: 'Start with the buyer',
      body: 'We ask who reads your site, an OEM buyer, an importer abroad, a family booking a holiday, and what they need to trust you. The page plan and fixed price come back by email.',
    },
    {
      title: 'Your evidence, gathered once',
      body: 'Quality certificates, product data, shipping regions, room photographs. We list it per page and agree when each item reaches us, so nothing is invented to fill a gap.',
    },
    {
      title: 'Review at your own pace',
      body: 'The site is built on a staging address you can share with your export manager or owner. Notes come back by email or WhatsApp; the quote includes two rounds.',
    },
    {
      title: 'Launch',
      body: 'After go-live, staff change copy, rates and photos themselves, since the page-count packages include content management.',
    },
  ],
  faqs: [
    {
      q: 'Should the site say Port Elizabeth or Gqeberha?',
      a: 'It depends on what your customers call the city. Many people still search for Port Elizabeth, and the official name is Gqeberha. We can use both where it reads naturally, so people searching either name can find you.',
    },
    {
      q: 'Can you build a site for an exporter or supplier?',
      a: 'Yes. The site is organised around a buyer’s checklist: what you make, the standards you meet and how to request a price. We publish only certifications and claims you can back up, so we ask for the documents.',
    },
    {
      q: 'Our buyers are overseas. Does that change the site?',
      a: 'It changes the wording more than the design. Plain English, no local shorthand, and contact details that include the country code and your time zone. Product pages carry the specifications a buyer would otherwise email to ask for.',
    },
    {
      q: 'Can a guest house take bookings through the site?',
      a: 'A six-page site can send a booking enquiry, or link to the booking system you already use. Taking payment on the site itself moves you into the online shop packages or custom work, which we would scope first.',
    },
    {
      q: 'Is anyone from WL CreationX based in the Bay?',
      a: 'No. There is one studio, in Waterkloof Glen, Pretoria, and no office, staff or phone line in Nelson Mandela Bay. Everything runs by video call, email and courier, and on-site work is possible only by arrangement, with travel quoted and agreed first.',
    },
  ],
  closingHeading: 'What should your site show buyers?',
  closing:
    'Describe what you make or offer, who buys it and where they are. We set up a video call, then email a page plan and a fixed quote you can approve from the Bay.',
};

export default page;
