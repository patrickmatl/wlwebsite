import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Wedding and event invitation design, Johannesburg. REMOTE from the Pretoria
 * studio. Printing quoted separately. The certificate line that promises file
 * fields is not shown (D2, OWNER-DECISIONS row 10). Do not copy this entry for
 * another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Invitation design',
  coverage: 'remote',
  province: 'Gauteng',
  slug: 'wedding-invitation-design-johannesburg',
  placeName: 'Johannesburg',
  linkLabel: 'Wedding invitation design for Johannesburg couples',
  metaTitle: 'Wedding Invitation Design Johannesburg | WL CreationX',
  metaDescription:
    `Wedding and event invitations for Johannesburg ${randInline('invitation-suite')}, with RSVP and information cards for long guest lists. Proofs come as PDFs.`,
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Wedding and Event Invitation Design in Johannesburg',
  lead:
    'WL CreationX designs custom wedding and event invitations for couples and organisers in Johannesburg, Sandton and the surrounding metro: weddings at lodges, gardens and hotels, traditional ceremonies, engagement parties and corporate functions. Each suite includes an invitation, RSVP and information cards, a WhatsApp version and print-ready files. The studio is in Pretoria, so the work is done remotely.',
  ctaLabel: 'Get a Johannesburg invitation quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Video call, email, PDF proofs' },
    { label: 'Invitation suite', value: rand('invitation-suite') },
  ],
  introHeading: 'Big guest lists, many languages, and a lot of moving parts',
  intro: [
    'Johannesburg weddings and functions can be big. Guest lists can be long, families may come from several provinces and countries, and a single event can involve more than one ceremony: a traditional ceremony, a church or civil service, a reception. An invitation has to carry that complexity without looking crowded, and it may need to be read by people in more than one language.',
    'We design the suite to organise the information: a main invitation with the essentials, an RSVP card with a clear deadline and response route, and an information card for the programme, venues, dress and transport. A digital version for WhatsApp means the invitation reaches everyone quickly, which matters when the guest list is long and spread out. Corporate functions get the same care, with the host brand\'s colours and a link or QR code for responses.',
    'Johannesburg is close to our studio in Pretoria, but invitation design is a remote service. You send the wording and preferences, we send PDF proofs, and you review them on screen. Printing is quoted separately and can be done by a printer near you.',
  ],
  servicesHeading: 'Invitation services for Johannesburg clients',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Wedding and event invitation suite',
      priceId: 'invitation-suite',
      body:
        'Invitation concept and final artwork, RSVP and information card designs, a WhatsApp version and print-ready files with foil or emboss setup where needed. The price depends on how many pieces you need.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Wedding and event invitation design',
    },
    {
      title: 'Corporate function invitations',
      priceId: 'digital-flyer',
      body:
        'Digital invitations for launches, award evenings and year-end functions, designed in your brand and sized for phones.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Wedding and event invitation design',
    },
    {
      title: 'Certificates',
      priceId: 'certificate-design',
      body:
        'Award certificates for functions: two unique options and one final concept, with print-ready files and foil or seal setup where needed.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Wedding and event invitation design',
    },
    {
      title: 'Event banners',
      priceId: 'pullup-banner',
      body:
        'Welcome banners, designed to match the invitation.',
      href: '/banner-design-pretoria',
      linkLabel: 'Banner design',
    },
  ],
  districtsHeading: 'Where Johannesburg celebrations come from',
  districtsIntro:
    'Hotel, lodge and traditional ceremonies each have a different programme to fit on a card.',
  districts: [
    {
      name: 'Sandton, Bryanston and Rosebank',
      note: 'Hotel and garden weddings, corporate launches and formal dinners with polished, premium invitations.',
    },
    {
      name: 'The northern suburbs: Fourways, Randburg and Lonehill',
      note: 'Lodge and garden venues, birthdays and engagement parties, often with modern styles.',
    },
    {
      name: 'Soweto and the south',
      note: 'Large family and traditional celebrations with invitations that carry the programme and several languages.',
    },
    {
      name: 'The East Rand and Midrand',
      note: 'Venue weddings and community events with big guest lists.',
    },
    {
      name: 'Roodepoort and the West Rand',
      note: 'Garden and church weddings and family functions.',
    },
  ],
  industriesHeading: 'Advice for Johannesburg events',
  industries: [
    {
      name: 'Large weddings',
      body:
        'Plan the information, not just the design. Decide which details belong on the invitation and which on an information card, and set an RSVP deadline early enough to confirm numbers with the venue.',
    },
    {
      name: 'Traditional and multi-ceremony events',
      body:
        'List each ceremony, its time and its venue clearly, and tell us the languages. Confirm wording with the families before layout.',
    },
    {
      name: 'Corporate functions',
      body:
        'Use brand colours and fonts, give the date, time, venue and RSVP route prominence, and add a link or QR code for responses.',
    },
    {
      name: 'Long guest lists',
      body:
        'A digital version saves time and printing for guests who live far away or who are less likely to need a card.',
    },
  ],
  localWork: [],
  processHeading: 'How a Johannesburg invitation project runs',
  process: [
    {
      title: 'Brief by video call',
      body: 'We talk through the occasion, the style and the pieces you need. You send the wording.',
    },
    {
      title: 'Design concept',
      body: 'A concept as a PDF. You choose a direction.',
    },
    {
      title: 'The full suite',
      body: 'RSVP and information cards and the digital version, refined within the rounds of changes in your quote.',
    },
    {
      title: 'Files for your printer',
      body: 'Print-ready files for your printer. Printing is quoted separately.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. Invitation design is done remotely. If a meeting is needed, it can be arranged by agreement, with travel costed and agreed first.',
    },
    {
      q: 'How much does a wedding invitation suite cost?',
      a: `${rand('invitation-suite')}, and the final price depends on the number of pieces. Printing is separate.`,
    },
    {
      q: 'Can the invitation be in more than one language?',
      a: 'We can lay out wording you supply in more than one language. We do not provide translation, so have it checked before layout.',
    },
    {
      q: 'Can you design a WhatsApp invitation?',
      a: 'Yes, a WhatsApp version is part of the wedding and event suite.',
    },
  ],
  faqHeading: 'Questions about invitations for Johannesburg events',
  closingHeading: 'Tell us about your event',
  closing:
    'Send the date, the venue and the pieces you need. We will set up a video call and confirm a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/wedding-invitation-design-guide-south-africa', label: 'Wedding invitation design guide' },
    { href: '/creative-industry-blog-pretoria/digital-wedding-invitations-and-whatsapp-guide', label: 'Digital wedding invitations guide' },
  ],
};

export default page;
