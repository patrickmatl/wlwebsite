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
  linkLabel: 'Johannesburg wedding and event invitations',
  metaTitle: 'Wedding Invitation Design Johannesburg | WL CreationX',
  metaDescription:
    `Wedding and event invitations for Johannesburg ${randInline('invitation-suite')}, with RSVP and information cards for long guest lists. Proofs come as PDFs.`,
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Wedding and Event Invitation Design in Johannesburg',
  lead:
    'Lodge, garden and hotel weddings, traditional ceremonies, engagement parties and company functions across Johannesburg and Sandton: WL CreationX designs the invitations for all of them, remotely from our Pretoria studio. A suite covers the main invitation, RSVP and information cards, a WhatsApp version and print-ready files.',
  ctaLabel: 'Get a Johannesburg invitation quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria, working remotely' },
    { label: 'Proofs', value: 'PDFs you check on screen' },
    { label: 'Invitation suite design', value: rand('invitation-suite') },
  ],
  introHeading: 'Big guest lists, many languages, and a lot of moving parts',
  intro: [
    'Johannesburg weddings and functions can be big. Guest lists can be long, families may come from several provinces and countries, and a single event can involve more than one ceremony: a traditional ceremony, a church or civil service, a reception. An invitation has to carry that complexity without looking crowded, and it may need to be read by people in more than one language.',
    'We design the suite to organise the information: a main invitation with the essentials, an RSVP card with a clear deadline and response route, and an information card for the programme, venues, dress and transport. A digital version for WhatsApp means the invitation reaches everyone quickly, which matters when the guest list is long and spread out. Corporate functions get the same care, with the host brand\'s colours and a link or QR code for responses.',
    'Our studio is in Pretoria, near enough, yet the work runs remotely. You send the wording and your preferences, and the proofs come back as PDFs to check on screen. Printing is quoted separately and can be done by any printer near you.',
  ],
  servicesHeading: 'Invitation services for Johannesburg clients',
  servicesIntro:
    'From the price list. Printing is extra.',
  services: [
    {
      title: 'Wedding and event invitation suite',
      priceId: 'invitation-suite',
      body:
        'Sized for long guest lists and more than one ceremony: a main invitation, an RSVP card with a firm deadline, an information card for the programme and venues, a WhatsApp version and print-ready files, with foil or emboss setup if wanted. The piece count sets the price.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Invitation suite design',
    },
    {
      title: 'Corporate function invitations',
      priceId: 'digital-flyer',
      body:
        'Phone-sized invitations for Sandton launches, award evenings and year-end functions, in the company\'s colours and type.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Event invitation design',
    },
    {
      title: 'Certificates',
      priceId: 'certificate-design',
      body:
        'Award certificates handed out at the same function: two options to start, one final concept, print-ready files and foil or seal setup if needed.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Certificate design',
    },
    {
      title: 'Event banners',
      priceId: 'pullup-banner',
      body:
        'A welcome banner at the entrance, matched to the invitation.',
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
        'Give each ceremony its own line with a time and a venue, name the languages the card must carry, and have the families approve the text before it is laid out.',
    },
    {
      name: 'Corporate functions',
      body:
        'Let the company\'s colours and type carry the look, make the RSVP route the most visible line after the date and venue, and add a QR code that opens the response form.',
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
      title: 'Gather the details',
      body: 'Send the full programme, each venue, the guest count, the languages and the pieces you want. A short video call settles the style.',
    },
    {
      title: 'Proof on screen',
      body: 'You review the invitation concept as a PDF and choose a direction. The RSVP and information cards and the digital version follow, refined within the rounds of changes in your quote.',
    },
    {
      title: 'Print and send',
      body: 'Final files go to a printer near you, quoted separately, and you can send the WhatsApp version to guests as soon as it is approved.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Johannesburg?',
      a: 'No. The only studio is in Pretoria, on Bancor Avenue, and Johannesburg invitations are designed remotely. A meeting can be arranged if one is needed, with travel costed and agreed first, or you can come to the studio.',
    },
    {
      q: 'What does an invitation suite cost?',
      a: `${rand('invitation-suite')} for the suite; the more pieces it needs, the higher the final price. Printing is extra.`,
    },
    {
      q: 'Can the invitation be in more than one language?',
      a: 'We can lay out wording you supply in more than one language. We do not provide translation, so have it checked before layout.',
    },
    {
      q: 'We have a traditional ceremony and a church service. Will it all fit?',
      a: 'The main invitation can carry the essentials while the information card lists each ceremony with its time and venue. We lay out the wording you supply, so have the families approve it first.',
    },
    {
      q: 'Can you design invitations for a company function?',
      a: 'Yes. Launches, award evenings and year-end functions get a digital invitation in your brand, and award certificates and a welcome banner can be designed to match.',
    },
  ],
  faqHeading: 'Johannesburg wedding and event invitation questions',
  closingHeading: 'Tell us about your event',
  closing:
    'Tell us the date, the ceremonies and roughly how many guests are coming, and we will arrange a video call and a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/wedding-invitation-design-guide-south-africa', label: 'Wedding invitation design guide' },
    { href: '/creative-industry-blog-pretoria/digital-wedding-invitations-and-whatsapp-guide', label: 'Digital wedding invitations guide' },
  ],
};

export default page;
