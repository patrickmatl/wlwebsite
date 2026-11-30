import type { AreaPage } from '@/data/area-pages';

/**
 * Cape Town web design: served remotely from the Pretoria studio, with
 * in-person meetings at the studio for clients who are in Gauteng. No office,
 * staff or phone number in Cape Town. Read the rules at the top of
 * area-pages.ts. Written for Cape Town on its own; do not copy for another city.
 */
const page: AreaPage = {
  slug: 'web-design-cape-town',
  kind: 'web-design',
  coverage: 'remote',
  province: 'Western Cape',
  placeName: 'Cape Town',
  linkLabel: 'Web design for Cape Town businesses',
  metaTitle: 'Web Design for Cape Town Businesses | WL CreationX',
  metaDescription:
    'Business websites, online shops and catalogue sites for Cape Town companies, built remotely by our Pretoria studio at published page-count prices.',
  eyebrow: 'Cape Town · built in Pretoria, run remotely',
  h1: 'Web Design for Cape Town Businesses',
  lead:
    'WL CreationX is a Pretoria web design studio that builds websites and online shops for Cape Town companies at a distance. The scope and the price are agreed in writing before work starts, reviews happen on video call and WhatsApp, and you can meet us in person at our Pretoria studio whenever you are in Gauteng.',
  ctaLabel: 'Get a Cape Town website quote',
  quickFacts: [
    { label: 'Where we are', value: 'One studio, in Pretoria' },
    { label: 'Reviews', value: 'Video call, WhatsApp, email' },
    { label: 'Typical build', value: 'One to four weeks once content is ready' },
  ],
  introHeading: 'A Cape Town website, built by a studio that quotes by the page',
  intro: [
    'Cape Town has a deep pool of web designers, and we would not tell you otherwise. The Cape Town businesses that brief us tend to have one of three reasons. They want a fixed price for a stated number of pages instead of an open-ended hourly estimate. They sell into Gauteng and want the site written and designed with that buyer in mind. Or they already work with us on print and branding and want the website to match.',
    'Everything is done remotely, by the same team that builds sites for our Pretoria clients. You will not have a developer sitting in your office, so we replace that with a clear written scope, a staging link you can click through on your own phone and laptop, and review calls booked at times that suit your trading day. Where Cape Town clients are travelling to Gauteng anyway, the studio in Waterkloof Glen is open on weekdays from eight to five and on Saturdays.',
    'The one thing distance does not change is ownership. The domain should be registered in your name, you receive the administrator logins at handover, and the finished site belongs to your business once it is paid for.',
  ],
  servicesHeading: 'Websites Cape Town businesses ask us to build',
  servicesIntro:
    'Ordered by how often we are asked. The price on each card is the published rate for that package, and the page it links to has the full list of what is included.',
  services: [
    {
      title: 'A six-page business website',
      priceId: 'website-6',
      body:
        'Home, about, two service pages, a portfolio or case-study page and a contact page. This is the right size for a Cape Town practice or small firm that needs to be found, explain what it does and take enquiries. Each page is designed for its job, with search set-up and analytics in place before launch.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Website design packages and prices',
    },
    {
      title: 'An online shop',
      priceId: 'ecommerce',
      body:
        'For makers and producers who want to sell direct to customers across the country. The Basic package covers the store, the product catalogue and the payment gateway, so a customer in Johannesburg can order as easily as one in Constantia. Larger shops move up to the Advanced and Premium packages.',
      href: '/pricing/ecommerce-pretoria',
      linkLabel: 'E-commerce website pricing',
    },
    {
      title: 'A catalogue website',
      priceId: 'website-catalog',
      body:
        'If you show products to trade buyers or walk-in customers but do not take payment online, a catalogue site with search and filtering lets people find the right item quickly and phone or email to order.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'Catalogue website detail',
    },
    {
      title: 'POPIA set-up',
      priceId: 'popia',
      body:
        'Any site with a contact form, a newsletter sign-up or tracking cookies collects personal information. We add a privacy policy, a cookie consent banner and data handling notices. This is practical set-up, not legal advice.',
      href: '/pricing/website-design-pretoria',
      linkLabel: 'POPIA compliance set-up',
    },
    {
      title: 'Local search set-up',
      priceId: 'seo-local-setup',
      body:
        'A Cape Town business needs to appear for searches that include the suburb or the city. Local SEO set-up covers the business details and the on-page signals that tell search engines where you work.',
      href: '/pricing/seo-pretoria',
      linkLabel: 'SEO services and pricing',
    },
    {
      title: 'Monthly website maintenance',
      priceId: 'maintenance-essential',
      body:
        'Software updates, security monitoring and monthly backups, so the site does not quietly become a risk. Optional, and a good fit if nobody on your team wants to look after updates.',
      href: '/pricing/website-maintenance-pretoria',
      linkLabel: 'Website maintenance plans',
    },
  ],
  districtsHeading: 'Cape Town business areas we build for',
  districtsIntro:
    'We work with companies across the metro, and the kind of site tends to follow the area. Because we are remote, the suburb never affects the price.',
  districts: [
    {
      name: 'City Bowl & the Foreshore',
      note: 'Professional services, hospitality venues and head offices. Service-led sites with clear enquiry paths, and booking pages for venues.',
    },
    {
      name: 'Woodstock, Salt River & Observatory',
      note: 'Independent brands, studios and food businesses. Portfolio-style sites and small online shops for owner-run businesses.',
    },
    {
      name: 'Century City & Tyger Valley',
      note: 'Corporate offices, professional practices and medical groups. Sites that explain several services to different audiences and stay easy to update.',
    },
    {
      name: 'Claremont & the southern suburbs',
      note: 'Owner-run practices, schools and advisers. Calm, readable sites where trust matters more than animation.',
    },
    {
      name: 'Montague Gardens & Epping',
      note: 'Manufacturers and distributors. Catalogue sites with product search for trade buyers.',
    },
  ],
  industriesHeading: 'Practical website notes for Cape Town sectors',
  industries: [
    {
      name: 'Hospitality and tourism',
      body:
        'Many of your visitors will arrive on a phone, often from overseas, so the booking or enquiry button has to be reachable without scrolling and the page has to load well on a mobile connection. Show prices and directions in plain English, and plan content updates for the seasons rather than rebuilding at the last minute.',
    },
    {
      name: 'Wine and artisanal food producers',
      body:
        'Selling direct means a shop that handles delivery to other provinces clearly: say what shipping costs and how long it takes before the customer reaches checkout. Keep product photography consistent across the range so a new vintage or flavour can be added in minutes.',
    },
    {
      name: 'Technology start-ups',
      body:
        'A visitor gives your home page a few seconds. Say what the product does in one sentence, show it working, and put the next step above the fold. Start with a focused site and add pages as the business grows, instead of paying up front for pages you do not yet need.',
    },
    {
      name: 'Professional and financial services',
      body:
        'Clients compare you with other firms before they call. Give each service its own page, name the people they will deal with, and keep the contact route obvious. Separate pages for separate services also give search engines more specific pages to rank.',
    },
  ],
  localWork: [],
  processHeading: 'How a remote Cape Town website project runs',
  process: [
    {
      title: 'A video call and a written scope',
      body: 'We go through what you sell, who buys it and what content you already have. A written scope follows by email, listing the pages, the features and the price, so there are no surprises.',
    },
    {
      title: 'Design shared on a staging link',
      body: 'You see the design running on a private link, on your own phone and laptop, and mark up changes in a PDF or leave comments by WhatsApp. Revision rounds are included.',
    },
    {
      title: 'Content, build and testing',
      body: 'Content is the usual cause of delay, so we agree early who is writing what and by when. We test the finished site on mobile and desktop before it goes live.',
    },
    {
      title: 'Launch, training and handover',
      body: 'We put the site live, train you to edit it, and hand over the administrator logins. Domain and hosting accounts stay in your name.',
    },
  ],
  faqs: [
    {
      q: 'Is there a WL CreationX office in Cape Town?',
      a: 'No. Our only studio is at 194 Bancor Ave, Waterkloof Glen, Pretoria. We have no staff, phone line or meeting room in Cape Town. Every Cape Town website is built remotely by the same team that works with our Pretoria clients, and you are welcome to meet us at the studio whenever you are in Gauteng.',
    },
    {
      q: 'How much does a website cost for a Cape Town business?',
      a: 'The same as for a Pretoria business. Packages are priced by page count and features, and the current rates are on this page and on our website design pricing page. Hosting and domain registration are paid separately to the provider.',
    },
    {
      q: 'How long does a website take to build?',
      a: 'Most projects take one to four weeks once the content is ready. Catalogue and e-commerce sites take longer because products have to be loaded and tested. A rush service is available at 50% on top of the package price for delivery in five to seven business days.',
    },
    {
      q: 'How do we review the design if we never meet?',
      a: 'You review the site on a private link, on your own devices, and send changes as a marked-up PDF or by WhatsApp. We talk through anything unclear on a video call.',
    },
    {
      q: 'Will we own the website and the domain?',
      a: 'Yes. Your domain should be registered in your name or your company name, and at handover you receive the administrator logins. The design we built for you belongs to your business once the project is paid for.',
    },
    {
      q: 'Can you help our site show up for Cape Town searches?',
      a: 'Every package includes basic on-page search set-up. For a stronger local presence we offer local SEO set-up and ongoing SEO packages, and we will tell you honestly what is realistic for your market.',
    },
  ],
  closingHeading: 'Ready to scope your website?',
  closing:
    'Send us a short note on what the site has to do and when you need it live. We will set up a video call, then send a written scope and a fixed quote you can approve from Cape Town.',
};

export default page;
