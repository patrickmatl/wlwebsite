import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Wedding and event invitation design, Pretoria. Prices come from the
 * catalogue (invitation-suite, greeting-card, certificate-design,
 * digital-flyer) through the rand helpers. The certificate line that promises
 * file fields is not shown (D2, OWNER-DECISIONS row 10). In person at the
 * studio, remote elsewhere. Printing is quoted separately. Do not copy this
 * entry for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Invitation design',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'wedding-and-event-invitation-design-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'Wedding and event invitation design in Pretoria',
  metaTitle: 'Wedding & Event Invitation Design Pretoria | WL CreationX',
  metaDescription:
    `Wedding and event invitation suites in Pretoria ${randInline('invitation-suite')}: invitation, RSVP and information cards, a WhatsApp version and print-ready files.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Wedding and Event Invitation Design in Pretoria',
  lead:
    'WL CreationX designs wedding and event invitations from the studio in Waterkloof Glen, Pretoria: a custom invitation, matching RSVP and information cards, a WhatsApp version for guests who will read it on their phones, and print-ready files set up for foil or emboss where you want it. Every suite is designed from scratch, not adapted from a template.',
  ctaLabel: 'Get an invitation quote',
  quickFacts: [
    { label: 'Invitation suite', value: rand('invitation-suite') },
    { label: 'Includes', value: 'Invite, RSVP card, WhatsApp version' },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'The invitation is the first thing your guests see of the day',
  intro: [
    'An invitation sets the tone for an occasion before anyone has arrived: formal or relaxed, traditional or modern, intimate or grand. It also has to do a practical job. Guests need to know the date, the time, the venue, what to wear, how to respond and by when, and they need to find that information at a glance.',
    'We design the whole set so the pieces belong together: the main invitation, an RSVP card, an information card for directions, accommodation or dress code, and a digital version that works on WhatsApp for the guests who will receive it on their phones. The artwork is prepared for the printer, including foil and emboss setup if you want a finish.',
    'The studio is in Pretoria, so couples and event planners in Pretoria and Centurion can arrange to come in and talk through the design. Clients elsewhere in South Africa can work with us by video call and email. Printing is bought from trade printers and quoted separately, since it depends on quantity, paper and finish.',
  ],
  servicesHeading: 'What we design',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Wedding and event invitation suite',
      priceId: 'invitation-suite',
      body:
        'Invitation concept and final artwork, RSVP and information card designs, a digital WhatsApp version and print-ready files with foil or emboss setup where needed. The price depends on how many pieces the suite needs, so ask before we quote.',
      href: '',
      linkLabel: '',
    },
    {
      title: 'Greeting and holiday cards',
      priceId: 'greeting-card',
      body:
        'Two unique options and one final concept with outside and inside artwork, a digital e-card version and print-ready files. Useful for company year-end cards and thank-you cards.',
      href: '',
      linkLabel: '',
    },
    {
      title: 'Digital and WhatsApp invitations',
      priceId: 'digital-flyer',
      body:
        'A single digital invitation or announcement designed for phones, for events where a full printed suite is not needed.',
      href: '',
      linkLabel: '',
    },
    {
      title: 'Certificates',
      priceId: 'certificate-design',
      body:
        'Certificates for awards, events and functions: two unique options and one final concept, with print-ready files and foil or seal setup where needed.',
      href: '',
      linkLabel: '',
    },
  ],
  districtsHeading: 'Where invitations are needed in Pretoria',
  districtsIntro:
    'Weddings, graduations and company functions each want a different tone.',
  districts: [
    {
      name: 'Waterkloof, Brooklyn and Lynnwood',
      note: 'Weddings, engagement parties and milestone birthdays.',
    },
    {
      name: 'Centurion and Pretoria East',
      note: 'Venue weddings, baby showers and corporate functions at lodges, wine farms and function venues.',
    },
    {
      name: 'Hatfield and the university area',
      note: 'Graduation functions, society events and formal dinners.',
    },
    {
      name: 'Menlyn and the corporate areas',
      note: 'Company year-end functions, product launches and award evenings.',
    },
  ],
  industriesHeading: 'Advice for different occasions',
  industries: [
    {
      name: 'Weddings',
      body:
        'Decide the tone first: traditional, modern, garden or formal. Send the full wording early, including both families\' names and the order of events, since the layout depends on it. Order the printing with time for proofs and for finishes such as foil.',
    },
    {
      name: 'Traditional and cultural ceremonies',
      body:
        'Tell us about wording, languages and any customs the design should respect. Check the wording with the families before layout, and the design can then follow it.',
    },
    {
      name: 'Corporate functions',
      body:
        'Use your brand colours and fonts, put the date, time, venue and RSVP details where they are easy to find, and add a QR code or link for responses. A digital version saves time.',
    },
    {
      name: 'Birthdays and baby showers',
      body:
        'Keep it simple and personal. A single digital invitation may be all you need, with a printed version for those who prefer it.',
    },
  ],
  localWork: [],
  processHeading: 'How an invitation project runs',
  process: [
    {
      title: 'Brief and wording',
      body: 'We agree the occasion, tone, colours and the pieces you need, and you send the full wording.',
    },
    {
      title: 'Design concept',
      body: 'We design the invitation concept, and you choose a direction.',
    },
    {
      title: 'The full suite',
      body: 'We design the RSVP and information cards and the digital version, and refine them within the rounds of changes in your quote.',
    },
    {
      title: 'Print-ready files',
      body: 'We prepare files for your printer, with foil or emboss setup where needed. Printing is quoted separately.',
    },
  ],
  faqs: [
    {
      q: 'How much does a wedding invitation suite cost?',
      a: `Our invitation suite starts ${randInline('invitation-suite')} and the final price depends on how many pieces the suite needs. It includes the invitation concept and final artwork, RSVP and information card designs, a digital WhatsApp version and print-ready files. Printing is separate.`,
    },
    {
      q: 'Is the design made from a template?',
      a: 'No. Every invitation is designed from scratch for you.',
    },
    {
      q: 'Can you design a WhatsApp version?',
      a: 'Yes, a digital WhatsApp version is part of the suite.',
    },
    {
      q: 'Do you print the invitations?',
      a: 'Printing is bought from trade printers and quoted separately, because it depends on quantity, paper and finish. We prepare the files and can manage it for you at a trade price plus a handling fee.',
    },
    {
      q: 'How early should I start?',
      a: 'As early as you can, once the date and venue are fixed. Allow time for design, proofs and printing, especially if you want foil or emboss.',
    },
  ],
  faqHeading: 'Questions about wedding and event invitations',
  closingHeading: 'Tell us about your occasion',
  closing:
    'Send the date, the number of guests and the pieces you need. We will confirm a fixed price, and you can arrange to come to the studio to talk it through.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/wedding-invitation-design-guide-south-africa', label: 'Wedding invitation design guide' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-files-for-print-south-africa', label: 'How to prepare artwork for print' },
    { href: '/creative-industry-blog-pretoria/flyer-design-tips-south-africa', label: 'Flyer design tips' },
  ],
};

export default page;
