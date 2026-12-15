import type { AreaPage } from '@/data/area-pages';

/**
 * Bloemfontein web design: served remotely from the Pretoria studio, with
 * in-person meetings at the studio. No office, staff or phone number in
 * Bloemfontein. Read the rules at the top of area-pages.ts. Written for
 * Bloemfontein on its own; do not copy for another city.
 */
const page: AreaPage = {
  slug: 'web-design-bloemfontein',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Free State',
  placeName: 'Bloemfontein',
  linkLabel: 'Web design for Bloemfontein businesses',
  metaTitle: 'Web Design for Bloemfontein Businesses | WL CreationX',
  metaDescription:
    'Web design for Bloemfontein law practices, medical rooms, schools and agricultural suppliers. Scope and price agreed in writing, built remotely in Pretoria.',
  eyebrow: 'Bloemfontein · designed up the N1 in Pretoria',
  h1: 'Web Design for Bloemfontein Businesses',
  lead:
    'In Bloemfontein a new client usually comes through a recommendation, and then looks the firm up before phoning. WL CreationX designs the site they land on, for law practices, medical rooms, schools, agricultural suppliers and owner-run companies across the city. Our only studio is in Pretoria, so drafts reach you as a link, and questions get settled on a video call, by email or over WhatsApp.',
  ctaLabel: 'Get a Bloemfontein website quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria, not Bloemfontein' },
    { label: 'Suits', value: 'Practices, schools, Free State suppliers' },
    { label: 'Feedback', value: 'Draft link, WhatsApp or email' },
  ],
  introHeading: 'A website for a city where word of mouth still matters',
  intro: [
    'Bloemfontein is a city of professional practices, schools, government offices and agricultural businesses, and much of its trade still runs on referrals. A website in this market has a specific job: when someone has been recommended your firm, they look you up before they phone, and what they find in thirty seconds decides whether they do. That means clear services, the people behind them, your location and hours, and a phone number or enquiry form that is easy to find.',
    'The second job is search. Someone without a referral types the service and often the suburb, “dentist Westdene” or “attorney Bloemfontein”, so each line of work needs its own page with plain wording that matches how people ask.',
    'None of this needs us in the Free State, so the work is remote. Once the brief is agreed in writing, the build is shared with you as it grows, and anyone driving to Gauteng can arrange to stop at the studio in Waterkloof Glen.',
  ],
  servicesHeading: 'Website packages for Bloemfontein businesses',
  servicesIntro:
    'Practices tend to start with the six-page site; suppliers with large ranges look at the catalogue. Prices sit on each card.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Room for a practice to give its attorneys or doctors a page, split its main areas of work, and still keep an about page and a contact page with the rooms’ address and hours.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Compare the six-page package',
    },
    {
      title: 'A starter business website',
      priceId: 'website',
      body:
        'For a sole practitioner who has just opened rooms in Westdene, or a tradesman in Langenhoven Park: one page that says what you offer, one that introduces you, one to make contact. Grow it later.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Starter website detail',
    },
    {
      title: 'A catalogue website for suppliers',
      priceId: 'website-catalog',
      body:
        'Hamilton and Shannon suppliers of feed, seed, spares and equipment can show the full range, searchable and filtered by type. A buyer finds the part, then phones the order through.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'How the catalogue site works',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'A Free State producer selling to buyers in other provinces needs a checkout, not an enquiry form. Basic covers the store, the product listings and a connected payment gateway.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'Online shop packages',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'Aimed at the searches that name a suburb or the city alongside the service, which is how a patient or a client without a referral tends to look.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'Local SEO pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'Medical rooms and schools take names, numbers and sometimes more through their forms. We add the privacy policy, cookie consent and data handling notices; your own adviser confirms what your profession requires.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'What POPIA set-up includes',
    },
  ],
  districtsHeading: 'Where Bloemfontein’s businesses are based',
  districtsIntro:
    'Whichever suburb your rooms or yard are in, the rate stays the same. What changes is what the site should lead with.',
  districts: [
    {
      name: 'Bloemfontein CBD',
      note: 'Law firms, government-facing businesses and long-established professional practices. Clear, conservative sites that build trust.',
    },
    {
      name: 'Westdene & Second Avenue',
      note: 'Medical rooms, dentists and small professional firms. Sites with services, practitioners, hours and a booking or call route up front.',
    },
    {
      name: 'Brandwag & the university area',
      note: 'Student-facing businesses, tutoring, accommodation and education providers. Sites that load fast on a phone and answer a student’s first questions.',
    },
    {
      name: 'Langenhoven Park & Willows',
      note: 'Owner-run retailers, builders and service trades. Simple sites with a gallery of work and an enquiry form.',
    },
    {
      name: 'Hamilton & Shannon',
      note: 'Light industrial, equipment and agricultural suppliers. Catalogue-style sites for buyers who know what they are looking for.',
    },
  ],
  industriesHeading: 'What Bloemfontein’s sectors need from a website',
  industries: [
    {
      name: 'Legal and professional practices',
      body:
        'Clients usually arrive on a referral and check you out before calling. Name the attorneys or practitioners, list the areas of work each handles, and keep the address and a tappable number on every page.',
    },
    {
      name: 'Agricultural suppliers and services',
      body:
        'Someone looking for a part, a feed or a service wants the range and a phone number. Give each product group its own page, keep the pages light for a weak signal, and make the number tappable.',
    },
    {
      name: 'Education and training',
      body:
        'A parent comparing schools wants fees, term dates and the application steps without hunting for them. Put them on one page and update it each term, because last year’s dates send enquiries elsewhere.',
    },
    {
      name: 'Medical and wellness practices',
      body:
        'A new patient wants to know who the practitioner is, where the rooms are and how to book. Put the name and the booking route first, then give each treatment a page that a search engine can match to the treatment’s name.',
    },
  ],
  localWork: [],
  processHeading: 'Working with a Pretoria studio from Bloemfontein',
  process: [
    {
      title: 'Brief by phone or video',
      body: 'Tell us who refers clients to you, what they ask on the first call and what you already have in writing. From that we send an email setting out the pages, what each one does and the fixed price.',
    },
    {
      title: 'Drafts you can open anywhere',
      body: 'Each draft arrives as a link. Partners or the school board can look between appointments and reply by email or WhatsApp. The quote covers two rounds of changes.',
    },
    {
      title: 'Profiles, fees and photos',
      body: 'This is usually the slow part for a practice or a school, so we list every item needed, from practitioner bios to the current fee schedule, and agree dates for each.',
    },
    {
      title: 'Live, and yours to keep current',
      body: 'After launch your staff can change hours, fees and staff pages through the content management system that comes with the three-, six- and nine-page sites.',
    },
  ],
  faqs: [
    {
      q: 'Do we ever need to come to Pretoria?',
      a: 'No. Bloemfontein projects run on calls, email and links, and nobody from WL CreationX is based in the Free State. If you are in Gauteng anyway, phone ahead and we can meet at the studio in Waterkloof Glen.',
    },
    {
      q: 'Can each attorney or doctor have a page of their own?',
      a: 'Yes. A page per practitioner, with their areas of work or treatments, is one of the best uses of the six- or nine-page package, because referred clients often search for the person by name.',
    },
    {
      q: 'Our school changes fees and term dates every year. Can we update them ourselves?',
      a: 'Yes. The three-, six- and nine-page sites include content management, so the office can replace the fee schedule and the calendar without asking us.',
    },
    {
      q: 'Should a farm supplier choose a catalogue site or an online shop?',
      a: 'If your buyers phone to check stock, ask about delivery or run an account, the catalogue site fits: they find the product and call. If they can choose and pay without speaking to you, an online shop is the better fit. Both are priced on the cards above.',
    },
    {
      q: 'Why not use a designer in Bloemfontein?',
      a: 'A local designer is a fair choice if you want to meet often. What we offer is a fixed price for a stated number of pages, the brief in writing before work starts, and a studio that has been running since 2013.',
    },
  ],
  closingHeading: 'Send a note about your practice or business',
  closing:
    'Tell us how clients find you today and what you want them to see when they look you up. We reply with a call time, then the brief and a fixed quote in writing.',
};

export default page;
