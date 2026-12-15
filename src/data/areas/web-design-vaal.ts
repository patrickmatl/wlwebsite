import type { AreaPage } from '@/data/area-pages';
import { rand } from '@/data/faqs/catalogue';

/**
 * Vaal Triangle web design (Vanderbijlpark, Vereeniging, Meyerton). Served
 * remotely from the Pretoria studio (owner decision 2026-11-30: in person only
 * in Pretoria, remote everywhere else, on-site work by arrangement with travel
 * quoted and agreed first). Chosen from Ubersuggest Competitor Gaps and keyword
 * research ("web design vanderbijlpark" 110 searches a month, difficulty 9).
 * Written for this area on its own; do not copy for another place.
 */
const page: AreaPage = {
  slug: 'web-design-vaal',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Gauteng',
  placeName: 'Vaal Triangle',
  linkLabel: 'Web design in Vanderbijlpark & Vereeniging',
  metaTitle: 'Web Design Vanderbijlpark & Vereeniging | WL CreationX',
  metaDescription:
    'Web design for Vanderbijlpark, Vereeniging and Meyerton engineering firms, contractors and guest houses, run remotely by a Pretoria studio with set prices.',
  eyebrow: 'Vaal Triangle · remote, from Pretoria',
  h1: 'Web Design for Vanderbijlpark & Vereeniging Businesses',
  lead:
    'From its Waterkloof Glen studio in Pretoria, WL CreationX builds websites for Vanderbijlpark fabricators, Vereeniging practices, Meyerton trades and guest houses along the Vaal River. A written scope and a fixed price come before any design, the design is reviewed on a preview link over a video call, and meetings at the studio are by arrangement.',
  ctaLabel: 'Get a Vaal website quote',
  quickFacts: [
    { label: 'Starter site', value: `${rand('website')} for three pages` },
    { label: 'Reviews', value: 'Preview link and WhatsApp notes' },
    { label: 'Studio meetings', value: 'Pretoria, by arrangement' },
  ],
  introHeading: 'A website for an industrial town with a river on its doorstep',
  intro: [
    'The Vaal Triangle is two economies side by side. Vanderbijlpark and the surrounding area are industrial: steel, engineering, fabrication and the contractors and suppliers that serve them, who sell to other businesses and to large buyers who vet suppliers before they order. Vereeniging, Meyerton and the river side lean towards retail, professional practices, property, guest houses and leisure, where customers decide quickly on a phone.',
    'A website that works for one of those is not the same as one that works for the other. A supplier needs capability, certifications and a way to reach the right person. A guest house needs clear rooms, prices and a booking or enquiry route. Pricing follows page count and features, and both are written down before work begins.',
    'Nobody has to drive to Pretoria. The brief is a call, the design sits on a private preview link that opens just as well on the workshop PC as on the reception phone, and comments come back in a single marked-up PDF or a WhatsApp thread.',
  ],
  servicesHeading: 'Website packages for Vaal Triangle businesses',
  servicesIntro:
    'Every card carries the published rate, and being in the Vaal does not change it.',
  services: [
    {
      title: 'Six pages for firms and practices',
      priceId: 'website-6',
      body:
        'A Vanderbijlpark engineering firm, a Vereeniging practice or a school gets home, about, contact and a couple of service pages: room to explain itself and be found.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'All website sizes',
    },
    {
      title: 'A starter site for a new contractor or guest house',
      priceId: 'website',
      body:
        'Three pages: what you do, where to find you and how to get hold of you. More can be added once the business grows into them.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Starter website detail',
    },
    {
      title: 'A product range online for fabricators and suppliers',
      priceId: 'website-catalog',
      body:
        'A searchable, filterable catalogue for steel and engineering suppliers whose buyers still prefer to phone or email the order through.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'How catalogues work',
    },
    {
      title: 'Selling online past the Vaal',
      priceId: 'ecommerce',
      body:
        'For retailers and producers with customers elsewhere in the country. Basic gives you the shop itself, the product listings and card payments through a gateway.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'Store tiers',
    },
    {
      title: 'Showing up for Vereeniging and Vanderbijlpark searches',
      priceId: 'seo-local-setup',
      body:
        'A Vereeniging search should turn up Vereeniging firms. This set-up is aimed at getting yours among them.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'Local SEO pricing',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'A guest house takes booking enquiries and a fabricator takes quote requests, and both collect personal details. What you get is a privacy policy, a consent banner for cookies and wording on how data is used, as set-up work rather than legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA details',
    },
  ],
  districtsHeading: 'What each Vaal Triangle town needs from a site',
  districtsIntro:
    'The town you trade from does not change the price. What the site needs does vary, as the notes show.',
  districts: [
    {
      name: 'Vanderbijlpark',
      note: 'Engineering, fabrication, contractors and industrial suppliers, plus professional practices in the town centre. Capability sites and catalogues for large buyers.',
    },
    {
      name: 'Vereeniging',
      note: 'Retail, professional practices, manufacturers and property firms. A page for each service keeps the site easy to scan.',
    },
    {
      name: 'Meyerton & Henley-on-Klip',
      note: 'Owner-run businesses, trades and small manufacturers close to the N1, where the person updating the site is usually the person running the business.',
    },
    {
      name: 'Three Rivers & the Vaal River',
      note: 'Guest houses, lodges, event venues and leisure businesses. Phone-friendly sites where the prices and the enquiry route are never hard to find.',
    },
    {
      name: 'Sasolburg & the Free State side',
      note: 'Suppliers and service firms working across the river get the same remote arrangement.',
    },
  ],
  industriesHeading: 'Website notes for Vaal sectors',
  industries: [
    {
      name: 'Engineering, fabrication and industrial suppliers',
      body:
        'A steel or fabrication buyer wants capability, standards and a named contact. List your processes and certifications near the top, give every product line or service a page, and make the phone number easy to tap. Credentials go on the site only if you can show them, so we work from the real documents.',
    },
    {
      name: 'Contractors and trades',
      body:
        'Customers want proof that you do what you say. Show real jobs with a line on what each involved, and add your registrations where people will see them.',
    },
    {
      name: 'Guest houses, lodges and leisure',
      body:
        'Someone choosing a riverside stay compares photographs first. Rooms and prices should be two taps away, the enquiry button always visible, and the holiday rates changed before the holidays arrive.',
    },
    {
      name: 'Professional practices and retailers',
      body:
        'A practice or shop is judged on three things: where it is, when it is open and who is behind it. Show them first, and let each service have its own page.',
    },
  ],
  localWork: [],
  processHeading: 'How a remote Vaal website project runs',
  process: [
    {
      title: 'One call, one written scope',
      body: 'The first call is about your customers, your products or rooms, and the material you have on hand. The scope then arrives in writing, with every page and feature listed beside a fixed price.',
    },
    {
      title: 'Preview link and one list of changes',
      body: 'The work appears on the preview link as it develops. Send changes as one PDF or a WhatsApp thread; the price covers two rounds.',
    },
    {
      title: 'Documents, rates and launch',
      body: 'A fabricator sends capability documents and certificates, a guest house its rooms and rates. Once it has been tested on phones and laptops it goes live. Content management comes with the three-, six- and nine-page packages, so a new rate card is an edit you make.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Vanderbijlpark or Vereeniging?',
      a: 'No. The one studio is in Waterkloof Glen, Pretoria (194 Bancor Ave), and nobody on the team is based in the Vaal Triangle. A project can run entirely by video call, WhatsApp and the preview link, and the studio can host a meeting if one would help.',
    },
    {
      q: 'We are in Sasolburg, on the Free State side. Does that change anything?',
      a: 'No. The arrangement is the same remote one, at the same published prices. Our [website cost guide](/creative-industry-blog-pretoria/website-design-cost-pretoria-2026) explains what moves a price up or down.',
    },
    {
      q: 'What should a riverside guest house or lodge put first?',
      a: 'Photographs of the rooms and the setting, the prices, and an enquiry or booking button that stays in view on a phone. A three-page starter site can carry all of that to begin with.',
    },
    {
      q: 'Can you improve a website we already have?',
      a: 'Yes. When the trouble is that the site never shows up in search, a technical SEO audit finds the cause. When the business has moved on and the site has not, rebuilding makes more sense. You will get our honest view on which applies.',
    },
    {
      q: 'Whose name goes on the domain?',
      a: 'Hosting and the domain come from a provider that you pay directly, and the domain is registered to you rather than to us. The administrator logins are handed over at launch.',
    },
  ],
  closingHeading: 'Send us the brief for your site',
  closing:
    'Two lines will do: what the business does and the date the site has to be working. We follow up with a video call, then the scope and quote on paper. You may also like our guide to [choosing a web design company](/creative-industry-blog-pretoria/how-to-choose-a-web-design-company-pretoria).',
};

export default page;
