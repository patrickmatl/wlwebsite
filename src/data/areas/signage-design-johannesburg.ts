import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Signage design, Johannesburg. REMOTE from the Pretoria studio. We design the
 * artwork; a local fabricator or installer produces and fits it. On-site visits
 * only by arrangement, travel costed and agreed first. Do not copy this entry
 * for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Signage design',
  coverage: 'remote',
  province: 'Gauteng',
  slug: 'signage-design-johannesburg',
  placeName: 'Johannesburg',
  linkLabel: 'Signage and vehicle branding design in Johannesburg',
  // 'Signage & Vehicle Branding Design Johannesburg | WL CreationX' is 61 characters and titles are kept to 60,
  // so the keyword part is shortened and the brand stays.
  metaTitle: 'Signage & Vehicle Branding Johannesburg | WL CreationX',
  metaDescription:
    `Signage design ${randInline('signage')} for Johannesburg shopfronts and office towers, vehicle branding at ${rand('vehicle-branding')} for fleets. We design; your fabricator fits.`,
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Signage and Vehicle Branding Design for Johannesburg Businesses',
  lead:
    'WL CreationX designs signage for businesses in Johannesburg, Sandton and the surrounding metro: shopfronts, office towers, industrial premises, fleets and event banners. We design the artwork from your photographs and measurements and prepare the files for the fabricator or installer you choose in Johannesburg.',
  ctaLabel: 'Get a Johannesburg signage quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Photos, measurements, video call' },
    { label: 'Signage design', value: rand('signage') },
  ],
  introHeading: 'Design here, fabricate there',
  intro: [
    'Johannesburg has a large and competitive signage trade, with fabricators and installers in every part of the city. What businesses often lack is good artwork to give them. A fabricator will build whatever file they are sent, so a weak design gets built just as faithfully as a strong one, and an expensive sign that cannot be read from the road is a poor investment.',
    'We solve the design half. You send photographs of the building or vehicle and the measurements, along with your logo and any landlord or centre guidelines. We design two options for a board, and for vehicle branding and wall graphics we visualise the design on your own photographs, so you can judge scale, contrast and legibility in place. We then prepare the artwork to your fabricator\'s template, so you can compare quotes from several suppliers using the same file.',
    'Johannesburg is close to our Pretoria studio, but signage design does not need a visit. Everything is done by photographs, measurements and video calls, and if a site meeting would genuinely help, it can be arranged by agreement, with travel costed and agreed with you first.',
  ],
  servicesHeading: 'Signage services for Johannesburg businesses',
  servicesIntro:
    'From the price list. Fabrication and installation are quoted by your local supplier.',
  services: [
    {
      title: 'Signage and advertising boards',
      priceId: 'signage',
      body:
        'Two options and one final concept with print-ready files. The price varies with the size of the board, so send dimensions and a photograph.',
      href: '/signage-design-pretoria',
      linkLabel: 'Signage design',
    },
    {
      title: 'Vehicle branding',
      priceId: 'vehicle-branding',
      body:
        'Artwork laid out to your wrap installer\'s template, with every side of the vehicle visualised, for fleets and company cars.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Vehicle branding design price',
    },
    {
      title: 'Office and reception branding',
      priceId: 'office-branding',
      body:
        'Wall, window and reception artwork designed to your measurements and shown on photographs of your space, with installer-ready files.',
      href: '/branding-solutions-pretoria',
      linkLabel: 'Branding solutions',
    },
    {
      title: 'Pull-up banners',
      priceId: 'pullup-banner',
      body:
        'Banners for expos and stands at Johannesburg venues. One design per price.',
      href: '/banner-design-pretoria',
      linkLabel: 'Banner design',
    },
  ],
  districtsHeading: 'Where Johannesburg signage comes from',
  districtsIntro:
    'Malls, office towers, main roads and depots each ask for a different kind of sign.',
  districts: [
    {
      name: 'Sandton and Rosebank',
      note: 'Office-tower and mall signage that must follow building guidelines, plus premium retail frontages.',
    },
    {
      name: 'The northern suburbs: Randburg, Fourways, Bryanston',
      note: 'Shopfronts, restaurants, clinics and showrooms along busy roads, where legibility from a car matters.',
    },
    {
      name: 'The East Rand and Midrand',
      note: 'Warehouses, depots and fleet vehicles for logistics and distribution companies.',
    },
    {
      name: 'Braamfontein, Maboneng and the inner city',
      note: 'Studios, cafés and creative businesses whose signage is part of the street\'s character.',
    },
    {
      name: 'Roodepoort and the West Rand',
      note: 'Trade and light-industrial premises needing clear boards and branded vehicles.',
    },
  ],
  industriesHeading: 'Advice for Johannesburg signage',
  industries: [
    {
      name: 'Shopping centres and office parks',
      body:
        'Check the landlord\'s signage guidelines before you design: size, position, colour and illumination are often prescribed. Send them with the brief so the design is right the first time.',
    },
    {
      name: 'Roadside premises',
      body:
        'Design for a moving viewer. Keep the name large, limit the text and make the phone number readable. Check legibility at the real distance and in evening light.',
    },
    {
      name: 'Fleets and trade vehicles',
      body:
        'Your vehicles drive across the whole city. Keep the layout simple, with name and phone number readable from behind and the side. Ask your installer for their template before design starts.',
    },
    {
      name: 'Restaurants and cafés',
      body:
        'A good sign tells people what you serve and how to find the door. Pair it with a legible menu board and window graphics for a consistent look.',
    },
  ],
  localWork: [],
  processHeading: 'How a Johannesburg signage project runs',
  process: [
    {
      title: 'Brief and photos',
      body: 'Send photographs, measurements, your logo and any landlord guidelines.',
    },
    {
      title: 'Options and visualisation',
      body: 'A board gets two options to compare. Vehicle branding and wall graphics are visualised on photographs of your vehicle or space.',
    },
    {
      title: 'Final concept',
      body: 'You choose, and we refine within the rounds of changes in your quote.',
    },
    {
      title: 'Files for your fabricator',
      body: 'Print-ready artwork to your supplier\'s template.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. Signage design is done remotely, from your photographs and measurements. If a site meeting is needed, it can be arranged by agreement, with travel costed and agreed with you first.',
    },
    {
      q: 'Do you make and install the sign?',
      a: 'No. We design the artwork. A fabricator or installer in Johannesburg produces and fits it and quotes for their own work.',
    },
    {
      q: 'How much does signage design cost?',
      a: `${rand('signage')}, depending on the size of the board. Vehicle branding design is ${rand('vehicle-branding')} and wall graphics start ${randInline('office-branding')}.`,
    },
    {
      q: 'Can you work to a landlord\'s guidelines?',
      a: 'Yes. Send them at the start and we design within them. Ask the landlord and the municipality about approval before you order. We do not give regulatory advice.',
    },
  ],
  faqHeading: 'Questions about signage design for Johannesburg businesses',
  closingHeading: 'Tell us about your sign',
  closing:
    'Send photographs, the size and where it will be seen. We will confirm a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/signage-design-guide-south-africa', label: 'Signage design guide' },
    { href: '/creative-industry-blog-pretoria/signage-for-restaurants-and-shops-south-africa', label: 'Signage for restaurants and shops' },
  ],
};

export default page;
