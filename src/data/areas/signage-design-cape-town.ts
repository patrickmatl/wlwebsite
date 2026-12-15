import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Signage design, Cape Town. REMOTE from the Pretoria studio. We design the
 * artwork; a Western Cape fabricator or installer produces and fits it.
 * Travel only by arrangement, costed and agreed first. Do not copy this entry
 * for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Signage design',
  coverage: 'remote',
  province: 'Western Cape',
  slug: 'signage-design-cape-town',
  placeName: 'Cape Town',
  linkLabel: 'Cape Town signage and vehicle branding design',
  metaTitle: 'Signage & Vehicle Branding Design Cape Town | WL CreationX',
  metaDescription:
    `Signage design for Cape Town restaurants, wine estates and shops ${randInline('signage')}, with matching menu design ${randInline('menu-design')}. Files go to your local fabricator.`,
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Signage and Vehicle Branding Design for Cape Town Businesses',
  lead:
    'Restaurants, wine estates, guesthouses, shops and tour operators in Cape Town and the Western Cape use WL CreationX for their sign artwork. You photograph and measure the site, we design from that, and the files go to a Western Cape fabricator or installer you pick. Our only studio is in Pretoria, so this is a remote service.',
  ctaLabel: 'Get a Cape Town signage quote',
  quickFacts: [
    { label: 'Based', value: 'Pretoria studio, working remotely' },
    { label: 'You send', value: 'Photos of the site and its approach' },
    { label: 'Board design', value: rand('signage') },
  ],
  introHeading: 'Signs for a city of tourists, heritage buildings and strong views',
  intro: [
    'Cape Town is hard on signs. Visitors who do not know the area read them once, from a hire car or the pavement. Heritage areas can limit what may be fixed to a building, and wind, strong sun and salt air wear down both the material and the contrast. Lettering that holds up in an inland car park can vanish on a bright, windy waterfront.',
    'So the brief starts with pictures: the building from across the street, the route a visitor takes to reach it, the light at the hours you trade. From those and your measurements we draw two options for a board. A vehicle or a wall is mocked up on your own photographs, so you can judge scale and contrast in Cape Town light rather than on a white screen. People seeing a sign for the first time get bold, short lettering.',
    'All of it happens remotely, from Pretoria, by video call and email. The finished artwork follows your fabricator\'s template, which lets you put one file out to several Western Cape suppliers for quotes. Heritage and scenic-area rules are for the municipality to confirm before you order; we do not give regulatory advice. If someone needs to see the site, a visit can be arranged, with the travel quoted and agreed before it is booked.',
  ],
  servicesHeading: 'What we design for Cape Town sites',
  servicesIntro:
    'Design prices from our list. Making and fitting the sign is quoted by the Western Cape supplier you choose.',
  services: [
    {
      title: 'Signage and advertising boards',
      priceId: 'signage',
      body:
        'Entrance boards for estates and guesthouses, shopfront signs in the City Bowl and Woodstock. Two options come first, then one final concept and print-ready files; the final price moves with the board\'s size.',
      href: '/signage-design-pretoria',
      linkLabel: 'How we approach sign design',
    },
    {
      title: 'Wall graphics and interior branding',
      priceId: 'office-branding',
      body:
        'Tasting-room walls, restaurant windows and office receptions, designed to your measurements and mocked up on your photographs before anything is printed.',
      href: '/branding-solutions-pretoria',
      linkLabel: 'Wall and interior branding',
    },
    {
      title: 'Vehicle branding',
      priceId: 'vehicle-branding',
      body:
        'Tour shuttles, catering vans and service bakkies. The design follows the template your wrap installer supplies, and each side of the vehicle is shown before it is wrapped.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Vehicle livery design price',
    },
    {
      title: 'Menus and boards',
      priceId: 'menu-design',
      body:
        `A menu design that matches your signage, ${randInline('menu-design')}, so the street sign and the table feel like one place.`,
      href: '/creative-industry-blog-pretoria/graphic-design-for-restaurants-south-africa',
      linkLabel: 'Design for restaurants',
    },
  ],
  districtsHeading: 'Where Cape Town signage comes from',
  districtsIntro:
    'Waterfront wind, heritage streets and winelands roads each change how a sign should look.',
  districts: [
    {
      name: 'The City Bowl and Gardens',
      note: 'Restaurants, boutiques and offices in older buildings, where signage must suit the architecture and the street.',
    },
    {
      name: 'The Waterfront and Atlantic Seaboard',
      note: 'Hospitality and retail for visitors, where bold, simple signs work best in wind and glare.',
    },
    {
      name: 'Woodstock, Salt River and the creative precinct',
      note: 'Studios, cafés and galleries with signs that are part of the neighbourhood\'s character.',
    },
    {
      name: 'The Southern Suburbs and Constantia',
      note: 'Clinics, schools, estate agencies and neighbourhood shops.',
    },
    {
      name: 'Stellenbosch, Franschhoek and Paarl',
      note: 'Wine estates, tasting rooms and farm stalls needing directional and entrance signage for visitors.',
    },
  ],
  industriesHeading: 'Advice for Cape Town signage',
  industries: [
    {
      name: 'Restaurants and cafés',
      body:
        'Show what you serve and make the door obvious. Keep the sign consistent with your menu and social media, and check how it reads at night.',
    },
    {
      name: 'Wine estates and farm stalls',
      body:
        'Visitors drive in from the road, so directional signs matter as much as the entrance sign. Use large, simple lettering and a consistent style from the turn-off to the tasting room.',
    },
    {
      name: 'Heritage and scenic areas',
      body:
        'Ask the municipality what applies to size, material and illumination before you design, so the artwork does not have to be redone.',
    },
    {
      name: 'Tour operators and service fleets',
      body:
        'A shuttle is seen by exactly the people you want to book. Give the name and booking number the most space, and leave the rest off.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town signage project runs',
  process: [
    {
      title: 'Photograph the approach',
      body: 'Take pictures of the building from the street and from the way visitors arrive, and email them with the measurements, your logo and any heritage or landlord conditions.',
    },
    {
      title: 'Review on a video call',
      body: 'We share the two board options on screen, along with mock-ups of any vehicle or wall, and talk through how each one reads in wind, glare and evening light.',
    },
    {
      title: 'Artwork to your fabricator',
      body: 'After the changes your quote covers, the chosen design is set up to the Western Cape supplier\'s template and emailed to you both.',
    },
  ],
  faqs: [
    {
      q: 'Is anyone from WL CreationX based in Cape Town?',
      a: 'No. There is one studio, in Pretoria on Bancor Avenue, and Western Cape signage is designed from there by video call and email. A site visit is possible only by arrangement, with travel quoted and agreed before it is booked.',
    },
    {
      q: 'Who builds and fits the sign?',
      a: 'A Western Cape fabricator or installer you choose. We supply the artwork; they quote for making and installing it.',
    },
    {
      q: 'What does the design cost?',
      a: `A board is priced ${randInline('signage')} and the final price moves with its size. Vehicle branding design is ${rand('vehicle-branding')}; wall graphics start ${randInline('office-branding')}.`,
    },
    {
      q: 'Our wine estate needs signs from the road to the tasting room. Can you design the whole route?',
      a: 'Yes. Send photographs and sizes for the turn-off, each junction and the entrance, and we design the boards as one family, in the same lettering and colours. Tell us how many boards there are and we will confirm a fixed price.',
    },
    {
      q: 'Can you design for a building in a heritage area?',
      a: 'We design within any size, material or lighting limits you send us. Whether the sign is allowed is for the municipality to confirm before you order. We do not give regulatory advice.',
    },
  ],
  faqHeading: 'Cape Town signage questions',
  closingHeading: 'Tell us about your sign',
  closing:
    'Email photographs of the building and the street it faces, with the board size, and we will come back with a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/signage-for-restaurants-and-shops-south-africa', label: 'Signage for restaurants and shops' },
    { href: '/creative-industry-blog-pretoria/signage-design-guide-south-africa', label: 'Planning a sign: the guide' },
  ],
};

export default page;
