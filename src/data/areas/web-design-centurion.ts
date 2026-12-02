import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';
import { includesLine } from '@/data/web-packages';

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
  eyebrow: "Centurion · built in Pretoria",
  h1: "Web Design for Centurion Businesses",
  lead: `Centurion sits between Pretoria and Johannesburg, and a website for a business here usually has to win clients from both. We build them from our studio in Waterkloof Glen, a short drive away. You can meet us for the brief, follow the build on a preview link and pay a published price: a three-page site is ${randInline('website')}.`,
  ctaLabel: "Get a Centurion website quote",
  quickFacts: [
    { label: "Websites", value: `${rand('website')} for three pages` },
    { label: "Meetings", value: "At our studio in Waterkloof Glen" },
    { label: "Before launch", value: "Preview link to review the site" },
  ],
  introHeading: "Three, six or nine pages?",
  intro: [
    "Most of the decision comes down to how many separate things you sell, because each service or product line deserves its own page if you want it to rank.",
    "Three pages suit a business with one clear offer: a home page, an about page and a contact page. A sole practitioner or a new company testing the market fits well here.",
    "Six pages suits a company that sells several services. It leaves room for three or four service pages, each targeting the search terms its buyers use, plus about and contact.",
    "Nine pages suits companies with several divisions or a project portfolio worth showing.",
    "If you are unsure, list everything you would want a buyer to read and we will map it to pages in the first meeting.",
  ],
  servicesHeading: "Website packages and prices",
  servicesIntro: `The first three cards are priced by page count. A 50% deposit books the project, and we invoice the balance at handover. Add-ons: POPIA set-up (privacy policy, cookie consent and data handling notices) ${rand('popia')}, custom web applications ${randInline('custom-web-app')} and maintenance plans that start at ${rand('maintenance-essential')}. Full detail is on the [website design pricing page](/pricing/website-design-pretoria).`,
  services: [
    { title: "3 Page Custom Website", priceId: "website", body: includesLine('website'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "6 Page Custom Website", priceId: "website-6", body: includesLine('website-6'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "9 Page Custom Website", priceId: "website-9", body: includesLine('website-9'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "Catalogue Website", priceId: "website-catalog", body: includesLine('website-catalog'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "E-commerce website, Advanced", priceId: "ecommerce-advanced", body: includesLine('ecommerce-advanced'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
  ],
  districtsHeading: "Centurion business areas",
  districtsIntro: "Logos, print and branding for the same areas are on the [graphic design in Centurion](/graphic-design-centurion) page.",
  districts: [
    { name: "Highveld Techno Park and Eco Park", note: "Technology and corporate offices here need a site that explains the business clearly to new buyers." },
    { name: "Centurion CBD and Lyttelton", note: "Shops, services and professional firms here need a site that is easy to find and easy to enquire from." },
    { name: "Irene and Doringkloof", note: "Independent businesses here need a site that shows their work and makes booking or contact simple." },
    { name: "Rooihuiskraal, Wierdapark and The Reeds", note: "Local service providers here need a clear site that works well on a phone." },
    { name: "Zwartkop and Hennopspark", note: "Industrial suppliers here need a site with clear service pages and a quick way to request a quote." },
  ],
  industriesHeading: "What Centurion businesses need from a website",
  industries: [
    { name: "Tech and software firms", body: "Companies in Highveld Techno Park and Eco Park sell to other businesses. Case studies, a clear explanation of what the product does and a lead form that reaches sales the same hour matter most. A careers page helps with hiring too." },
    { name: "Engineering and construction", body: "Project galleries with scope and location, certifications, and a downloadable [company profile](/company-profile-design-pretoria) for procurement teams who want a PDF." },
    { name: "Property and estates", body: "Developers and agents working Centurion's newer estates often need a catalogue-style site that lists units or stands with filters, and sends enquiries rather than taking payment." },
    { name: "Practices and clinics", body: "Hours, practitioners, medical aids accepted and directions from the N1 or R21. Keep the booking button on every page." },
  ],
  localWork: [],
  processHeading: "",
  process: [
  ],
  faqs: [
    { q: "Can we meet in person?", a: "Yes, by arrangement, at our Waterkloof Glen studio, which is a short drive from Centurion. Phone or email first to book a time. Reviews in between happen on a preview link, which saves everyone the trip." },
    { q: "Can you take over a website another developer built?", a: "Usually, yes. We first check who holds the domain, hosting and admin logins, since that decides how easy the handover is. Then we tell you whether to keep and improve the current site or rebuild it." },
    { q: "What is the difference between a catalogue site and an online shop?", a: `A catalogue site (${rand('website-catalog')}) shows your products with search and filtering, and customers send an enquiry. An online shop starts with the Basic package (${rand('ecommerce')}), which adds an online store and a payment gateway. Advanced (${rand('ecommerce-advanced')}) adds a larger product catalogue and customer accounts with order history.` },
    { q: "Can our website include a careers page or job applications?", a: "Yes. A careers page fits into any package as one of its pages. If applications need to go into a system with CV uploads and screening, that falls under custom development." },
    { q: "How much does a website cost in Centurion?", a: `Our prices are the same across Gauteng. A three-page site is ${randInline('website')}, six pages are ${rand('website-6')} and nine pages are ${rand('website-9')}. A catalogue site is ${rand('website-catalog')}, and online shops start with the Basic package at ${rand('ecommerce')}.` },
  ],
  closingHeading: "Talk to us about your Centurion website",
  closing: "Send a short note on what you do and what the site needs to achieve, and we will reply with a fixed quote. Call [+27 62 369 3769](tel:+27623693769), email [info@wlcreationx.co.za](mailto:info@wlcreationx.co.za) or [use the contact form](/get-in-touch-pretoria).",
  extraSections: [
    { heading: "SEO set-up, and keeping the site working after launch", body: ["The three-page package includes basic SEO setup. The six- and nine-page packages include SEO setup and analytics. A new site does not rank by itself, and we do not promise a position.", `After launch you can update text and photos yourself through the content management system. For software updates, security monitoring and monthly backups handled for you, [maintenance plans](/pricing/website-maintenance-pretoria) start at ${rand('maintenance-essential')}.`] },
  ],
  relatedLinks: [
    { href: "/web-design-pretoria-east", label: "Pretoria East and Menlyn" },
    { href: "/web-design-midrand", label: "Midrand" },
    { href: "/web-design-johannesburg", label: "Johannesburg and Sandton" },
    { href: "/pricing/ecommerce-pretoria", label: "E-commerce packages" },
    { href: "/creative-industry-blog-pretoria/website-design-cost-pretoria-2026", label: "What a website costs in 2027" },
  ],
};

export default page;
