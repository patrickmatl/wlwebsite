import type { AreaPage } from '@/data/area-pages';
import { rand } from '@/data/faqs/catalogue';
import { STANDARD_INCLUSIONS } from '@/data/pricing';

/**
 * Company profile design, a service page for Pretoria. Derived page-count totals from the pack were removed because
 * only per-page and catalogue prices may appear on the site (see guards.test.ts).
 * Content comes from the SEO pack (wlcreationx-seo-pack/company-profile-design-pretoria.html), reviewed and corrected before use.
 * Read the rules at the top of area-pages.ts. Do not copy this entry for another place.
 *
 * The per-page rate and the ownership sentence are read from pricing.ts below, so this page cannot drift
 * from the catalogue. This entry is only ever read on the server, so importing pricing.ts costs the browser nothing.
 */
/** The per-page price as the catalogue formats it, with the site's comma grouping. rand() throws if the item is missing. */
const PER_PAGE = rand('company-profile');
if (!/ per page$/.test(PER_PAGE)) {
  throw new Error('company-profile-design-pretoria: "company-profile" in pricing.ts is no longer priced per page');
}
/** The same amount without "per page", for the places where "per page" is already in the sentence. */
const RATE = PER_PAGE.replace(/ per page$/, '');
/** The STANDARD_INCLUSIONS ownership sentence, word for word. It is the only ownership wording this site may use. */
const OWNERSHIP = STANDARD_INCLUSIONS.find((line) => line.startsWith('You own the artwork'));
if (!OWNERSHIP) {
  throw new Error('company-profile-design-pretoria: the ownership line is missing from STANDARD_INCLUSIONS');
}

