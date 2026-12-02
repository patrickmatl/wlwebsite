import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Wedding and event invitation design, Cape Town. REMOTE from the Pretoria
 * studio. Printing quoted separately. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Invitation design',
  coverage: 'remote',
  province: 'Western Cape',
  slug: 'wedding-invitation-design-cape-town',
  placeName: 'Cape Town',
  linkLabel: 'Wedding invitation design for Cape Town couples',
  metaTitle: 'Wedding Invitation Design Cape Town | WL CreationX',
  metaDescription:
    `Wedding invitations for Cape Town couples ${randInline('invitation-suite')}, with an information card for directions and accommodation and a WhatsApp version for guests far away.`,
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Wedding Invitation Design for Cape Town Couples',
  lead:
    'WL CreationX designs custom wedding invitations for couples in Cape Town and the Western Cape: winelands weddings, beach and mountain venues, city celebrations and destination weddings. Each suite includes an invitation, RSVP and information cards, a WhatsApp version and print-ready files. The studio is in Pretoria, so the design is done remotely, and you print locally.',
  ctaLabel: 'Get a Cape Town invitation quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Video call, email, PDF proofs' },
    { label: 'Invitation suite', value: rand('invitation-suite') },
  ],
  introHeading: 'Invitations for weddings at venues people travel to',
  intro: [
    'Cape Town couples are often marrying somewhere people travel to see: a wine farm in Stellenbosch or Franschhoek, a beach, a mountain-view venue, an old city building. Many guests come from other cities or countries, which changes what an invitation has to do. It must carry clear directions, accommodation and transport notes, and enough information for someone who has never been to the venue.',
    'We design the invitation as part of a set: the main card, an RSVP card, and an information card with the practical details, plus a digital version for WhatsApp so that guests far away can receive it on their phones. The design is drawn from scratch around your venue and style, whether that is garden, coastal, vineyard or formal, and the files are prepared for your printer, with foil or emboss setup if you want a finish.',
    'Cape Town to our Pretoria studio is a long way, and nothing about invitation design needs the trip. We work by video call, and you receive PDF proofs. Printing is bought from trade printers and quoted separately, so you can use a Cape Town printer and see paper samples in person.',
  ],
  servicesHeading: 'Invitation services for Cape Town couples',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Wedding and event invitation suite',
      priceId: 'invitation-suite',
      body:
        'The full suite: invitation concept and final artwork, RSVP and information card designs, a WhatsApp version for guests who are far away, and print-ready files with foil or emboss setup where needed. The price depends on how many pieces you need.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Wedding and event invitation design',
    },
    {
      title: 'Digital invitation',
      priceId: 'digital-flyer',
      body:
        'A single digital invitation for phones, suited to engagements, showers and relaxed celebrations.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Wedding and event invitation design',
    },
    {
      title: 'Thank-you and greeting cards',
      priceId: 'greeting-card',
      body:
        'Matching thank-you cards after the day, with outside and inside artwork and a digital version.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Wedding and event invitation design',
    },
    {
      title: 'Event signage',
      priceId: 'signage',
      body:
        'Welcome boards and directional signs for the day, designed to match the invitation.',
      href: '/signage-design-cape-town',
      linkLabel: 'Signage design in Cape Town',
    },
  ],
  districtsHeading: 'Where Cape Town weddings happen',
  districtsIntro:
    'Winelands, beach and city venues each set the tone of the invitation.',
  districts: [
    {
      name: 'Stellenbosch, Franschhoek and Paarl',
      note: 'Winelands weddings, often with guests staying over and travelling in, so directions and accommodation notes matter.',
    },
    {
      name: 'The Atlantic Seaboard and Camps Bay',
      note: 'Sea-view and beach celebrations with a light, modern look.',
    },
    {
      name: 'The City Bowl and Gardens',
      note: 'City venues and historic buildings, often with a formal or design-led style.',
    },
    {
      name: 'The Southern Suburbs and Constantia',
      note: 'Garden and estate weddings with traditional, elegant invitations.',
    },
    {
      name: 'The Garden Route and West Coast',
      note: 'Destination weddings for guests travelling from other provinces and countries.',
    },
  ],
  industriesHeading: 'Advice for Cape Town weddings',
  industries: [
    {
      name: 'Winelands and destination weddings',
      body:
        'Include travel and accommodation details on an information card, and a map. Tell guests early, since many will need to book flights and rooms.',
    },
    {
      name: 'Outdoor weddings',
      body:
        'Mention a plan for weather where it matters, and think about dress guidance for the setting, such as shoes for gravel or grass.',
    },
    {
      name: 'International guests',
      body:
        'Write the date in an unambiguous way, give the time zone in context and consider a digital version guests can open on their phones.',
    },
    {
      name: 'Traditional and cultural ceremonies',
      body:
        'Tell us about wording, languages and customs the design should respect, and check the wording with the families before layout.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town invitation project runs',
  process: [
    {
      title: 'Brief by video call',
      body: 'We talk through the venue, the style and the pieces you need. You send the wording.',
    },
    {
      title: 'Design concept',
      body: 'A concept as a PDF. You choose a direction.',
    },
    {
      title: 'The full suite',
      body: 'The RSVP and information cards and the digital version follow, refined within the rounds of changes in your quote.',
    },
    {
      title: 'Files for your printer',
      body: 'Print-ready files for your local printer. Printing is quoted separately.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Cape Town?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. Invitation design is done remotely, by video call, email and PDF proofs.',
    },
    {
      q: 'How much does a wedding invitation suite cost?',
      a: `${rand('invitation-suite')}, depending on how many pieces the suite needs. It includes the invitation concept and final artwork, RSVP and information card designs, a WhatsApp version and print-ready files. Printing is separate.`,
    },
    {
      q: 'Can I use a Cape Town printer?',
      a: 'Yes. We prepare print-ready files to your printer\'s specification.',
    },
    {
      q: 'Is the design a template?',
      a: 'No. Every invitation is designed from scratch.',
    },
  ],
  faqHeading: 'Questions about wedding invitations for Cape Town couples',
  closingHeading: 'Tell us about your wedding',
  closing:
    'Tell us the date and venue and which pieces you need. We will arrange a video call and confirm a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/wedding-invitation-design-guide-south-africa', label: 'Wedding invitation design guide' },
    { href: '/creative-industry-blog-pretoria/digital-wedding-invitations-and-whatsapp-guide', label: 'Digital wedding invitations guide' },
  ],
};

export default page;
