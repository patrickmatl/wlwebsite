import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';
import { includesLine } from '@/data/web-packages';

/**
 * Midrand web design. Served remotely from the Pretoria studio (owner decision 2026-11-30: in person only in
 * Pretoria, remote everywhere else, on-site work by arrangement with travel quoted and agreed first).
 * Content comes from the SEO pack (wlcreationx-seo-pack/web-design-midrand.html), reviewed and corrected before use.
 * Read the rules at the top of area-pages.ts. Do not copy this entry for another place.
 */
const page: AreaPage = {
  slug: "web-design-midrand",
  kind: "web-design",
  coverage: "remote",
  province: 'Gauteng',
  placeName: "Midrand",
  linkLabel: "Web design in Midrand",
  metaTitle: `Web Design Midrand | Websites ${randInline('website')} | WL CreationX`,
  metaDescription: `Midrand web design ${randInline('website')} for Waterfall, Halfway House and Kyalami businesses. Catalogue sites and online shops, built remotely from our Pretoria studio.`,
  eyebrow: "Midrand & Waterfall · built in Pretoria",
  h1: "Web Design for Midrand Businesses",
  lead: `Midrand is full of distributors, wholesalers and head offices that sell to the rest of Gauteng and beyond. Their websites have to show large ranges clearly and turn visitors into trade enquiries. We build them from our Pretoria studio at published prices: a three-page site is ${randInline('website')} and online shops start at ${rand('ecommerce')}.`,
  ctaLabel: "Get a Midrand website quote",
  quickFacts: [
    { label: "Websites", value: `${rand('website')} for three pages` },
    { label: "Catalogue sites", value: rand('website-catalog') },
    { label: "Online shops, Basic", value: rand('ecommerce') },
  ],
  introHeading: "Catalogue site or online shop?",
  intro: [
    `Many Midrand businesses sell to trade buyers who expect a quote, a credit account or a delivery conversation before they pay. For them, a catalogue website often works better than a shop. It lists your products with search and filtering, and every product page ends in an enquiry that lands with your sales team. It costs ${rand('website-catalog')}.`,
    `If customers can choose, pay and wait for delivery without speaking to anyone, you need an online shop. The Basic package is ${rand('ecommerce')} and adds an online store and a payment gateway. Advanced, at ${rand('ecommerce-advanced')}, adds a larger product catalogue and customer accounts with order history.`,
    "Some businesses need both: a public catalogue, and trade pricing behind a login for approved buyers. That is custom work, and we scope it before quoting.",
  ],
  servicesHeading: "Website packages and prices",
  servicesIntro: `A 50% deposit books the work, and the balance is invoiced at handover. Add-ons: POPIA set-up (privacy policy, cookie consent and data handling notices) ${rand('popia')}; custom web applications ${randInline('custom-web-app')}, scoped with you first; and maintenance plans that start at ${rand('maintenance-essential')}. Full detail is on the [website design pricing page](/pricing/website-design-pretoria).`,
  services: [
    { title: "3 Page Custom Website", priceId: "website", body: includesLine('website'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "6 Page Custom Website", priceId: "website-6", body: includesLine('website-6'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "9 Page Custom Website", priceId: "website-9", body: includesLine('website-9'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "Catalogue Website", priceId: "website-catalog", body: includesLine('website-catalog'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "E-commerce website, Advanced", priceId: "ecommerce-advanced", body: includesLine('ecommerce-advanced'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
  ],
  districtsHeading: "Midrand business areas",
  districtsIntro: "For logos, print and signage in the area, see [graphic design in Midrand](/graphic-design-midrand). Johannesburg and Sandton businesses can start at [web design in Johannesburg](/web-design-johannesburg).",
  districts: [
    { name: "Waterfall City", note: "Offices here need a site that shows who they are, what they offer and how to make contact." },
    { name: "Halfway House and Grand Central", note: "Businesses along this corridor depend on being found when buyers search for a local supplier." },
    { name: "Kyalami and Carlswald", note: "Business parks need clear service pages that answer a buyer's questions before they call." },
    { name: "Noordwyk, Vorna Valley and Erand Gardens", note: "Smaller firms here need a simple site that is quick to load on a phone and easy to enquire from." },
  ],
  industriesHeading: "Sites that work for distributors and head offices",
  industries: [
    { name: "Product data that stays current", body: "A distributor's catalogue needs current product details. Tell us how often your range changes and we will say how that fits the package." },
    { name: "Spec sheets and downloads", body: "Buyers expect specifications and data sheets on each product page. Tell us which documents you have and we will say how they fit the package." },
    { name: "Enquiries routed to the right person", body: "Buyers should be able to ask about a product without searching for the right contact. Tell us who handles which enquiries and we will advise on the enquiry form." },
    { name: "Head office credibility", body: "Leadership, locations, certifications and a downloadable [company profile](/company-profile-design-pretoria) for procurement teams who need to vet you." },
  ],
  localWork: [],
  processHeading: "",
  process: [
  ],
  faqs: [
    { q: "Is Midrand too far from your studio to work together?", a: "Not at all. Midrand projects run remotely: the brief happens on a video call, design reviews happen on a preview link, and you can book a time to meet us in person at our Waterkloof Glen studio, roughly 30 to 40 minutes up the N1 depending on traffic." },
    { q: "How much does an online shop cost?", a: `Online shops start at ${rand('ecommerce')} for the Basic package, which has an online store, a payment gateway and a product catalogue. The Advanced package at ${rand('ecommerce-advanced')} adds a larger product catalogue and customer accounts with order history.` },
    { q: "Can you move our site off a site builder or an old content management system?", a: "Yes. We rebuild the site, carry the content across and redirect the old addresses to the new ones, so search engines can follow the move. Nobody can promise a ranking." },
    { q: "Do you look after the site after launch?", a: `Yes, with a maintenance plan. Plans start at ${randInline('maintenance-essential')} and cover software and plugin updates, security monitoring and monthly backups. The Professional plan adds content updates.` },
    { q: "Can our distributors or sales reps get a price list that the public cannot see?", a: `Yes, a login-protected area with trade pricing is possible. It falls under custom development, which is priced ${randInline('custom-web-app')}, so we scope it with you first.` },
  ],
  closingHeading: "Scope your Midrand website",
  closing: "Tell us how many products you carry, who buys them and how they order today. We will recommend a package and send a fixed quote. Call [+27 62 369 3769](tel:+27623693769), email [info@wlcreationx.co.za](mailto:info@wlcreationx.co.za) or [send a brief](/get-in-touch-pretoria).",
  extraSections: [
    { heading: "How we move a website that already gets search traffic", body: ["Some companies already have a site that ranks for something, even if it looks dated. A careless rebuild can wipe that out overnight. Before we replace a site, we:"], bullets: ["Look at which pages of the current site bring in enquiries or search traffic, so they survive the move.", "Redirect the old web addresses to the new ones, so search engines and visitors can follow."] },
  ],
  relatedLinks: [
    { href: "/pricing/ecommerce-pretoria", label: "E-commerce packages" },
    { href: "/pricing/custom-development-pretoria", label: "Custom development" },
    { href: "/pricing/product-photography-pretoria", label: "Product photography" },
    { href: "/web-design-centurion", label: "Web design in Centurion" },
    { href: "/web-design-pretoria-east", label: "Web design in Pretoria East" },
  ],
};

export default page;
