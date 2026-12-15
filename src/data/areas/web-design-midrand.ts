import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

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
  eyebrow: "Midrand & Waterfall · run remotely from Pretoria",
  h1: "Web Design for Midrand Businesses",
  lead: `Midrand is full of distributors, wholesalers and head offices that sell to the rest of Gauteng and beyond. Their websites have to show large ranges clearly and turn visitors into trade enquiries. We design them remotely from Pretoria, on calls and shared links, at published prices: catalogue sites are ${rand('website-catalog')}.`,
  ctaLabel: "Get a Midrand website quote",
  quickFacts: [
    { label: "Catalogue sites", value: rand('website-catalog') },
    { label: "Online shops, Basic", value: rand('ecommerce') },
    { label: "Worked", value: "Remotely, by video call and email" },
  ],
  introHeading: "Catalogue site or online shop?",
  intro: [
    "Many Midrand businesses sell to trade buyers who want a quote, an account or a delivery date before money changes hands. For them a catalogue is the better tool: the whole range, searchable and filterable, with an enquiry button on each product that drops straight into your sales inbox.",
    "When a buyer can pick, pay and wait for the courier without talking to anyone, you need a shop instead. Basic gives you the store and the payment gateway; Advanced handles a bigger range and lets customers log in to see past orders.",
    "Some businesses need both: a public catalogue, and trade pricing behind a login for approved buyers. That is custom work, and we scope it before quoting.",
  ],
  servicesHeading: "Website packages and prices",
  servicesIntro: `Distributors usually choose between the catalogue and the Advanced shop; head offices between six and nine pages. Half the fee books the work. Add-ons such as POPIA set-up and maintenance are on the [website design pricing page](/pricing/website-design-pretoria).`,
  services: [
    { title: "3 Page Custom Website", priceId: "website", body: "Enough for a Noordwyk or Vorna Valley firm with a single service: what you do, who you are, how to reach you.", href: "/pricing/website-design-pretoria", linkLabel: "Three-page website" },
    { title: "6 Page Custom Website", priceId: "website-6", body: "Kyalami and Carlswald business-park tenants can give each service line a page that answers a buyer’s questions before the first call.", href: "/pricing/website-design-pretoria", linkLabel: "Six-page website" },
    { title: "9 Page Custom Website", priceId: "website-9", body: "A Waterfall head office can cover its divisions, leadership, locations and accreditations, with room to spare for news or careers.", href: "/pricing/website-design-pretoria", linkLabel: "Nine-page website" },
    { title: "Catalogue Website", priceId: "website-catalog", body: "Built for the distributor along the Halfway House corridor: the full range online with search and filters, and every product ending in a trade enquiry.", href: "/pricing/website-design-pretoria", linkLabel: "Catalogue website" },
    { title: "E-commerce website, Advanced", priceId: "ecommerce-advanced", body: "For a wholesaler who also sells direct: a larger product range than Basic and buyer accounts that keep each customer’s order history.", href: "/pricing/ecommerce-pretoria", linkLabel: "Advanced online shop" },
  ],
  districtsHeading: "Midrand business areas",
  districtsIntro: "For logos, print and signage in the area, see [graphic design in Midrand](/graphic-design-midrand). Johannesburg and Sandton businesses can start at [web design in Johannesburg](/web-design-johannesburg).",
  districts: [
    { name: "Waterfall City", note: "Corporate and regional offices. Visitors want to know quickly who the company is, what it does and whom to contact." },
    { name: "Halfway House and Grand Central", note: "Distributors and suppliers along the old Pretoria road, competing to be the one a buyer finds when searching for a supplier nearby." },
    { name: "Kyalami and Carlswald", note: "Business parks full of B2B tenants. Service pages should settle a buyer’s questions before the phone rings." },
    { name: "Noordwyk, Vorna Valley and Erand Gardens", note: "Smaller firms whose customers mostly arrive on a phone. Light pages and an obvious enquiry button." },
  ],
  industriesHeading: "Sites that work for distributors and head offices",
  industries: [
    { name: "Product data that stays current", body: "A distributor’s range moves: new lines, discontinued ones, changed specs. Say how often yours changes, and we plan the catalogue so your team can keep up with it." },
    { name: "Spec sheets and downloads", body: "Trade buyers look for data sheets on the product page itself. List the documents you hold and we will say how they fit the package." },
    { name: "Enquiries routed to the right person", body: "An enquiry about pumps should not land with the person who handles cables. Tell us who covers which range and we will advise on how the enquiry form should route them." },
    { name: "Head office credibility", body: "Leadership, locations and accreditations on the site, with a [company profile](/company-profile-design-pretoria) to download for any supplier-vetting process." },
  ],
  localWork: [],
  processHeading: "How a Midrand project runs from Pretoria",
  process: [
    { title: "Map the range", body: "On a video call we go through your product groups, how buyers order today and who answers enquiries. The quote follows by email, fixed, with the structure of the catalogue set out." },
    { title: "Load and shape the catalogue", body: "You send product data as a spreadsheet, with photos and spec sheets. We build the categories and filters around how your buyers search, and share progress on a link." },
    { title: "Test the enquiry route", body: "Before launch your sales team sends test enquiries from the staging site to check each reaches the right person. Two rounds of changes are included." },
  ],
  faqs: [
    { q: "Is Midrand too far from your studio to work together?", a: "Not at all. The work runs by video call and email, and the studio in Waterkloof Glen is roughly 30 to 40 minutes up the N1, depending on traffic, if you want to meet there by appointment. A visit to your premises is by arrangement, with travel quoted and agreed first." },
    { q: "Can our distributors or sales reps get a price list that the public cannot see?", a: `Yes, through a login-protected trade area. That is custom development, priced ${randInline('custom-web-app')}, so we scope it with you before quoting.` },
    { q: "Can product pages carry spec sheets and data sheets?", a: "Usually, yes, so a buyer does not have to email to ask. Tell us how many documents you have and we will confirm how they fit the package you choose." },
    { q: "We are on a site builder. Can you move us without losing our search traffic?", a: "Yes. We note which pages bring in visits and enquiries, rebuild them, carry the content across and point every old address at its new one. That protects what you have built up, though nobody can promise where a page will rank." },
    { q: "Who keeps the site running after launch?", a: `You can, through the content management system. If you would rather not, maintenance plans from ${randInline('maintenance-essential')} cover updates, security monitoring and monthly backups; the Professional plan adds content updates.` },
  ],
  closingHeading: "Scope your Midrand website",
  closing: "Send a rough count of your products, who buys them and how orders reach you today. We will suggest a package and come back with a fixed quote. Phone [+27 62 369 3769](tel:+27623693769) or [send a brief](/get-in-touch-pretoria).",
  extraSections: [
    { heading: "Replacing a site that already gets search traffic", body: ["An old-looking site may still rank for a few useful searches, and a rushed rebuild can lose that overnight. So before anything is switched off, we:"], bullets: ["Check which of the current pages bring in enquiries or visits from search, and keep them.", "Send every old address to its new one, so visitors and search engines follow the move."] },
  ],
  relatedLinks: [
    { href: "/pricing/ecommerce-pretoria", label: "Shop packages" },
    { href: "/pricing/custom-development-pretoria", label: "Custom development" },
    { href: "/pricing/product-photography-pretoria", label: "Product photography" },
    { href: "/web-design-centurion", label: "Centurion websites" },
    { href: "/web-design-pretoria-east", label: "Pretoria East websites" },
  ],
};

export default page;
