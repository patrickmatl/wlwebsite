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
  metaTitle: 'Web Design North West: Rustenburg, Potchefstroom, Klerksdorp | WL CreationX',
  metaDescription:
    'Business websites, catalogue sites and online shops for Rustenburg, Potchefstroom, Klerksdorp, Mahikeng and Brits companies, built by our Pretoria studio at published prices.',
  eyebrow: 'North West · next door to our Pretoria studio',
  h1: 'Web Design for North West Businesses',
  lead:
    'WL CreationX builds business websites, catalogue sites and online shops for companies in Rustenburg, Potchefstroom, Klerksdorp, Mahikeng and Brits. Our Pretoria studio is the closest large web design studio to much of the province, and the scope and price are agreed in writing before work starts, with reviews on video call and WhatsApp.',
  ctaLabel: 'Get a North West website quote',
  quickFacts: [
    { label: 'Where we are', value: 'One studio, in Pretoria' },
    { label: 'Reviews', value: 'Video call, WhatsApp, email' },
    { label: 'Typical build', value: 'One to four weeks once content is ready' },
  ],
  introHeading: 'One province, several very different towns',
  intro: [
    'North West is not one market. Rustenburg is a mining and industrial centre with a supplier base to match. Potchefstroom is a university town with education, research and student-facing businesses. Klerksdorp and the surrounding area mix mining services with farming and retail. Mahikeng is the provincial capital, with government, professional services and the businesses that sell to them. Brits sits close to Pretoria and serves manufacturers and farms.',
    'Each of these towns is too small to support a long list of local web designers, and that works in your favour. A business that gets a clear, well-structured site online often stands out immediately against competitors who have an old site or none at all. The searches that matter are specific: a supplier or practice, plus the town. A site that names what you do and where you work, on its own pages, gives search engines something clear to match.',
    'We work with you remotely. A written scope lists every page and feature, you review the design on a private link on your own devices, and we talk it through on a call. Pretoria is within easy reach of most of the province, so meeting at our studio in Waterkloof Glen is practical if you want to. Your domain stays in your name, you get the administrator logins at handover, and the site belongs to your business once it is paid for.',
  ],
  servicesHeading: 'Websites North West businesses ask us to build',
  servicesIntro:
    'Ordered by how often we are asked. The price on each card is the published rate for that package.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Home, about, two or three service pages and contact. The usual size for a practice, a contractor, a school or a services firm that wants to be found and trusted in its town.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A starter business website',
      priceId: 'website',
      body:
        'For a new or small business: a focused site that says what you do, where you are and how to reach you. Pages can be added as the business grows.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Starter website detail',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'Mining suppliers, equipment dealers, agricultural suppliers and wholesalers can list their range with search and filtering, so buyers find the right item and then phone or email to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For retailers and producers who want to sell beyond the province. The Basic package covers the store, the product catalogue and the payment gateway.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'Customers search by town. Local SEO set-up covers the business details and on-page signals that tell search engines which towns you serve.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'A privacy policy, cookie consent banner and data handling notices for sites that collect personal information. This is practical set-up, not legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA compliance set-up',
    },
  ],
  districtsHeading: 'North West towns we build for',
  districtsIntro:
    'We work with businesses across the province. Because we work remotely, your town never changes the price.',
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
  industriesHeading: 'Practical website notes for North West sectors',
  industries: [
    {
      name: 'Mining suppliers and engineering',
      body:
        'Procurement teams look for capabilities, safety and quality credentials and a named contact. Put those first, list your products or services on separate pages, and make company registration and accreditation details easy to find. We will not invent credentials, so we ask for the real documents.',
    },
    {
      name: 'Agriculture and agri-suppliers',
      body:
        'Farmers search for a specific product or service and a phone number, often on a phone with a patchy connection. Keep pages light, lead with the product or service, and make the number tappable.',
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
      title: 'A video call and a written scope',
      body: 'We go through your business, your customers and the content you have. A written scope follows by email, with the pages, features and a fixed price.',
    },
    {
      title: 'Design shared on a staging link',
      body: 'You review the design on a private link on your own phone and laptop, and send changes as a marked-up PDF or on WhatsApp. Revision rounds are included.',
    },
    {
      title: 'Content, build and testing',
      body: 'We agree who supplies which text, photos and product information, and by when. The site is tested on mobile and desktop before launch.',
    },
    {
      title: 'Launch, training and handover',
      body: 'We put the site live, train you to edit it and hand over the administrator logins. Domain and hosting stay in your name.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in North West?',
      a: 'No. Our only studio is at 194 Bancor Ave, Waterkloof Glen, Pretoria. We have no staff, phone line or meeting room in North West. Every website for the province is built remotely by the same team that serves our Pretoria clients, and you are welcome to meet us at the studio.',
    },
    {
      q: 'Which towns do you work with?',
      a: 'Businesses across the province, including Rustenburg, Potchefstroom, Klerksdorp, Mahikeng and Brits. The work is remote, so the town does not affect the price.',
    },
    {
      q: 'How much does a website cost?',
      a: 'Packages are priced by page count and features, and the current rates are on this page. They are the same for every client. Hosting and domain registration are paid separately to the provider.',
    },
    {
      q: 'How long does a website take?',
      a: 'Most projects take one to four weeks once your content is ready. Catalogue and e-commerce sites take longer. A rush service is available at 50% on top of the package price for delivery in five to seven business days.',
    },
    {
      q: 'Can you help our business show up for searches in our town?',
      a: 'Every package includes basic on-page search set-up. For a stronger local presence we offer local SEO set-up and ongoing SEO packages, and we will tell you honestly what is realistic for your market.',
    },
    {
      q: 'Will we own the website and the domain?',
      a: 'Yes. The domain should be in your name or your company name, and at handover you receive the administrator logins. The design belongs to your business once the project is paid for.',
    },
  ],
  closingHeading: 'Tell us what your website has to do',
  closing:
    'Send a short note about your business and when you need the site live. We will arrange a video call, then send a written scope and a fixed quote you can approve from wherever you are in the province.',
};

export default page;
