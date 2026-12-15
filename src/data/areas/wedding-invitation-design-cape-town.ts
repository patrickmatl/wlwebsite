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
  linkLabel: 'Wedding invitations for Cape Town couples',
  metaTitle: 'Wedding Invitation Design Cape Town | WL CreationX',
  metaDescription:
    `Wedding invitations for Cape Town couples ${randInline('invitation-suite')}, with an information card for directions and accommodation and a WhatsApp version for guests far away.`,
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Wedding Invitation Design for Cape Town Couples',
  lead:
    'Winelands weddings, beach and mountain venues, city celebrations and destination weddings along the coast: WL CreationX designs custom invitation suites for couples in Cape Town and the Western Cape. You get the invitation, RSVP and information cards, a WhatsApp version and files ready for print. We work remotely from Pretoria, and you print with a printer near you.',
  ctaLabel: 'Get a Cape Town invitation quote',
  quickFacts: [
    { label: 'Where we work from', value: 'Pretoria, remotely' },
    { label: 'Proofs', value: 'PDFs by email, talked through on video' },
    { label: 'Suite design', value: rand('invitation-suite') },
  ],
  introHeading: 'Invitations for weddings at venues people travel to',
  intro: [
    'Cape Town couples are often marrying somewhere people travel to see: a wine farm in Stellenbosch or Franschhoek, a beach, a mountain-view venue, an old city building. Many guests come from other cities or countries, which changes what an invitation has to do. It must carry clear directions, accommodation and transport notes, and enough information for someone who has never been to the venue.',
    'That puts a lot of weight on the information card: directions from the airport, where to stay, transport between ceremony and reception. The main invitation can then stay clean, the RSVP card carries the deadline, and the WhatsApp version reaches guests overseas the day you send it. Each design starts from your venue and style, whether vineyard, coastal, garden or formal, and the print files include any foil or emboss setup you choose.',
    'Pretoria is a long way from the Cape, and an invitation does not need a meeting in person. We work by video call and email, and proofs arrive as PDFs. Printing is quoted separately, so you can use a Cape Town printer and handle the paper samples yourself.',
  ],
  servicesHeading: 'What Cape Town couples can order',
  servicesIntro:
    'Design prices from our list. Printing is quoted separately.',
  services: [
    {
      title: 'Wedding and event invitation suite',
      priceId: 'invitation-suite',
      body:
        'Built for guests who travel: the invitation, an RSVP card, an information card with directions and accommodation, a WhatsApp version for those abroad, and print files with foil or emboss where wanted. The number of pieces sets the price.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Invitation suites from our Pretoria studio',
    },
    {
      title: 'Digital invitation',
      priceId: 'digital-flyer',
      body:
        'One invitation sized for phones, for an engagement party, a kitchen tea or a relaxed get-together before the wedding.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Digital invitations',
    },
    {
      title: 'Thank-you and greeting cards',
      priceId: 'greeting-card',
      body:
        'Thank-you cards for after the honeymoon, with inside and outside artwork and a digital version to send to guests in other countries.',
      href: '/wedding-and-event-invitation-design-pretoria',
      linkLabel: 'Thank-you card design',
    },
    {
      title: 'Event signage',
      priceId: 'signage',
      body:
        'A welcome board at the estate gate and directional signs to the ceremony, in the same lettering as the invitation.',
      href: '/signage-design-cape-town',
      linkLabel: 'Signage design for Cape Town',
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
        'If the day includes a traditional or religious ceremony, send the wording in each language once the families have checked it, and say which customs the design should honour.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town invitation project runs',
  process: [
    {
      title: 'First call',
      body: 'On a video call we go over the venue, how guests will get there and the look you want. The wording follows by email.',
    },
    {
      title: 'Concept, then the rest of the set',
      body: 'A PDF concept comes first. Once you choose a direction, the RSVP card, information card and WhatsApp version follow, adjusted within the rounds of changes your quote includes.',
    },
    {
      title: 'Printing in the Cape',
      body: 'Print-ready files go to the Cape Town printer you choose, who quotes for the printing.',
    },
  ],
  faqs: [
    {
      q: 'Will we need to meet in person?',
      a: 'No, the work does not need it. WL CreationX has one studio, in Pretoria, and Western Cape invitations are designed by video call, email and PDF proofs. If you are ever in Gauteng, you are welcome to visit the studio.',
    },
    {
      q: 'What does an invitation suite cost?',
      a: `The suite is priced ${randInline('invitation-suite')}, and the number of pieces sets the final price. Printing is not included.`,
    },
    {
      q: 'Can I use a Cape Town printer?',
      a: 'Yes. Tell us who it is and we set the files up to their specification.',
    },
    {
      q: 'Many of our guests fly in. What should go on the information card?',
      a: 'Directions to the venue, where to stay, transport on the day and the RSVP deadline, sent early enough for guests to book flights and rooms. We lay it out so each detail is quick to find.',
    },
    {
      q: 'Some guests live overseas. How do they get the invitation?',
      a: 'The WhatsApp version in the suite can be sent to anyone with a phone, wherever they are. Write the date in words, so it cannot be misread in a country that orders dates differently.',
    },
  ],
  faqHeading: 'Cape Town wedding invitation questions',
  closingHeading: 'Tell us about your wedding',
  closing:
    'Send your date, your venue and the pieces you want, and we will book a video call and quote a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/wedding-invitation-design-guide-south-africa', label: 'Wedding invitation design guide' },
    { href: '/creative-industry-blog-pretoria/digital-wedding-invitations-and-whatsapp-guide', label: 'Digital wedding invitations guide' },
  ],
};

export default page;
