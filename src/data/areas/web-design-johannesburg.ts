import type { AreaPage } from '@/data/area-pages';

/**
 * Johannesburg web design: served remotely from the Pretoria studio. The owner
 * confirmed on 2026-11-30 that the studio is in person only in Pretoria and
 * remote everywhere else. No office, staff or phone number in Johannesburg. Read the rules at the top
 * of area-pages.ts. Written for Johannesburg on its own; do not copy for
 * another city.
 */
const page: AreaPage = {
  slug: 'web-design-johannesburg',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Gauteng',
  placeName: 'Johannesburg',
  linkLabel: 'Web design in Johannesburg & Sandton',
  metaTitle: 'Web Design Johannesburg & Sandton | WL CreationX',
  metaDescription:
    'Web design and online shops for Johannesburg, Sandton and Randburg consultancies, suppliers and retailers, from a Pretoria studio founded in 2013.',
  eyebrow: 'Johannesburg & Sandton · from a Pretoria studio',
  h1: 'Web Design for Johannesburg & Sandton Businesses',
  lead:
    'Firms in Sandton, Rosebank, Randburg and the rest of Joburg can have a website or online shop built by WL CreationX without leaving the office. Briefs and reviews run over video, WhatsApp and email. Our studio sits in Waterkloof Glen, Pretoria, roughly 45 to 60 minutes up the N1, for anyone who prefers to sit across a table.',
  ctaLabel: 'Get a Johannesburg website quote',
  quickFacts: [
    { label: 'Distance', value: 'Pretoria, about 45–60 min up the N1' },
    { label: 'How it runs', value: 'Video briefs and a staging site' },
    { label: 'Pricing', value: 'One published price per page count' },
  ],
  introHeading: 'A Johannesburg website that is priced before it is built',
  intro: [
    'Joburg has more web agencies than any buyer has time to compare, so we keep the money side plain. Three, six and nine pages each have a fixed published rate, and a catalogue site or an online shop has its own. The figure is on this page before we have spoken.',
    'Much of the city trades business to business. A Sandton consultancy, a Midrand distributor, a Rosebank financial adviser or a company that wins work through tenders is checked online before anyone picks up the phone. The person checking wants a service they recognise, the names of the people they would deal with, some evidence of past work, and an enquiry route they can find in seconds.',
    'Being in Pretoria means a Joburg project runs at a distance. Day to day, that is a screen share with the staging site open and your team on the line. A meeting at the studio can be booked whenever a conversation in person would help.',
  ],
  servicesHeading: 'Website options for Johannesburg businesses',
  servicesIntro:
    'From the broad multi-service site down to a stand-alone audit. Amounts are the studio’s published rates per package.',
  services: [
    {
      title: 'A nine-page site for a multi-service firm',
      priceId: 'website-9',
      body:
        'A Sandton consultancy or a Rosebank advisory practice rarely sells just one thing. Nine pages gives every service an address of its own, with room left for the team, past work and contact, and each service page can then match a separate search.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Compare the website packages',
    },
    {
      title: 'A six-page site for a smaller practice',
      priceId: 'website-6',
      body:
        'Fits a Bryanston adviser or a Randburg practice with two or three services. It says what you do, who does it and how a client gets in touch, and SEO setup and analytics come with it.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'What the six-page package covers',
    },
    {
      title: 'An online shop for Joburg retailers',
      priceId: 'ecommerce',
      body:
        'Fourways and Randburg retailers who want national orders start on the Basic package: online store, product catalogue and payment gateway integration. Advanced and Premium are there once the range outgrows it.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'Online shop packages',
    },
    {
      title: 'A product catalogue for Midrand suppliers',
      priceId: 'website-catalog',
      body:
        'Distributors and industrial suppliers often need a searchable range more than a checkout. Products filter by type, each has a page, and orders placed over the phone or by email still land with your sales desk.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue site in detail',
    },
    {
      title: 'Client portals and internal tools',
      priceId: 'custom-web-app',
      body:
        'Some financial and professional firms need client logins or an admin area for staff. That is a custom web application, priced after a scoping conversation rather than off a list.',
      href: '/pricing/custom-development-pretoria',
      linkLabel: 'Portal and app pricing',
    },
    {
      title: 'An audit before a rebuild',
      priceId: 'seo-technical-audit',
      body:
        'When a site exists but nobody finds it, a technical SEO audit looks at speed, metadata and structure first. Sometimes the fixes are enough; sometimes the audit shows a rebuild is worth the money.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO audit pricing',
    },
  ],
  districtsHeading: 'Johannesburg business areas, one by one',
  districtsIntro:
    'The work is remote whichever part of the city you trade from. These are the areas where the brief tends to shift.',
  districts: [
    {
      name: 'Sandton & Rosebank',
      note: 'Head offices, financial firms and consultancies. Usually a credibility brief: tidy structure, named partners and a direct line to the right desk.',
    },
    {
      name: 'Randburg & Fourways',
      note: 'Service businesses on the way up, shops and practices. Often a first proper website, or a small shop alongside the store.',
    },
    {
      name: 'Bryanston & Rivonia',
      note: 'Owner-managed firms, property companies and advisers who want to change their own text and photos without asking anyone.',
    },
    {
      name: 'Midrand & Waterfall',
      note: 'Logistics, technology and distribution between the two metros. Capability statements and product ranges written for corporate procurement.',
    },
    {
      name: 'Johannesburg CBD & Braamfontein',
      note: 'Law firms, media houses and education providers with more than one audience, so the menu has to send each kind of visitor somewhere different.',
    },
  ],
  industriesHeading: 'Practical website notes for Johannesburg sectors',
  industries: [
    {
      name: 'Consultancies and professional services',
      body:
        'Before calling, a buyer tends to read two or three rival sites side by side. A page per service, real names and faces, and the kinds of problem you take on help yours survive that comparison. The enquiry form should be one click from anywhere.',
    },
    {
      name: 'Financial services',
      body:
        'Plain language earns trust here. Say who the advisers are and how a new client begins, and split each product onto its own page so it can be searched for on its own terms.',
    },
    {
      name: 'Industrial and engineering suppliers',
      body:
        'Procurement wants the specification sheet, the accreditation and a named contact. Lead with those, and let a catalogue structure carry the range.',
    },
    {
      name: 'Retail and e-commerce brands',
      body:
        'Shoppers leave when delivery costs are hidden or checkout drags. State delivery up front, keep checkout short and photograph products the same way so the range looks like one shop.',
    },
  ],
  localWork: [],
  processHeading: 'A Joburg project, step by step',
  process: [
    {
      title: 'Brief over video',
      body: 'Your team joins a video call, or comes to the Waterkloof Glen studio if that suits, and talks us through the services, the buyers and the material already on hand. We reply with a written scope that lists the pages and features beside a fixed price.',
    },
    {
      title: 'Screen-share reviews',
      body: 'The site takes shape on a private staging address. We walk through it with you on a shared screen, your team gathers its comments into one list, and the quote allows for two rounds of changes.',
    },
    {
      title: 'Go-live and logins',
      body: 'When the copy and images are in and the site has been checked on phones and desktops, it goes live and the administrator logins pass to you.',
    },
  ],
  faqs: [
    {
      q: 'Will we have to drive to Pretoria at any point?',
      a: 'No. Briefs, reviews and sign-off all happen over video, WhatsApp and email, and there is no Joburg office. The studio at 194 Bancor Ave, Waterkloof Glen, is about 45 to 60 minutes up the N1 if you would like to meet face to face.',
    },
    {
      q: 'Our firm sells several services. Should each have its own page?',
      a: 'Usually, yes. A buyer often searches for one specific service, and a page about only that service has a better chance of matching the search than a single list. The nine-page package leaves room for it.',
    },
    {
      q: 'Can you build a client login area for a financial or professional firm?',
      a: 'Yes, as a custom web application with user accounts, permissions and an admin area for your staff. It is scoped before a price is confirmed, because no two portals do the same job.',
    },
    {
      q: 'Our current site brings in nothing. Should we fix it or start again?',
      a: 'First find out why. A technical SEO audit points to speed, metadata or structure problems. If the content and design no longer fit the firm, starting over is the better spend. We will tell you which we would pick.',
    },
    {
      q: 'In whose name is the domain registered?',
      a: 'It should be registered to you or your company. Hosting and registration are paid to the provider rather than to us, and on launch day you are given the administrator logins.',
    },
  ],
  closingHeading: 'Tell us what the site is for',
  closing:
    'A short note on what the website must achieve and when it has to be live is enough. From there we arrange a call or a meeting in Waterkloof Glen, then put the scope and price in writing.',
};

export default page;
