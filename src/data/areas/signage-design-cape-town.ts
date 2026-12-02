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
  linkLabel: 'Signage and vehicle branding design in Cape Town',
  metaTitle: 'Signage & Vehicle Branding Design Cape Town | WL CreationX',
  metaDescription:
    `Signage design for Cape Town restaurants, wine estates and shops ${randInline('signage')}, with matching menu design ${randInline('menu-design')}. Files go to your local fabricator.`,
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Signage and Vehicle Branding Design for Cape Town Businesses',
  lead:
    'WL CreationX designs signage for businesses in Cape Town and the Western Cape: restaurants and cafés, wine estates and tasting rooms, guesthouses, shops and service fleets. We design the artwork from your photographs and measurements and prepare the files for the fabricator or installer of your choice in the Western Cape. The studio is in Pretoria, so the work is remote.',
  ctaLabel: 'Get a Cape Town signage quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Photos, measurements, video call' },
    { label: 'Signage design', value: rand('signage') },
  ],
  introHeading: 'Signs for a city of tourists, heritage buildings and strong views',
  intro: [
    'Cape Town signage works in unusual conditions. Tourists navigate by what they can read from a moving car or a pavement, heritage-area buildings can have limits on what may be fitted, and wind, sun and sea air are hard on materials and on legibility. A sign that works in a car park in Pretoria may fail on a windy waterfront.',
    'We design for the real situation. You send photographs of the building, the street and the approach, and the measurements, and we design two options for a board. For vehicle branding and wall graphics we visualise the design on your photographs, so you can see scale and contrast in the actual light and setting. We keep lettering bold and uncluttered for viewers who are visiting and may be seeing the sign for the first time.',
    'Every project is remote. The artwork is prepared to your Cape Town fabricator\'s template, so you can compare quotes using one file. Check the signage rules for heritage and scenic areas with the municipality before you order. We do not give regulatory advice.',
  ],
  servicesHeading: 'Signage services for Cape Town businesses',
  servicesIntro:
    'From the price list. Your local fabricator or installer quotes for making and fitting the sign.',
  services: [
    {
      title: 'Signage and advertising boards',
      priceId: 'signage',
      body:
        'Two unique options and one final concept, with print-ready files. The final price depends on how big the board is.',
      href: '/signage-design-pretoria',
      linkLabel: 'Signage design',
    },
    {
      title: 'Vehicle branding',
      priceId: 'vehicle-branding',
      body:
        'Artwork laid out to your wrap installer\'s template, with every side visualised, for tour operators, caterers and service vehicles.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Vehicle branding design price',
    },
    {
      title: 'Wall graphics and interior branding',
      priceId: 'office-branding',
      body:
        'Wall, window and reception artwork for restaurants, tasting rooms and offices, shown on photographs of your space.',
      href: '/branding-solutions-pretoria',
      linkLabel: 'Branding solutions',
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
        'Your vehicles are advertising on every road. Keep the name and phone number readable and the layout simple.',
    },
  ],
  localWork: [],
  processHeading: 'How a Cape Town signage project runs',
  process: [
    {
      title: 'Brief and photos',
      body: 'Send photographs of the building and approach, measurements, your logo and any local requirements.',
    },
    {
      title: 'Options and visualisation',
      body: 'A board gets two options to compare. Vehicle branding and wall graphics are visualised on your photographs.',
    },
    {
      title: 'Final concept',
      body: 'You pick one option and we refine it within the rounds of changes in your quote.',
    },
    {
      title: 'Files for your fabricator',
      body: 'Print-ready artwork to your supplier\'s template.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Cape Town?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue, and nobody on our team is based in the Western Cape. Signage design is done remotely.',
    },
    {
      q: 'Do you make and install the signs?',
      a: 'No. We design the artwork. A Cape Town fabricator or installer produces and fits it.',
    },
    {
      q: 'How much does signage design cost?',
      a: `Signage design is priced ${randInline('signage')}, and the final price depends on the size of the board. Vehicle branding design is ${rand('vehicle-branding')}, and wall graphics start ${randInline('office-branding')}.`,
    },
    {
      q: 'Will the design meet heritage or council rules?',
      a: 'We design to the guidelines you send us. Ask the municipality about approval before you order. We do not give regulatory advice.',
    },
  ],
  faqHeading: 'Questions about signage design for Cape Town businesses',
  closingHeading: 'Tell us about your sign',
  closing:
    'Send photographs of the building and its approach, the size and where the sign will be seen. We will confirm a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/signage-design-guide-south-africa', label: 'Signage design guide' },
    { href: '/creative-industry-blog-pretoria/signage-for-restaurants-and-shops-south-africa', label: 'Signage for restaurants and shops' },
  ],
};

export default page;
