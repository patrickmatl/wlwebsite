import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Centurion web design. Centurion is part of the Pretoria area, so it is covered in person. Client meetings are
 * at the studio (owner decision D14, default). The owner's earlier note allowed meetings at the client's office:
 * ask before putting that back.
 * Content comes from the SEO pack (wlcreationx-seo-pack/web-design-centurion.html), reviewed and corrected before use.
 * Read the rules at the top of area-pages.ts. Do not copy this entry for another place.
 */
const page: AreaPage = {
  slug: "web-design-centurion",
  kind: "web-design",
  coverage: "in-person",
  province: 'Gauteng',
  placeName: "Centurion",
  linkLabel: "Web design in Centurion",
  metaTitle: `Web Design Centurion | Websites ${randInline('website')} | WL CreationX`,
  metaDescription: `Website design for Centurion businesses ${randInline('website')}, from Highveld Techno Park to Irene. Published prices and a Pretoria studio nearby.`,
  eyebrow: "Centurion · part of the Pretoria metro",
  h1: "Web Design for Centurion Businesses",
  lead: `Centurion sits between Pretoria and Johannesburg, and a website for a business here usually has to win clients from both. Our studio in Waterkloof Glen is a short drive across the metro, so the brief, the design walk-through and the handover can all happen face to face. Sites start at ${randInline('website')} for three pages.`,
  ctaLabel: "Get a Centurion website quote",
  quickFacts: [
    { label: "Starting price", value: `${rand('website')}, three pages` },
    { label: "Brief and sign-off", value: "Face to face in Waterkloof Glen" },
    { label: "Between visits", value: "Work in progress on a shared link" },
  ],
  introHeading: "Three, six or nine pages?",
  intro: [
    "Most of the decision comes down to how many separate things you sell, because each service or product line deserves its own page if you want it to rank.",
    "Three pages fit a Lyttelton accountant or an Irene therapist with one clear offer: home, about, contact.",
    "Six pages suit a Techno Park software firm or a Hennopspark supplier with three or four services, each with its own page written in its buyers’ search terms.",
    "Nine pages make sense for a group with separate divisions, or an engineering firm that wants project pages alongside its services.",
    "Not sure? Bring a list of everything a buyer should be able to read to the first meeting, and we will sort it into pages with you at the table.",
  ],
  servicesHeading: "Website packages and prices",
  servicesIntro: `Cards one to three are priced by page count. You pay half to book the project and the rest at handover. POPIA set-up, maintenance and custom applications are add-ons, all listed on the [website design pricing page](/pricing/website-design-pretoria).`,
  services: [
    { title: "3 Page Custom Website", priceId: "website", body: "For the Centurion CBD and Lyttelton practices and shops that need to be found, phoned and visited. Content management and basic SEO setup are part of it.", href: "/pricing/website-design-pretoria", linkLabel: "Three-page site detail" },
    { title: "6 Page Custom Website", priceId: "website-6", body: "The common choice for Techno Park and Eco Park firms selling to other businesses: a page per service, plus SEO setup and analytics to see which pages bring enquiries.", href: "/pricing/website-design-pretoria", linkLabel: "Six-page site detail" },
    { title: "9 Page Custom Website", priceId: "website-9", body: "Engineering and construction firms use the extra pages for a project gallery, certifications and a careers page, without crowding the service pages.", href: "/pricing/website-design-pretoria", linkLabel: "Nine-page site detail" },
    { title: "Catalogue Website", priceId: "website-catalog", body: "Developers marketing units in the newer estates, or Zwartkop suppliers with long product lists, get searchable listings with filters that end in an enquiry.", href: "/pricing/website-design-pretoria", linkLabel: "Catalogue site detail" },
    { title: "E-commerce website, Advanced", priceId: "ecommerce-advanced", body: "For Centurion retailers selling online at volume: a larger catalogue than Basic, plus customer accounts so repeat buyers see their order history.", href: "/pricing/ecommerce-pretoria", linkLabel: "Advanced shop detail" },
  ],
  districtsHeading: "Centurion business areas",
  districtsIntro: "Logos, print and branding for the same areas are on the [graphic design in Centurion](/graphic-design-centurion) page.",
  districts: [
    { name: "Highveld Techno Park and Eco Park", note: "Technology firms and corporate tenants. The site has to explain a technical product to a buyer who has never heard of you." },
    { name: "Centurion CBD and Lyttelton", note: "Shops, professional rooms and service firms. Lead with the address, hours and a number to call." },
    { name: "Irene and Doringkloof", note: "Independent studios, therapists and makers. A gallery of real work and a simple way to book." },
    { name: "Rooihuiskraal, Wierdapark and The Reeds", note: "Neighbourhood trades and services, found mostly on phones. Keep pages short and the call button obvious." },
    { name: "Zwartkop and Hennopspark", note: "Industrial suppliers and workshops. One page per service line and a short quote request." },
  ],
  industriesHeading: "What Centurion businesses need from a website",
  industries: [
    { name: "Tech and software firms", body: "Companies in Highveld Techno Park and Eco Park sell to other businesses. Case studies, a clear explanation of what the product does and a lead form that reaches sales the same hour matter most. A careers page helps with hiring too." },
    { name: "Engineering and construction", body: "Show completed projects with their scope and location, list your registrations, and offer a [company profile](/company-profile-design-pretoria) as a PDF, since tender panels often ask for one." },
    { name: "Property and estates", body: "Developers and agents working Centurion's newer estates often need a catalogue-style site that lists units or stands with filters, and sends enquiries rather than taking payment." },
    { name: "Practices and clinics", body: "Hours, practitioners, medical aids accepted and directions from the N1 or R21. Keep the booking button on every page." },
  ],
  localWork: [],
  processHeading: "How a Centurion project runs",
  process: [
    { title: "Sit down at the studio", body: "Bring your brochure, your old site or a list of what you sell. We work out the pages together across the table, and you leave with a clear idea of the quote that follows." },
    { title: "Watch it take shape", body: "As pages are built they appear on a link you can open at your desk. Two rounds of changes come with the quoted price." },
    { title: "Walk through it before launch", body: "Before the site goes live we can go through it page by page at the studio, then show your team how to edit it themselves." },
  ],
  faqs: [
    { q: "Where do we meet?", a: "At the studio in Waterkloof Glen, Pretoria, a short drive from most of Centurion. Call or email to book a slot so the right person is there. Between meetings, progress is on a shared link." },
    { q: "Our clients are in Pretoria and Johannesburg. Do we need two websites?", a: "No. One site can name both where you genuinely serve them, in the service pages and the contact details. Separate near-identical pages for each city tend to hurt more than help." },
    { q: "Can you take over a website another developer built?", a: "Usually, yes. The first question is who controls the domain, the hosting and the admin logins, because that decides how smooth the move is. After that we advise whether to improve what is there or start again." },
    { q: "Can a property developer list units without selling online?", a: "Yes. That is what the catalogue site is for: units or stands with photos, filters by size or price band and an enquiry button on each. An online shop only makes sense when the buyer pays on the site." },
    { q: "Can our website include a careers page or job applications?", a: "A careers page is simply one of your pages in any package. A full application system with CV uploads and screening is custom development, quoted separately." },
  ],
  closingHeading: "Talk to us about your Centurion website",
  closing: "Tell us what you do and what the site should achieve, and we will set up a time at the studio and follow with a fixed quote. Email [info@wlcreationx.co.za](mailto:info@wlcreationx.co.za) or [use the contact form](/get-in-touch-pretoria).",
  extraSections: [
    { heading: "Search and upkeep after launch", body: ["Every package includes some SEO groundwork: basic setup on three pages, setup plus analytics on six or nine. Ranking still takes time and content, and we will not promise you a position.", `Text and photos are yours to change through the content management system. If you would rather hand off the updates, backups and security checks, [maintenance plans](/pricing/website-maintenance-pretoria) begin at ${rand('maintenance-essential')}.`] },
  ],
  relatedLinks: [
    { href: "/web-design-pretoria-east", label: "Pretoria East and Menlyn" },
    { href: "/web-design-midrand", label: "Web design for Midrand" },
    { href: "/web-design-johannesburg", label: "Sandton and Johannesburg sites" },
    { href: "/pricing/ecommerce-pretoria", label: "Online shop packages" },
    { href: "/creative-industry-blog-pretoria/website-design-cost-pretoria-2026", label: "What a website costs in 2027" },
  ],
};

export default page;
