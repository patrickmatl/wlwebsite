import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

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
    'Web design for Vanderbijlpark, Vereeniging and Meyerton engineering firms, contractors and guest houses, built remotely from Pretoria at published prices.',
  eyebrow: 'Vaal Triangle · built in Pretoria, run remotely',
  h1: 'Web Design for Vanderbijlpark & Vereeniging Businesses',
  lead:
    'WL CreationX builds websites for businesses in Vanderbijlpark, Vereeniging, Meyerton and the rest of the Vaal Triangle from our Pretoria studio. The scope and price are fixed in writing first, reviews happen on a preview link and video call, and you can meet us at our Waterkloof Glen studio by arrangement.',
  ctaLabel: 'Get a Vaal website quote',
  quickFacts: [
    { label: 'Websites', value: `${rand('website')} for three pages` },
    { label: 'Reviews', value: 'Preview link, video call, WhatsApp' },
    { label: 'Meetings', value: 'At the studio, by arrangement' },
  ],
  introHeading: 'A website for an industrial town with a river on its doorstep',
  intro: [
    'The Vaal Triangle is two economies side by side. Vanderbijlpark and the surrounding area are industrial: steel, engineering, fabrication and the contractors and suppliers that serve them, who sell to other businesses and to large buyers who vet suppliers before they order. Vereeniging, Meyerton and the river side lean towards retail, professional practices, property, guest houses and leisure, where customers decide quickly on a phone.',
    'A website that works for one of those is not the same as one that works for the other. A supplier needs capability, certifications and a way to reach the right person. A guest house needs clear rooms, prices and a booking or enquiry route. We quote by page count and features, so you see the number and the scope before anything starts.',
    'Vaal projects run remotely. The brief happens on a call, you review the design on a private preview link on your own devices, and changes are collected in one marked-up PDF or by WhatsApp.',
  ],
  servicesHeading: 'Website packages for Vaal Triangle businesses',
  servicesIntro:
    'The price on each card is the published rate for that package, and it is the same wherever you are in South Africa.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Home, about, two or three service pages and contact: room for an engineering firm, a contractor, a practice or a school to show what it does and be found.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A starter website',
      priceId: 'website',
      body:
        'A new contractor or a small guest house does not need a large site. Three pages say what you do, where you are and how to reach you, and more can be added.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Starter website detail',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'A fabricator or an engineering supplier can put the range online with search and filtering, and the buyer phones or emails to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'Retailers and producers who want to sell beyond the Vaal can use the Basic package, which includes the store, the catalogue and payment gateway integration.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'People search by town, and a firm in Vereeniging wants to show up for Vereeniging searches. This set-up is aimed at that.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'A guest house takes booking enquiries and a fabricator takes quote requests, and both collect personal details. The work is a privacy policy, cookie consent and data handling notices, and it is not legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA set-up',
    },
  ],
  districtsHeading: 'Vaal Triangle towns and what each needs',
  districtsIntro:
    'The town you trade from does not change the price. What the site needs does vary, as the notes show.',
  districts: [
    {
      name: 'Vanderbijlpark',
      note: 'Engineering, fabrication, contractors and industrial suppliers, plus professional practices in the town centre. Capability sites and catalogues for large buyers.',
    },
    {
      name: 'Vereeniging',
      note: 'Retail, professional practices, manufacturers and property firms. A page for each service keeps the site easy to scan.',
    },
    {
      name: 'Meyerton & Henley-on-Klip',
      note: 'Owner-run businesses, trades and small manufacturers close to the N1. Sites the owner can keep up to date.',
    },
    {
      name: 'Three Rivers & the Vaal River',
      note: 'Guest houses, lodges, event venues and leisure businesses. Phone-friendly sites with clear prices and an easy way to enquire or book.',
    },
    {
      name: 'Sasolburg & the Free State side',
      note: 'Suppliers and service firms working across the river get the same remote arrangement.',
    },
  ],
  industriesHeading: 'Website notes for Vaal sectors',
  industries: [
    {
      name: 'Engineering, fabrication and industrial suppliers',
      body:
        'A steel or fabrication buyer wants capability, standards and a named contact. List your processes and certifications near the top, add a page for each product line or service, and make the phone number easy to tap. Credentials go on the site only if you can show them, so we ask for the real documents.',
    },
    {
      name: 'Contractors and trades',
      body:
        'Customers want proof that you do what you say. Show real projects with a short description of the scope, add your registrations, and make the phone number tappable on every page.',
    },
    {
      name: 'Guest houses, lodges and leisure',
      body:
        'Someone choosing a guest house or lodge compares photographs first. Make rooms and prices easy to find, keep the booking or enquiry button in view, and update seasonal information on a schedule.',
    },
    {
      name: 'Professional practices and retailers',
      body:
        'A practice or shop is judged on three things: where it is, when it is open and who is behind it. Show them first, and give each service a page of its own.',
    },
  ],
  localWork: [],
  processHeading: 'How a remote Vaal website project runs',
  process: [
    {
      title: 'A call and a written scope',
      body: 'On the first call we ask what you sell, who buys it and what material exists. The scope that follows in writing lists the pages, the features and a fixed price.',
    },
    {
      title: 'Design on a preview link',
      body: 'The preview link shows the work as it develops. Changes come back as one marked-up PDF or by WhatsApp. Two rounds of changes are built into the quoted price.',
    },
    {
      title: 'Content, build and testing',
      body: 'A fabricator supplies capability documents, and a guest house supplies rooms and rates. We agree who provides each and by when, then test on mobile and desktop.',
    },
    {
      title: 'Launch and handover',
      body: 'The site goes live. Content management is part of the three-, six- and nine-page packages, so seasonal rates and notices can be changed by you.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Vanderbijlpark or Vereeniging?',
      a: 'No. WL CreationX has one studio, at 194 Bancor Ave in Waterkloof Glen, Pretoria. There is no staff member, phone line or meeting room in the Vaal Triangle, and a Vaal site is built by the team that works with our Pretoria clients. You can book a time to visit the studio.',
    },
    {
      q: 'Do we have to meet in person?',
      a: 'No. A project can run entirely by video call, WhatsApp and a private preview link. If you would like to meet in person, we meet at the studio in Waterkloof Glen, Pretoria, by arrangement.',
    },
    {
      q: 'How much does a website cost?',
      a: `A six-page site is ${rand('website-6')} and a starter site is ${randInline('website')}. A catalogue website is ${rand('website-catalog')}. Our [website cost guide](/creative-industry-blog-pretoria/website-design-cost-pretoria-2026) explains what changes the price.`,
    },
    {
      q: 'How long will it take?',
      a: 'We do not give a standard timeline. Page count changes it, and so does how soon your content and your comments reach us.',
    },
    {
      q: 'Can you improve a website we already have?',
      a: 'Yes. If the problem is that nobody finds it, a technical SEO audit shows why. If it no longer fits the business, a rebuild is the answer, and we will say which of the two we think you need.',
    },
    {
      q: 'Who holds the domain and the logins?',
      a: 'Hosting and the domain are bought from a provider, and you pay that provider directly. The domain should be registered to you or your company, and you receive the administrator logins at launch.',
    },
  ],
  closingHeading: 'Send us the brief for your site',
  closing:
    'Send the brief in a few lines: what the business does and when the site must be live. A video call follows, then a written scope and a fixed quote. You may also like our guide to [choosing a web design company](/creative-industry-blog-pretoria/how-to-choose-a-web-design-company-pretoria).',
};

export default page;