const page: AreaPage = {
  slug: "company-profile-design-pretoria",
  kind: "company-profile",
  coverage: "in-person",
  province: 'Gauteng',
  placeName: "Pretoria",
  linkLabel: "Company profile design in Pretoria",
  metaTitle: `Company Profile Design Pretoria | ${RATE}/Page | WL CreationX`,
  // 154 characters. It names the price, what the price includes and who the layouts are for.
  metaDescription: `Company profile design in Pretoria at ${PER_PAGE}: two design options, two rounds of changes and print-ready files. Layouts for tenders and new clients.`,
  eyebrow: "Company profiles · Pretoria studio",
  h1: "Company Profile Design in Pretoria",
  lead: `Your company profile is often the first thing a procurement officer, investor or new client reads about you, and tender bids commonly include one. We design company profiles at ${PER_PAGE} from our studio in Waterkloof Glen, and we can work with companies elsewhere in South Africa remotely. Every profile comes with two design options and print-ready files.`,
  ctaLabel: "Get a company profile quote",
  quickFacts: [
    { label: "Design", value: PER_PAGE },
    { label: "Design options", value: "Two, so you can compare" },
    { label: "Studio", value: "Waterkloof Glen, Pretoria. Founded 2013" },
  ],
  introHeading: "How many pages you actually need",
  intro: [
    "Most profiles grow because nobody decides what to leave out. Before you count pages, decide who reads it. A tender evaluator scores against a checklist and wants evidence in a predictable order. A prospective client flicks through for reassurance and a sense of scale. An investor looks for numbers and the people behind them.",
    "As a rough guide, an 8-page profile holds a cover, an introduction, your services, two or three project highlights, your team and contact details. At 12 pages you have room for proper case studies, a client list and any certificates you want to show. Profiles of 16 pages and longer are usually tender documents carrying certificates, equipment lists and a full project register.",
  ],
  servicesHeading: "What a company profile costs",
  servicesIntro: "We charge per page, so the price follows the length of the document and is quoted before work starts. Design only: copywriting, new photography and printing are quoted separately. Longer reports have their own pricing, see [annual report design](/pricing/annual-report-design-and-print-pretoria).",
  services: [
    { title: "Company profile design", priceId: "company-profile", body: "Layout and design of your profile with two design options for the look, two rounds of changes built into the quoted price and print-ready files. Eight pages suits a small service business, twelve gives room for case studies and a client list, and sixteen or more is typical for tender documents and multi-division companies.", href: "/pricing/marketing-materials-pretoria", linkLabel: "Marketing material prices" },
    { title: "Company folder", priceId: "company-folder", body: "A folder to hold the printed profile and quotes, in the same style.", href: "/pricing/print-design-pretoria", linkLabel: "Print design prices" },
    { title: "PowerPoint concept pack", priceId: "powerpoint", body: "Five template slides for pitches, matching the profile.", href: "/pricing/presentation-design-services-pretoria", linkLabel: "Presentation design" },
    { title: "Z-fold brochure", priceId: "brochure", body: "A short version of the profile to hand out.", href: "/pricing/print-design-pretoria", linkLabel: "Print design prices" },
    { title: "Letterhead", priceId: "letterhead", body: "Letterhead in the same style as the profile.", href: "/pricing/graphic-design-pretoria#business-stationery", linkLabel: "Stationery prices" },
    { title: "Business card", priceId: "business-card", body: "Business cards that match the profile.", href: "/pricing/graphic-design-pretoria#business-stationery", linkLabel: "Stationery prices" },
  ],
  // Layout only. This section says how pages are arranged, not what a bid must contain: the tender document sets that.
  districtsHeading: "What goes into a company profile for a tender",
  districtsIntro: "We leave a page for each document your bid asks for, so the person scoring it can find each one without searching. Your tender document sets what is required, so send us its list. These are the sections we plan layouts around:",
  districts: [
    { name: "Company details and contact page", note: "Your name, address and contact people on one page near the front. A reader should know who to call without turning a page." },
    { name: "Services and capabilities", note: "One section for each service. The evaluator can go straight to the one the bid asks about." },
    { name: "Project references", note: "The client, value, dates and a contact person for each one, in a table or on a page of its own. Every reference can then be checked quickly." },
    { name: "Key staff and qualifications", note: "A short entry for each person you supply. For a larger team, an organogram shows who reports to whom." },
    { name: "Plant, vehicles and equipment", note: "For contractors: a list or table of what you operate, with photographs where you have them." },
    { name: "Certificates and registrations", note: "The ones you supply, one page for each, laid out in the order your bid lists them." },
  ],
  industriesHeading: "Profiles by industry",
  industries: [
    { name: "Construction and engineering", body: "Project photography carries these profiles, so we plan spreads around your best sites with the scope, value and client beside each one. Any certificates you supply sit near the front." },
    { name: "Security companies", body: "The profile shows the sites you guard, your control room and your response times. We give armed response, guarding and technical services a section each, so a buyer can find the one they need." },
    { name: "Professional services", body: "Law, accounting and consulting firms sell their people. Partner profiles, sector experience and a few short case studies matter more here than glossy imagery." },
    { name: "Manufacturers and suppliers", body: "Product ranges, capacity, certifications and delivery areas. Where the range is large, we pair the profile with a [product catalogue or brochure](/pricing/marketing-materials-pretoria) so the profile stays short." },
  ],
  localWork: [],
  processHeading: "How the work runs",
  process: [
    { title: "Brief", body: "You send your content, logo and photos, or, by arrangement, we meet at the studio in Waterkloof Glen to go through them. We confirm the page count and give you a fixed quote. Start gathering the rest early: project photos from site managers, updated certificates and client permissions for references. Layout cannot finish until they are in, and a tender deadline will not move." },
    { title: "Two design options", body: "We design the cover and a sample spread in two different directions so you can compare them properly." },
    { title: "Full layout", body: "Once you pick a direction, we lay out every page, including tables, charts and certificate pages." },
    { title: "Two rounds of changes", body: "You mark up the PDF and we make the changes. Two rounds are built into the quoted price. Further rounds are charged separately if you need them." },
    { title: "Handover", body: "You receive the final print-ready files, with the print setup checked." },
  ],
  faqs: [
    { q: "How much does a company profile cost in South Africa?", a: `Ours are priced per page at ${RATE}, which includes two design options, print-ready files and two rounds of changes. The total follows the page count you choose, and we quote it before work starts. Writing, new photography and printing are separate if you need them.` },
    { q: "How many pages should my company profile have?", a: "Enough to answer what your reader is checking, and no more. A small service business can say it all in eight pages. Profiles for tender bids usually run to 16 pages or more once certificates, references and project photos are in." },
    { q: "Can you write the content for us?", a: "Yes. Our [copywriting service](/pricing/copywriting-services-pretoria-johannesburg) can interview you and write the profile, or edit what you already have. Text that is final before layout starts keeps the design cost where we quoted it." },
    { q: "Can you update the company profile we already have?", a: "Yes. Send us the current file, or a PDF if the original is lost, along with a list of what has changed. We will quote the pages that need work." },
    { q: "Which files do we receive, and who owns the artwork?", a: `${OWNERSHIP}.` },
    { q: "Can the profile be clickable for email?", a: "Yes. We can add a contents page that jumps to each section, plus live links to your website, email and map. For a more involved document with buttons and embedded media, see [interactive PDF design](/pricing/interactive-digital-publication-interactive-pdf-design-pretoria)." },
  ],
  closingHeading: "Get a fixed quote for your profile",
  closing: "Tell us roughly how many pages you need and what the profile is for. We will come back with a fixed price. Call [+27 62 369 3769](tel:+27623693769), email [info@wlcreationx.co.za](mailto:info@wlcreationx.co.za) or [send a brief online](/get-in-touch-pretoria).",
  extraSections: [
  ],
  relatedLinks: [
    { href: "/creative-industry-blog-pretoria/company-profile-design-cost-south-africa", label: "Company profile design cost in South Africa" },
    { href: "/branding-solutions-pretoria", label: "Brand identity packages" },
    { href: "/pricing/annual-report-design-and-print-pretoria", label: "Annual report design" },
    { href: "/pricing/presentation-design-services-pretoria", label: "Presentation design" },
    { href: "/pricing/photography-pretoria", label: "Corporate photography" },
    { href: "/creative-industry-blog-pretoria/corporate-branding-south-africa", label: "Corporate branding: what it includes and costs" },
  ],
};

export default page;
