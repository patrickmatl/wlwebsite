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
  linkLabel: 'Johannesburg signage and fleet branding design',
  // The full 'Design' wording would make this title 61 characters and titles are kept to 60,
  // so the keyword part is shortened and the brand stays.
  metaTitle: 'Signage & Vehicle Branding Johannesburg | WL CreationX',
  metaDescription:
    `Signage design ${randInline('signage')} for Johannesburg shopfronts and office towers, vehicle branding at ${rand('vehicle-branding')} for fleets. We design; your fabricator fits.`,
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Signage and Vehicle Branding Design for Johannesburg Businesses',
  lead:
    'Shopfronts on busy northern-suburbs roads, tenant signs in Sandton towers, depots on the East Rand, fleets and expo stands: WL CreationX designs the artwork for all of them across Johannesburg. We work from your photographs and measurements, and a Johannesburg fabricator or installer of your choosing makes and fits the result.',
  ctaLabel: 'Get a Johannesburg signage quote',
  quickFacts: [
    { label: 'Design studio', value: 'Pretoria, working remotely' },
    { label: 'Brief by', value: 'Photos, sizes and a video call' },
    { label: 'Sign board design', value: rand('signage') },
  ],
  introHeading: 'Design here, fabricate there',
  intro: [
    'Johannesburg has a large and competitive signage trade, with fabricators and installers in every part of the city. What businesses often lack is good artwork to give them. A fabricator will build whatever file they are sent, so a weak design gets built just as faithfully as a strong one, and an expensive sign that cannot be read from the road is a poor investment.',
    'We handle the design half. With photographs of the frontage or vehicle, its measurements, your logo and the centre or landlord guidelines in hand, we draw two options for a board. Fleet livery and wall artwork are mocked up on your own pictures, so scale and contrast can be judged before money goes into materials. The final file is built to your fabricator\'s template, and the same design can go to several Johannesburg suppliers for comparison quotes.',
    'Our studio in Pretoria is close by, yet a sign rarely needs anyone on site. Photographs, measurements, email and a video call cover it. Where a site meeting would genuinely help, it can be set up by arrangement, with the travel cost agreed with you beforehand.',
  ],
  servicesHeading: 'Signage services for Johannesburg businesses',
  servicesIntro:
    'Design fees from the price list. Your Johannesburg supplier prices the fabrication and installation.',
  services: [
    {
      title: 'Signage and advertising boards',
      priceId: 'signage',
      body:
        'Roadside boards for premises in Randburg, Fourways and the West Rand, and tenant signs in Sandton and Rosebank buildings. Two options lead to one final concept with print-ready files. Bigger boards cost more, so include dimensions and a photo.',
      href: '/signage-design-pretoria',
      linkLabel: 'Our approach to sign design',
    },
    {
      title: 'Vehicle branding',
      priceId: 'vehicle-branding',
      body:
        'Livery for East Rand and Midrand delivery fleets and for company cars, set out on your wrap installer\'s template and shown from every side.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Fleet branding design price',
    },
    {
      title: 'Office and reception branding',
      priceId: 'office-branding',
      body:
        'Reception walls and glass partitions in office towers, designed to your measurements and mocked up on photos of the floor, with files ready for the installer.',
      href: '/branding-solutions-pretoria',
      linkLabel: 'Office branding',
    },
    {
      title: 'Pull-up banners',
      priceId: 'pullup-banner',
      body:
        'Stand banners for expos and conferences at Johannesburg venues, at full print size. One design per price.',
      href: '/banner-design-pretoria',
      linkLabel: 'Pull-up banner design',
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
      note: 'Warehouses, depots and the delivery vehicles of distribution companies.',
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
        'A driver gets a glance, not a read. Use a large name, one line about what you do and a phone number that can be taken in at speed, and test it at the real distance and after dark.',
    },
    {
      name: 'Fleets and trade vehicles',
      body:
        'A van can cross the metro in a day and is mostly read in traffic, from behind. Keep the layout simple, put the name and number on the back and both sides, and get the installer\'s template to us before we start.',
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
      title: 'Send the site pack',
      body: 'Email photographs of the frontage or vehicles, the measurements, your logo and the centre or landlord guidelines.',
    },
    {
      title: 'Talk it through on video',
      body: 'On a call we walk you through two board options and any fleet or wall mock-ups. You pick a direction and list what should change.',
    },
    {
      title: 'Hand-over to the fabricator',
      body: 'Once the agreed changes are made, the artwork is set to your Johannesburg supplier\'s template and sent to them for quoting.',
    },
  ],
  faqs: [
    {
      q: 'Can we meet in Johannesburg about a sign?',
      a: 'The work is done from our one studio, in Pretoria, by email and video call, and most signs never need a meeting. If one would help, a site meeting can be arranged, with travel costed and agreed before it is booked. You are also welcome at the Pretoria studio.',
    },
    {
      q: 'What will the design cost?',
      a: `Board design is ${randInline('signage')}, rising with the size of the board. Vehicle branding design is ${rand('vehicle-branding')} and a pull-up banner is ${rand('pullup-banner')}.`,
    },
    {
      q: 'Who makes and installs it?',
      a: 'A Johannesburg fabricator or installer you appoint. We design the artwork and prepare it to their specification, and they quote for their own work.',
    },
    {
      q: 'Our Sandton building has strict tenant signage rules. Can you work within them?',
      a: 'Yes. Send the building\'s signage guidelines with the brief and we design to the size, position, colour and lighting they set. Approval is for the landlord and the municipality to give. We do not give regulatory advice.',
    },
    {
      q: 'Can the same design go to more than one fabricator?',
      a: 'Yes. Send the specification of each supplier you are considering, and you can compare their quotes on one design.',
    },
  ],
  faqHeading: 'Johannesburg signage design questions',
  closingHeading: 'Tell us about your sign',
  closing:
    'Tell us where the sign goes, how big it is and who needs to read it, with a few photographs, and a fixed price will follow.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/signage-design-guide-south-africa', label: 'Signage design guide' },
    { href: '/creative-industry-blog-pretoria/graphic-design-for-automotive-businesses-south-africa', label: 'Design for automotive and fleet businesses' },
  ],
};

export default page;
