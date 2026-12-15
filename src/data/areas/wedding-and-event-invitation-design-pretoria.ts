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
        'For a garden wedding in Waterkloof or a venue wedding in Centurion: the invitation concept and final artwork, RSVP and information cards, a WhatsApp version and print-ready files, with foil or emboss set up where you want it. How many pieces the suite needs sets the price, so tell us before we quote.',
      href: '',
      linkLabel: '',
    },
    {
      title: 'Greeting and holiday cards',
      priceId: 'greeting-card',
      body:
        'Year-end cards for companies in Menlyn and Pretoria East, or thank-you cards after the wedding. Two unique options and one final concept, inside and outside artwork, an e-card version and print-ready files.',
      href: '',
      linkLabel: '',
    },
    {
      title: 'Digital and WhatsApp invitations',
      priceId: 'digital-flyer',
      body:
        'One invitation sized for phones, for a graduation dinner in Hatfield, a baby shower or a birthday where a printed suite would be more than the occasion needs.',
      href: '',
      linkLabel: '',
    },
    {
      title: 'Certificates',
      priceId: 'certificate-design',
      body:
        'Award certificates for university societies and company award evenings: two unique options and one final concept, print-ready, with foil or seal setup where needed.',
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
      title: 'Meet at the studio',
      body: 'Come to Waterkloof Glen with the date, the venue, your colours and the pieces you have in mind, or start by email if you prefer. The full wording follows once the families have agreed it.',
    },
    {
      title: 'Choose a concept',
      body: 'We show you the invitation concept, at the studio or as a PDF, and you pick the direction.',
    },
    {
      title: 'Build the set',
      body: 'The RSVP and information cards and the WhatsApp version are designed to match, then adjusted within the changes your quote allows.',
    },
    {
      title: 'Hand over for print',
      body: 'Files go to the printer with any foil or emboss set up. Printing is quoted on its own.',
    },
  ],
  faqs: [
    {
      q: 'How much does a wedding invitation suite cost?',
      a: `Our invitation suite starts ${randInline('invitation-suite')} and the final price depends on how many pieces the suite needs. It includes the invitation concept and final artwork, RSVP and information card designs, a digital WhatsApp version and print-ready files. Printing is separate.`,
    },
    {
      q: 'Do you print the invitations?',
      a: 'Printing is bought from trade printers and quoted separately, because it depends on quantity, paper and finish. We prepare the files and can manage it for you at a trade price plus a handling fee.',
    },
    {
      q: 'Can we sit down at the studio to plan the invitations?',
      a: 'Yes. Couples and planners in Pretoria, Centurion and Pretoria East can arrange a time at the studio in Waterkloof Glen. Bring the wording, colour ideas and anything from the venue that should set the tone.',
    },
    {
      q: 'Will our invitation look like a template?',
      a: 'No. Each suite is drawn from scratch around your occasion, not adapted from a stock design.',
    },
    {
      q: 'Can a company function invitation use our brand?',
      a: 'Yes. Year-end functions, launches and award evenings get an invitation in your brand colours and fonts, with a QR code or link for responses. Certificates for the same evening can be designed to match.',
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
