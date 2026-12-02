import type { AreaPage } from '@/data/area-pages';
import { rand } from '@/data/faqs/catalogue';

/**
 * East Rand web design: served remotely from the Pretoria studio. The owner
 * confirmed on 2026-11-30 that the studio is in person only in Pretoria and
 * remote everywhere else. No office, staff or phone number on the East Rand. Read the
 * rules at the top of area-pages.ts. Written for the East Rand on its own; do
 * not copy for another area. Drive times are approximate and match
 * graphic-design-east-rand.ts.
 */
const page: AreaPage = {
  slug: 'web-design-east-rand',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Gauteng',
  placeName: 'East Rand (Ekurhuleni)',
  linkLabel: 'Web design for East Rand businesses',
  metaTitle: 'Web Design East Rand: Kempton Park, Boksburg | WL CreationX',
  metaDescription:
    'Web design and catalogue sites for Kempton Park, Boksburg, Benoni and Germiston manufacturers and distributors, from a Pretoria studio founded in 2013.',
  eyebrow: 'Ekurhuleni · built in Pretoria, run remotely',
  h1: 'Web Design for East Rand Businesses',
  lead:
    'WL CreationX builds business websites, catalogue sites and online shops for manufacturers, distributors, freight agents and service firms in Kempton Park, Boksburg, Benoni and Germiston. We work with you remotely, by video call, WhatsApp and email, and our studio in Waterkloof Glen is about 35 to 50 minutes away if you would like to book a time to meet in person.',
  ctaLabel: 'Get an East Rand website quote',
  quickFacts: [
    { label: 'From our studio', value: 'About 35–50 min via the R21' },
    { label: 'Meetings', value: 'Video call, or at our Pretoria studio' },
    { label: 'Quotes', value: 'By page count and features' },
  ],
  introHeading: 'Websites for the part of Gauteng that makes and moves things',
  intro: [
    'The East Rand is where a large share of Gauteng manufactures, stores and ships goods. Factories in Isando, distributors in Boksburg, freight agents near OR Tambo, engineering works in Germiston and family-owned businesses in Benoni sell mostly to other businesses. Their buyers use a website to decide whether a supplier is serious, so the site has to answer practical questions quickly: what do you make or move, what are your capabilities, and who do I call?',
    'That calls for a different site from a restaurant or a boutique. Product and service pages need to be structured so a buyer can find a specific item. Contact details, delivery areas and operating hours need to be clear on every page. For a distributor, a catalogue with search and filtering often works better than a full online shop, because buyers phone or email to order.',
    'We quote by page count and features, not by the hour, so you know the price and the scope before work starts. A kick-off can happen on a video call. Send photos or a short walk-round video of the operation, which helps us write and structure the site properly, and book a time at our Pretoria studio if you would rather meet in person. After that, reviews happen on a private link and a short call.',
  ],
  servicesHeading: 'Website packages for East Rand businesses',
  servicesIntro:
    'The prices on the cards are the published rates.',
  services: [
    {
      title: 'A catalogue website for distributors and suppliers',
      priceId: 'website-catalog',
      body:
        'List your range with search and filtering so a buyer finds the right item without phoning first. Suited to distributors, engineering suppliers and wholesalers who take orders by phone or email.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Home, about, two or three service or product-line pages, and contact. Enough room for a manufacturer, a freight agent or a services firm to be found and trusted.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A nine-page business website',
      priceId: 'website-9',
      body:
        'For companies with several divisions or product lines, a certifications or quality page, and a team page. Each service gets its own page, which also gives search engines more specific pages to rank.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Nine-page website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For businesses that sell direct to trade or retail customers. The Basic package has an online store, a payment gateway and a product catalogue.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'Buyers search for suppliers by area, such as Boksburg or Kempton Park. Add this to a site if those searches matter to your business.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
    {
      title: 'Monthly website maintenance',
      priceId: 'maintenance-essential',
      body:
        'Software and plugin updates, security monitoring and monthly backups are handled for you each month, so nobody on the shop floor has to look after the site.',
      href: '/pricing/website-maintenance-pretoria',
      linkLabel: 'Website maintenance plans',
    },
  ],
  districtsHeading: 'East Rand nodes and what each needs',
  districtsIntro:
    'The type of site follows the type of business. East Rand projects run remotely, and our Pretoria studio is close if you want to meet.',
  districts: [
    {
      name: 'Kempton Park & Isando',
      note: 'The closest node, about 35 minutes from our studio. Manufacturing and distribution in Isando, plus offices and retail in Kempton Park. Catalogue and capability sites.',
    },
    {
      name: 'OR Tambo airport precinct',
      note: 'Freight and logistics agents, airport-related services and hospitality. Clear service pages, quote forms and contact details.',
    },
    {
      name: 'Boksburg',
      note: 'Engineering works, family-owned manufacturers and a busy trade and services sector. Practical product and service sites.',
    },
    {
      name: 'Benoni',
      note: 'Family firms, retailers and light industry. Simple, readable sites that are easy for the owner to update.',
    },
    {
      name: 'Germiston & Edenvale',
      note: 'Heavy and light industry, wholesalers and professional practices. Catalogue sites and service sites for corporate buyers.',
    },
  ],
  industriesHeading: 'Website notes for East Rand industries',
  industries: [
    {
      name: 'Manufacturing and engineering',
      body:
        'A procurement officer is looking for capabilities, materials, tolerances and a person to phone. Put those first, show real photos of your operation, and give each product line or process its own page.',
    },
    {
      name: 'Freight, logistics and airport services',
      body:
        'Buyers want to know quickly what you move, where, and how to get a quote. A short quote request form and your service areas on the first screen help, and so does making accreditation details easy to find.',
    },
    {
      name: 'Wholesalers and distributors',
      body:
        'Trade customers want to find the item, check the specification and place an order. A searchable catalogue, clear product names and downloadable data sheets do more than a polished home page.',
    },
    {
      name: 'Family-owned and retail businesses',
      body:
        'Customers look for your address, hours and what you sell. Make those obvious, keep the site simple, and set it up so the owner can change prices and photos without calling a developer.',
    },
  ],
  localWork: [],
  processHeading: 'How an East Rand website project runs',
  process: [
    {
      title: 'A kick-off on video, or at our studio',
      body: 'We go through what you make or move, who buys it and what content exists, then send a written scope with the pages, the features and a fixed price.',
    },
    {
      title: 'Design shared on a staging link',
      body: 'The design sits on a private link that opens on any of your devices. Changes come back in one marked-up PDF or on a call. Two rounds of changes are built into the quoted price.',
    },
    {
      title: 'Content, build and testing',
      body: 'A distributor sends the product list, and a manufacturer sends photos of the operation. We agree who supplies each piece and by when, and the site is tested on mobile and desktop before launch.',
    },
    {
      title: 'Launch and handover',
      body: 'The site goes live. Prices, photos and product pages can then be changed by the owner, because content management is part of the three-, six- and nine-page packages.',
    },
  ],
  faqs: [
    {
      q: 'Where are you based, and can we meet?',
      a: 'Our only studio is at 194 Bancor Ave, Waterkloof Glen, Pretoria, about 35 to 50 minutes from most of the East Rand via the R21. East Rand projects run remotely, and you can book a time to visit the studio. Outside Pretoria our work is done remotely.',
    },
    {
      q: 'Is there a WL CreationX office on the East Rand?',
      a: 'No. We have one studio, in Waterkloof Glen.',
    },
    {
      q: 'Should we get a catalogue website or an online shop?',
      a: 'If customers phone or email to order, a catalogue website is usually enough. If you want customers to pay online, you need an online shop. We will recommend the simpler option if it fits.',
    },
    {
      q: 'How much does a website cost?',
      a: `A nine-page site is ${rand('website-9')} and a catalogue website is ${rand('website-catalog')}. An online shop starts with the Basic package at ${rand('ecommerce')}. The provider charges separately for hosting and domain registration.`,
    },
    {
      q: 'How long will it take?',
      a: 'There is no standard timeline. The pages you choose, the product information you send and the speed of your comments all play a part.',
    },
    {
      q: 'Who holds the domain and the logins?',
      a: 'The domain should be registered to you or your company, and the administrator logins reach you when the site goes live.',
    },
  ],
  closingHeading: 'Let us scope your website',
  closing:
    'Tell us what the site has to do and when you need it live. We will arrange a call, or a time at the studio if you would rather meet, then send a written scope and a fixed quote.',
};

export default page;
