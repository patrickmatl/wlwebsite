import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Signage and vehicle branding DESIGN, Pretoria. We design the artwork;
 * fabrication, printing and installation are done by specialist suppliers and
 * quoted by them. Prices come from the catalogue (signage, vehicle-branding,
 * pullup-banner, office-branding) through the rand helpers, so none is typed
 * here. Only vehicle branding and wall graphics are visualised on photographs
 * in the catalogue, so boards are not described that way. In person at the
 * studio, remote elsewhere. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Signage design',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'signage-design-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'Signage and vehicle branding design in Pretoria',
  metaTitle: 'Signage & Vehicle Branding Design Pretoria | WL CreationX',
  metaDescription:
    `Signage design in Pretoria ${randInline('signage')} and vehicle branding design at ${rand('vehicle-branding')}. Shop signs, boards and wall graphics, laid out to your installer's template.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Signage and Vehicle Branding Design in Pretoria',
  lead:
    'WL CreationX designs signage for businesses in Pretoria and across South Africa: shop signs and advertising boards, vehicle branding, pull-up banners and wall graphics. We design the artwork, to your measurements and your installer\'s template, and the sign is then produced and fitted by a specialist supplier of your choice.',
  ctaLabel: 'Get a signage design quote',
  quickFacts: [
    { label: 'Signage design', value: rand('signage') },
    { label: 'Vehicle branding', value: rand('vehicle-branding') },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'A sign has a few seconds to work',
  intro: [
    'A sign is seen from a moving car, across a car park or from the other side of a street, usually for a few seconds. In that time it has to say who you are and what you do, in letters large enough to read, with enough contrast to survive sun, glare and dusk. Most weak signs fail for the same reasons: too much text, thin lettering, low contrast and a design drawn for a screen instead of for the real viewing distance.',
    'We design signage the other way round. We start with where the sign will be seen and from how far, then set the name, the message and the phone number to that distance. For vehicle branding and wall graphics we visualise the design on photographs of your vehicle or space, so you see it in place before anything is made, and we prepare the artwork to the size and template your supplier needs.',
    'The studio is in Pretoria, so clients in Pretoria and Centurion can arrange to bring photographs and measurements and talk it through. Elsewhere in South Africa we work by video call and email. Fabrication, printing and installation are done by specialist suppliers, who quote for their own work, so you can compare quotes using one set of artwork.',
  ],
  servicesHeading: 'What we design',
  servicesIntro:
    'Design work from the price list. Production and installation are quoted by the supplier you choose.',
  services: [
    {
      title: 'Signage and advertising boards',
      priceId: 'signage',
      body:
        'Shopfronts in Menlyn and Hatfield, office-park boards in Centurion, yard signs in Silverton and Waltloo. You see two unique options, then one final concept with print-ready files. Board size sets the final price, so bring the dimensions and a photograph of the spot.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Board design price list',
    },
    {
      title: 'Vehicle branding',
      priceId: 'vehicle-branding',
      body:
        'Livery for Centurion logistics fleets, trade bakkies and company cars. The artwork is laid out on your installer\'s template, and you see every side of the vehicle before it goes to the wrap shop.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Price of a vehicle livery design',
    },
    {
      title: 'Pull-up banners',
      priceId: 'pullup-banner',
      body:
        'One banner design at full print size, for a stand at an expo, a university open day or the reception of a Pretoria East practice.',
      href: '/banner-design-pretoria',
      linkLabel: 'Banner design in Pretoria',
    },
    {
      title: 'Wall graphics and office branding',
      priceId: 'office-branding',
      body:
        'Reception walls and window graphics for CBD and Arcadia offices or Menlyn showrooms, mocked up on photographs of the actual room. The installer gets full-size print files and a material specification.',
      href: '/branding-solutions-pretoria',
      linkLabel: 'Office branding in Pretoria',
    },
  ],
  districtsHeading: 'Signage across Pretoria',
  districtsIntro:
    'A sign has to suit its street, so the setting shapes the design.',
  districts: [
    {
      name: 'Menlyn and Pretoria East',
      note: 'Retail and restaurant frontages, office parks and shopping-centre signage that must meet landlord guidelines.',
    },
    {
      name: 'Centurion',
      note: 'Business-park boards, warehouse frontages and fleet vehicles for logistics and service companies.',
    },
    {
      name: 'Hatfield and Brooklyn',
      note: 'Student-facing shops, cafés and bars, where a sign has to stand out in a busy street.',
    },
    {
      name: 'Silverton, Waltloo and the industrial areas',
      note: 'Industrial and trade premises: boards, vehicle livery and site signs that need to be readable from the road.',
    },
    {
      name: 'Pretoria CBD and Arcadia',
      note: 'Professional offices, associations and public bodies with building signage and wayfinding.',
    },
  ],
  industriesHeading: 'Advice for different signs',
  industries: [
    {
      name: 'Shopfronts and boards',
      body:
        'Put the business name first and in the largest type, then one line saying what you do. Keep the phone number large if customers phone ahead. Check the design at the real viewing distance, and check the local rules and any landlord guidelines before you order.',
    },
    {
      name: 'Vehicles and fleets',
      body:
        'Design for a moving viewer. Put the name and phone number where they can be read from behind and from the side, keep text short and large, and ask your installer for their template before design starts.',
    },
    {
      name: 'Indoor and office branding',
      body:
        'Reception walls and windows are the first thing a visitor sees. Measure each surface, take photographs, and let us visualise the design on your actual space before you commit to materials.',
    },
    {
      name: 'Events and exhibitions',
      body:
        'Pull-up banners are read at arm\'s length and across a hall. One message, one image and a clear call to action work better than a list of services.',
    },
  ],
  localWork: [],
  processHeading: 'How a signage design project runs',
  process: [
    {
      title: 'Bring the site to the studio',
      body: 'Come to Waterkloof Glen with photographs, measurements and your logo, or email them if that suits you better. Put any landlord or council conditions in the brief.',
    },
    {
      title: 'Compare the options together',
      body: 'We go through the two board options with you at the studio. A vehicle or wall design is shown on your own photographs, so scale, colour and legibility can be judged in place.',
    },
    {
      title: 'Settle the final design',
      body: 'You choose a direction, and we make the changes your quote allows, face to face or by email.',
    },
    {
      title: 'Hand over to your supplier',
      body: 'The final artwork goes to the sign maker or wrap installer you pick, sized to their template. They quote for making and fitting it.',
    },
  ],
  faqs: [
    {
      q: 'Do you make and install the signs?',
      a: 'No. We design the artwork. Fabrication, printing and installation are done by a specialist supplier of your choice, who quotes for their own work. We prepare the files to their specification.',
    },
    {
      q: 'How much does signage design cost?',
      a: `Signage and advertising board design starts ${randInline('signage')} and the final price varies with the size of the board. Vehicle branding design is ${rand('vehicle-branding')}, a pull-up banner is ${rand('pullup-banner')} and wall graphics and office branding start ${randInline('office-branding')}.`,
    },
    {
      q: 'Can I bring my photographs and measurements to the studio?',
      a: 'Yes. Clients in Pretoria, Centurion and Pretoria East can arrange a time at the studio in Waterkloof Glen to talk the sign through. Clients further away can do the same by video call and email.',
    },
    {
      q: 'Our shopping centre in Menlyn has its own sign rules. Can you design within them?',
      a: 'Yes. Send the landlord\'s guidelines with the brief and we design to the size, position and colours they set. Ask the landlord and your municipality about approval before you order. We do not give regulatory advice.',
    },
    {
      q: 'Can our vehicles in Centurion carry matching livery?',
      a: 'Yes. Send photographs of each vehicle type with the installer\'s template for it, and we keep the name, colours and phone number in the same places so the vehicles read as one company. Tell us how many vehicle types there are and we will confirm the price.',
    },
  ],
  closingHeading: 'Tell us about your sign',
  closing:
    'Bring or send photographs of the site, its measurements and how far away people will read it from, and we will quote a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/signage-design-guide-south-africa', label: 'Signage design guide' },
    { href: '/creative-industry-blog-pretoria/pull-up-banner-design-guide-south-africa', label: 'Pull-up banner design guide' },
    { href: '/creative-industry-blog-pretoria/graphic-design-for-automotive-businesses-south-africa', label: 'Design for automotive businesses' },
  ],
};

export default page;
