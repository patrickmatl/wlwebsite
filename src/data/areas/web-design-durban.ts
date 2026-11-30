import type { AreaPage } from '@/data/area-pages';

/**
 * Durban web design: served remotely from the Pretoria studio, with in-person
 * meetings at the studio for clients who are in Gauteng. No office, staff or
 * phone number in Durban. Read the rules at the top of area-pages.ts. Written
 * for Durban on its own; do not copy for another city.
 */
const page: AreaPage = {
  slug: 'web-design-durban',
  kind: 'web-design',
  coverage: 'remote',
  province: 'KwaZulu-Natal',
  placeName: 'Durban',
  linkLabel: 'Web design for Durban businesses',
  metaTitle: 'Web Design for Durban Businesses | WL CreationX',
  metaDescription:
    'Business websites, online shops and catalogue sites for Durban and Umhlanga companies, built remotely by our Pretoria studio at published prices.',
  eyebrow: 'Durban · built in Pretoria, run remotely',
  h1: 'Web Design for Durban Businesses',
  lead:
    'WL CreationX builds websites and online shops for Durban, Umhlanga and Pinetown businesses from our Pretoria studio. Scope and price are fixed in writing before we start, reviews happen on video call and WhatsApp, and our studio is open to you whenever your business brings you to Gauteng.',
  ctaLabel: 'Get a Durban website quote',
  quickFacts: [
    { label: 'Where we are', value: 'One studio, in Pretoria' },
    { label: 'Reviews', value: 'Video call, WhatsApp, email' },
    { label: 'Typical build', value: 'One to four weeks once content is ready' },
  ],
  introHeading: 'A Durban website without the guesswork on price',
  intro: [
    'Durban businesses move freight, host visitors, manufacture, and run professional practices, and each of those needs a different kind of website. A logistics company needs a site that a procurement officer can read in two minutes. A guest house needs a booking route that works on a phone. A manufacturer in Pinetown needs a catalogue that trade buyers can search.',
    'We build all of these from Pretoria, remotely, and quote by page count and features instead of by the hour. You get a written scope that lists every page and feature, a private staging link to review the work on your own devices, and a fixed price you can approve before anything starts. Durban is a long way from our studio, so we have built the routine around video calls, clear written briefs and marked-up proofs.',
    'You keep control of the important things. Your domain is registered in your name, you get the administrator logins at handover, and the site belongs to your business once it is paid for.',
  ],
  servicesHeading: 'Websites Durban businesses ask us to build',
  servicesIntro:
    'Ordered by how often we are asked. Each price is the published rate for that package.',
  services: [
    {
      title: 'A business website for a service company',
      priceId: 'website-6',
      body:
        'Six pages is the usual size for a Durban firm: home, about, two service pages, a case-study or portfolio page and contact. Written so a buyer can see what you do, where you operate and how to reach you, with search set-up and analytics done before launch.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'A catalogue site for manufacturers and distributors',
      priceId: 'website-catalog',
      body:
        'Trade buyers want to find the right product, check the specification and call. A catalogue website with search and filtering does that without the cost of a full online shop.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For retailers and producers who want to sell beyond KwaZulu-Natal. The Basic package includes the store, the catalogue and the payment gateway, and larger shops can move up to the Advanced or Premium packages.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'A mobile-first website',
      priceId: 'mobile-first-site',
      body:
        'Tourism and hospitality sites are mostly opened on phones by people who are already on the move. A mobile-first build starts from the small screen and scales up, instead of shrinking a desktop design.',
      href: '/pricing/mobile-solutions-pretoria',
      linkLabel: 'Mobile solutions pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'A privacy policy, a cookie consent banner and data handling notices for any site that collects personal information through forms or tracking. This is practical set-up, not legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA compliance set-up',
    },
    {
      title: 'Monthly website maintenance',
      priceId: 'maintenance-essential',
      body:
        'Software updates, security monitoring and monthly backups, so the site stays up to date without anyone on your team having to remember.',
      href: '/pricing/website-maintenance-pretoria',
      linkLabel: 'Website maintenance plans',
    },
  ],
  districtsHeading: 'Durban business areas we build for',
  districtsIntro:
    'The metro is spread out, and the type of site follows the type of business. Because we work remotely, your suburb never changes the price.',
  districts: [
    {
      name: 'Umhlanga & Gateway',
      note: 'Regional offices, property and financial firms, medical and retail businesses. Service sites that explain a few offerings clearly.',
    },
    {
      name: 'Durban CBD & the Point',
      note: 'Shipping and logistics agents, legal practices and hospitality. Straightforward, fast-loading sites with a clear contact route.',
    },
    {
      name: 'Westville & Pinetown',
      note: 'Professional practices, manufacturers and trade suppliers. Practical catalogue and service sites for trade and local customers.',
    },
    {
      name: 'Durban North & La Lucia',
      note: 'Owner-run practices, schools and small retailers. Readable sites that are easy for the owner to keep updated.',
    },
    {
      name: 'Prospecton & Jacobs',
      note: 'Industrial and distribution businesses. Catalogue and capability sites aimed at buyers and procurement teams.',
    },
  ],
  industriesHeading: 'Practical website notes for Durban sectors',
  industries: [
    {
      name: 'Shipping, freight and logistics',
      body:
        'Buyers want to know quickly what you move, where, and how to get a quote. Put the services, the regions and a quote request form on the first screen, and keep any compliance or accreditation information easy to find.',
    },
    {
      name: 'Tourism and hospitality',
      body:
        'Most visitors read on a phone, so keep the booking or enquiry button within reach and make prices, rooms or experiences clear in plain English. Update seasonal information on a schedule, not when someone complains it is out of date.',
    },
    {
      name: 'Manufacturing and trade supply',
      body:
        'A trade buyer is looking for a specification and a phone number. A catalogue with search, clear product names and downloadable data sheets does more than a polished home page.',
    },
    {
      name: 'Professional and medical practices',
      body:
        'New patients and clients look for the practice name, location, hours and how to book. Make those the first thing visible, and give each service or practitioner a page of its own.',
    },
  ],
  localWork: [],
  processHeading: 'How a remote Durban website project runs',
  process: [
    {
      title: 'A video call and a written scope',
      body: 'We go through your business, your customers and the content you already have. A written scope follows by email, with the pages, the features and a fixed price.',
    },
    {
      title: 'Design shared on a staging link',
      body: 'You review the site on a private link, on your own phone and laptop, and send changes as a marked-up PDF or on WhatsApp.',
    },
    {
      title: 'Content, build and testing',
      body: 'We agree who supplies which text and photos and by when, because content is the usual source of delay. The finished site is tested on mobile and desktop before launch.',
    },
    {
      title: 'Launch, training and handover',
      body: 'We take the site live, train you to edit it and hand over the administrator logins. Your domain and hosting accounts stay in your name.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Durban?',
      a: 'No. Our only studio is at 194 Bancor Ave, Waterkloof Glen, Pretoria. We have no staff, phone line or meeting room in Durban. Durban websites are built remotely by the same team that serves our Pretoria clients, and you are welcome to meet us at the studio when you are in Gauteng.',
    },
    {
      q: 'Do Durban clients pay a different price?',
      a: 'No. The published package prices are the same everywhere. Hosting and domain registration are paid separately to the provider.',
    },
    {
      q: 'How long will my website take?',
      a: 'Most projects take one to four weeks once your content is ready. Catalogue and e-commerce sites take longer. A rush service is available at 50% on top of the package price for delivery in five to seven business days.',
    },
    {
      q: 'Can you build a site for a business that mainly serves Umhlanga or Westville customers?',
      a: 'Yes. We set up the business details and on-page signals that tell search engines where you work, and offer local SEO set-up if you want more help being found locally.',
    },
    {
      q: 'Will I be able to edit the site myself?',
      a: 'Yes. Sites are built on a content management system, and training is included. You can change text, swap images and add pages without touching code.',
    },
    {
      q: 'Who owns the website and the domain?',
      a: 'You do. The domain should be in your name or your company name, and at handover you receive the administrator logins. The design belongs to your business once the project is paid for.',
    },
  ],
  closingHeading: 'Tell us what your website has to do',
  closing:
    'Send a short note on your business and when you need the site live. We will arrange a video call, then send a written scope and a fixed quote you can approve from Durban.',
};

export default page;
