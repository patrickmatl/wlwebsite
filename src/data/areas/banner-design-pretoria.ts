import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand, randInline } from '@/data/faqs/catalogue';

/** "6", read from the catalogue line "adapted across 6 standard ad sizes" so the copy cannot drift. */
const AD_SIZES = includedFigure('banner-ad-set', /across (\d+) standard ad sizes/i);

/**
 * Banner design, Pretoria: pull-up banners and web and display banner ad
 * sets. Every price and the ad-size count are read from the catalogue
 * (pullup-banner, banner-ad-set). In person at the studio, remote elsewhere.
 * Printing and banner stands are bought from suppliers and quoted separately.
 * Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'Banner design',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'banner-design-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'Pull-up and web banner design in Pretoria',
  metaTitle: 'Pull-Up & Web Banner Design Pretoria | WL CreationX',
  metaDescription:
    `Pull-up banner design in Pretoria at ${rand('pullup-banner')}, with print-ready artwork at full size. Web banner ad sets at ${rand('banner-ad-set')}, covering Google and Meta ad sizes.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Pull-Up and Web Banner Design in Pretoria',
  lead:
    `WL CreationX designs banners for events and for the web from the studio in Waterkloof Glen, Pretoria: pull-up banners for exhibitions, receptions and shows, and web banner ad sets in ${AD_SIZES} standard sizes covering the Google and Meta specification sizes. The artwork is prepared for your printer or ad platform.`,
  ctaLabel: 'Get a banner design quote',
  quickFacts: [
    { label: 'Pull-up banner', value: rand('pullup-banner') },
    { label: 'Web banner ad set', value: `${rand('banner-ad-set')}, ${AD_SIZES} sizes` },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'Two kinds of banner, two very different jobs',
  intro: [
    'A pull-up banner is read standing up, at arm\'s length or across a hall, by people who are walking past. It has to say one thing clearly and be remembered. A web banner ad is read in a fraction of a second on a screen full of other things. It has to earn a click. Both fail when they try to say too much.',
    'We design pull-up banners around a single message, a strong image and a clear call to action, with text sized for the viewing distance and the important content kept above the point where the stand base and floor reflections get in the way. We prepare the artwork at full size for print.',
    `For the web, we adapt one campaign concept across ${AD_SIZES} standard ad sizes, covering the Google and Meta specification sizes, with two rounds of changes. Static banners are included, and animated HTML5 versions are quoted separately. The studio is in Pretoria, and clients elsewhere in South Africa can work with us by video call and email.`,
  ],
  servicesHeading: 'What we design',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Pull-up banner design',
      priceId: 'pullup-banner',
      body:
        'Print-ready banner artwork at full size. The price covers one design, and additional designs are quoted per design. The banner stand and printing are bought from a supplier and quoted separately.',
      href: '/pricing/print-design-pretoria',
      linkLabel: 'Print design prices',
    },
    {
      title: 'Web and display banner ad set',
      priceId: 'banner-ad-set',
      body:
        `One campaign concept adapted across ${AD_SIZES} standard ad sizes, covering Google and Meta specification sizes, with the final ad files in the sizes each platform needs and two revision rounds. Static banners only; animated versions are quoted separately.`,
      href: '/pricing/marketing-materials-pretoria',
      linkLabel: 'Marketing materials prices',
    },
    {
      title: 'Signage and wall graphics',
      priceId: 'signage',
      body:
        `For permanent displays, our signage design is priced ${randInline('signage')} and wall graphics ${randInline('office-branding')}.`,
      href: '/signage-design-pretoria',
      linkLabel: 'Signage design',
    },
    {
      title: 'Campaign landing page',
      priceId: 'ads-landing-page',
      body:
        'A single page built to convert one campaign, with a clear call to action and conversion tracking connected, for the clicks your banners bring.',
      href: '/pricing/google-ads-pretoria',
      linkLabel: 'Google Ads management',
    },
  ],
  districtsHeading: 'Banner needs across Pretoria',
  districtsIntro:
    'Expo halls, shopping centres, campuses and conference venues each use banners in their own way.',
  districts: [
    {
      name: 'Menlyn and Pretoria East',
      note: 'Corporate stands at expos and conferences, and retail promotions in shopping centres.',
    },
    {
      name: 'Centurion',
      note: 'Trade exhibitions at venues around Centurion, with banners for stands, registration desks and show launches.',
    },
    {
      name: 'Hatfield and the university area',
      note: 'Society events, career fairs and campus campaigns.',
    },
    {
      name: 'Arcadia and the government precinct',
      note: 'Awareness events, public notices and conference branding for public bodies and associations.',
    },
  ],
  industriesHeading: 'Advice for different banners',
  industries: [
    {
      name: 'Exhibitions and trade shows',
      body:
        'Visitors walk past in seconds. Lead with what you do in a few words, add one strong image, and put your name and website where they can be seen at a distance. Keep key content out of the bottom third, where the stand and the floor interfere.',
    },
    {
      name: 'Receptions and retail',
      body:
        'A banner by the door should carry one offer or one brand message. Keep it consistent with your signage and your website, so everything looks like it comes from the same business.',
    },
    {
      name: 'Web advertising',
      body:
        'Test one clear message per ad, keep text short and make the call to action obvious. Match the landing page to the ad so visitors find what they clicked.',
    },
    {
      name: 'Events and conferences',
      body:
        'Plan a family of banners: a main backdrop, a registration banner and directional banners, designed together so they read as one event.',
    },
  ],
  localWork: [],
  processHeading: 'How a banner project runs',
  process: [
    {
      title: 'Brief and assets',
      body: 'Tell us the message, where the banner will be seen, and send your logo, brand colours and images.',
    },
    {
      title: 'Concept',
      body: 'We design the banner for the distance it will be read from and send it to you for review.',
    },
    {
      title: 'Refinement',
      body: 'We refine within the rounds of changes in your quote.',
    },
    {
      title: 'Print and ad files',
      body: 'You receive print-ready artwork at full size, or final ad files in the sizes each platform needs.',
    },
  ],
  faqs: [
    {
      q: 'How much does pull-up banner design cost?',
      a: `${rand('pullup-banner')} for one design, with print-ready artwork at full size. Additional designs are quoted per design. Printing and the stand are bought from a supplier and quoted separately.`,
    },
    {
      q: 'What sizes do web banners come in?',
      a: `Our ad set covers ${AD_SIZES} standard ad sizes, including the Google and Meta specification sizes, delivered as the final files each platform needs. Static banners are included, and animated versions are quoted separately.`,
    },
    {
      q: 'Do you print the banners?',
      a: 'No. Printing is done by trade printers and quoted separately. We prepare the artwork to your printer\'s specification.',
    },
    {
      q: 'Can you match my existing brand?',
      a: 'Yes. Send your logo and brand guidelines, and the banner follows them.',
    },
    {
      q: 'Can you design outside Pretoria?',
      a: 'Yes. We can work with clients across South Africa by video call and email.',
    },
  ],
  closingHeading: 'Tell us about your banner',
  closing:
    'Send the event or campaign, the message and your deadline. We will confirm a fixed price.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/pull-up-banner-design-guide-south-africa', label: 'Pull-up banner design guide' },
    { href: '/creative-industry-blog-pretoria/types-of-google-ads-explained', label: 'Types of Google Ads explained' },
  ],
};

export default page;
