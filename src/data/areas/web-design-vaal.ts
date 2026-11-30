import type { AreaPage } from '@/data/area-pages';

/**
 * Vaal Triangle web design (Vanderbijlpark, Vereeniging, Meyerton). Served
 * remotely from the Pretoria studio (owner decision 2026-11-30: in person only
 * in Pretoria, remote everywhere else, on-site work by arrangement with travel
 * quoted and agreed first). Chosen from Ubersuggest Competitor Gaps and keyword
 * research ("web design vanderbijlpark" 110 searches a month, difficulty 9).
 * Written for this area on its own; do not copy for another place.
 */
const page: AreaPage = {
  slug: 'web-design-vaal',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Gauteng',
  placeName: 'Vaal Triangle',
  linkLabel: 'Web design in Vanderbijlpark & Vereeniging',
  metaTitle: 'Web Design Vanderbijlpark & Vereeniging | WL CreationX',
  metaDescription:
    'Business websites, catalogue sites and online shops for Vanderbijlpark, Vereeniging and Meyerton companies, built remotely by our Pretoria studio at published prices.',
  eyebrow: 'Vaal Triangle · built in Pretoria, run remotely',
  h1: 'Web Design for Vanderbijlpark & Vereeniging Businesses',
  lead:
    'WL CreationX builds websites for businesses in Vanderbijlpark, Vereeniging, Meyerton and the rest of the Vaal Triangle from our Pretoria studio. The scope and price are fixed in writing first, reviews happen on a preview link and video call, and our Waterkloof Glen studio is open to you if you would like to meet in person.',
  ctaLabel: 'Get a Vaal website quote',
  quickFacts: [
    { label: 'Websites from', value: 'R8,980 for three pages' },
    { label: 'Reviews', value: 'Preview link, video call, WhatsApp' },
    { label: 'Typical build', value: 'One to four weeks once content is ready' },
  ],
  introHeading: 'A website for an industrial town with a river on its doorstep',
  intro: [
    'The Vaal Triangle is two economies side by side. Vanderbijlpark and the surrounding area are industrial: steel, engineering, fabrication and the contractors and suppliers that serve them, who sell to other businesses and to large buyers who vet suppliers before they order. Vereeniging, Meyerton and the river side lean towards retail, professional practices, property, guest houses and leisure, where customers decide quickly on a phone.',
    'A website that works for one of those is not the same as one that works for the other. A supplier needs capability, certifications and a way to reach the right person. A guest house needs clear rooms, prices and a booking or enquiry route. We quote by page count and features, so you see the number and the scope before anything starts.',
    'We work with Vaal clients remotely. The brief happens on a call, you review the design on a private preview link on your own devices, and changes are collected in one marked-up PDF or by WhatsApp. Your domain stays in your name, you receive the administrator logins at handover, and the site belongs to your business once it is paid for.',
  ],
  servicesHeading: 'Websites Vaal Triangle businesses ask us to build',
  servicesIntro:
    'Ordered by how often we are asked. The price on each card is the published rate for that package, and it is the same wherever you are in South Africa.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Home, about, two or three service pages and contact. The usual size for an engineering firm, a contractor, a practice or a school that needs to be found and trusted.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A starter website',
      priceId: 'website',
      body:
        'For a new or very small business: a focused site that says what you do, where you are and how to reach you. Pages can be added as the business grows.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Starter website detail',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'Engineering suppliers, fabricators and wholesalers can list their range with search and filtering, so a buyer finds the right item and then phones or emails to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For retailers and producers who want to sell beyond the Vaal. The Basic package covers the store, the product catalogue and the payment gateway.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'People search by town. Local SEO set-up covers the business details and on-page signals that tell search engines which towns you serve.',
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
  districtsHeading: 'Vaal Triangle towns we build for',
  districtsIntro:
    'Because we work remotely, your town never changes the price. The kind of site tends to follow the area.',
  districts: [
    {
      name: 'Vanderbijlpark',
      note: 'Engineering, fabrication, contractors and industrial suppliers, plus professional practices in the town centre. Capability and catalogue sites for corporate buyers.',
    },
    {
      name: 'Vereeniging',
      note: 'Retail, professional practices, manufacturers and property firms. Service sites with a page for each offering.',
    },
    {
      name: 'Meyerton & Henley-on-Klip',
      note: 'Owner-run businesses, trades and small manufacturers close to the N1. Simple sites that are easy for the owner to update.',
    },
    {
      name: 'Three Rivers & the Vaal River',
      note: 'Guest houses, lodges, event venues and leisure businesses. Mobile-first sites with clear prices and an easy booking or enquiry route.',
    },
    {
      name: 'Sasolburg & the Free State side',
      note: 'Suppliers and service firms working across the river. We build for them the same way, remotely.',
    },
  ],
  industriesHeading: 'Practical website notes for Vaal sectors',
  industries: [
    {
      name: 'Engineering, fabrication and industrial suppliers',
      body:
        'Buyers look for capability, quality standards and a named contact. Put your products or processes, certifications and contact details where a buyer can find them quickly, and give each product line or service its own page. We will not invent credentials, so we ask for the real documents.',
    },
    {
      name: 'Contractors and trades',
      body:
        'Customers want proof that you do what you say. Show real projects with a short description of the scope, add your registrations, and make the phone number tappable on every page.',
    },
    {
      name: 'Guest houses, lodges and leisure',
      body:
        'Visitors browse on phones while planning. Keep photos fast to load, rooms and prices clear, and the booking or enquiry button visible without scrolling. Update seasonal information on a schedule.',
    },
    {
      name: 'Professional practices and retailers',
      body:
        'Clients look for the practitioner or shop, the location and the hours. Make those the first thing visible, and give each service its own page so it can be found in search.',
    },
  ],
  localWork: [],
  processHeading: 'How a remote Vaal website project runs',
  process: [
    {
      title: 'A call and a written scope',
      body: 'We go through your business, your customers and the content you have. A written scope follows by email, with the pages, features and a fixed price.',
    },
    {
      title: 'Design on a preview link',
      body: 'You review the site on a private link on your own phone and laptop, and send changes as a marked-up PDF or on WhatsApp. Revision rounds are included.',
    },
    {
      title: 'Content, build and testing',
      body: 'We agree who supplies which text, photos and technical information, and by when, because content is the usual cause of delay. The site is tested on mobile and desktop before launch.',
    },
    {
      title: 'Launch, training and handover',
      body: 'We take the site live, train you to edit it and hand over the administrator logins. Domain and hosting stay in your name.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Vanderbijlpark or Vereeniging?',
      a: 'No. Our only studio is at 194 Bancor Ave, Waterkloof Glen, Pretoria. We have no staff, phone line or meeting room in the Vaal Triangle. Every Vaal website is built remotely by the same team that serves our Pretoria clients, and you are welcome to visit the studio.',
    },
    {
      q: 'Do we have to meet in person?',
      a: 'No. Most projects run entirely by video call, WhatsApp and a private preview link. If you would like a meeting at your premises, that is possible by arrangement: travel has a cost, which we quote and agree with you first.',
    },
    {
      q: 'How much does a website cost?',
      a: 'Packages are priced by page count and features, and the current rates are on this page. They are the same for every client. Hosting and domain registration are paid separately to the provider. Our [website cost guide](/creative-industry-blog-pretoria/website-design-cost-pretoria-2026) explains what changes the price.',
    },
    {
      q: 'How long will it take?',
      a: 'Most projects take one to four weeks once your content is ready. Catalogue and e-commerce sites take longer. A rush service is available at 50% on top of the package price for delivery in five to seven business days.',
    },
    {
      q: 'Can you improve a website we already have?',
      a: 'Yes. Start with a technical SEO audit if the aim is to be found in search, or brief a rebuild if the site no longer fits the business. We will tell you honestly which makes sense.',
    },
    {
      q: 'Will we own the website and the domain?',
      a: 'Yes. The domain should be in your name or your company name, and at handover you receive the administrator logins. The design belongs to your business once the project is paid for.',
    },
  ],
  closingHeading: 'Tell us what your website has to do',
  closing:
    'Send a short note about your business and when you need the site live. We will arrange a video call, then send a written scope and a fixed quote you can approve from the Vaal. You may also like our guide to [choosing a web design company](/creative-industry-blog-pretoria/how-to-choose-a-web-design-company-pretoria).',
};

export default page;
