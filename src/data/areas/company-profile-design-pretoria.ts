import type { AreaPage } from '@/data/area-pages';

/**
 * Company profile design, a service page for Pretoria. Derived page-count totals from the pack were removed because
 * only per-page and catalogue prices may appear on the site (see guards.test.ts).
 * Content comes from the SEO pack (wlcreationx-seo-pack/company-profile-design-pretoria.html), reviewed and corrected before use.
 * Read the rules at the top of area-pages.ts. Do not copy this entry for another place.
 */
const page: AreaPage = {
  slug: "company-profile-design-pretoria",
  kind: "company-profile",
  coverage: "in-person",
  province: 'Gauteng',
  placeName: "Pretoria",
  linkLabel: "Company profile design in Pretoria",
  metaTitle: "Company Profile Design Pretoria | R780/Page | WL CreationX",
  metaDescription: "Company profile design in Pretoria at R780 per page: two design options and print-ready PDFs. Tender-ready layouts for SA businesses.",
  eyebrow: "Company profiles · Pretoria studio",
  h1: "Company Profile Design in Pretoria",
  lead: "Your company profile is often the first thing a procurement officer, investor or new client reads about you, and in South Africa it usually goes in with a tender bid. We design company profiles at R780 per page from our studio in Waterkloof Glen. Every page comes with two design options and files ready to print or email.",
  ctaLabel: "Get a company profile quote",
  quickFacts: [
    { label: "Design", value: "R780 per page" },
    { label: "Design options", value: "Two, so you can compare" },
    { label: "Studio", value: "Waterkloof Glen, Pretoria, since 2013" },
  ],
  introHeading: "How many pages you actually need",
  intro: [
    "Most profiles grow because nobody decides what to leave out. Before you count pages, decide who reads it. A tender evaluator scores against a checklist and wants evidence in a predictable order. A prospective client flicks through for reassurance and a sense of scale. An investor looks for numbers and the people behind them.",
    "As a rough guide, an 8-page profile holds a cover, an introduction, your services, two or three project highlights, your team and contact details. At 12 pages you have room for proper case studies, a client list and your registrations. Profiles of 16 pages and longer are usually tender documents carrying certificates, equipment lists and a full project register.",
  ],
  servicesHeading: "What a company profile costs",
  servicesIntro: "We charge per page, so the price follows the length of the document and is quoted before work starts. Design only: copywriting, new photography and printing are quoted separately. Longer reports have their own pricing, see [annual report design](/pricing/annual-report-design-and-print-pretoria).",
  services: [
    { title: "Company profile design", priceId: "company-profile", body: "Layout and design of your profile with two design options for the look, two revision rounds and print-ready files. Eight pages suits a small service business, twelve gives room for case studies and a client list, and sixteen to twenty is typical for tender documents and multi-division companies.", href: "/pricing/marketing-materials-pretoria", linkLabel: "Marketing material prices" },
    { title: "Company folder", priceId: "company-folder", body: "A folder to hold the printed profile and quotes, in the same style.", href: "/pricing/print-design-pretoria", linkLabel: "Print design prices" },
    { title: "PowerPoint concept pack", priceId: "powerpoint", body: "Five template slides for pitches, matching the profile.", href: "/pricing/presentation-design-services-pretoria", linkLabel: "Presentation design" },
    { title: "Z-fold brochure", priceId: "brochure", body: "A short version of the profile to hand out.", href: "/pricing/print-design-pretoria", linkLabel: "Print design prices" },
    { title: "Letterhead", priceId: "letterhead", body: "Letterhead in the same style as the profile.", href: "/visual-communication-services-pretoria", linkLabel: "Corporate identity items" },
    { title: "Business card", priceId: "business-card", body: "Business cards that match the profile.", href: "/visual-communication-services-pretoria", linkLabel: "Corporate identity items" },
  ],
  districtsHeading: "What a tender-ready company profile includes",
  districtsIntro: "If the profile will go into bid packs, lay it out so an evaluator can find each requirement without searching. We build a contents page around the evidence most South African bid documents ask for:",
  districts: [
    { name: "Registered name, trading name and CIPC registration number", note: "" },
    { name: "Central Supplier Database (CSD) number for government work", note: "" },
    { name: "B-BBEE level, with the certificate or sworn affidavit referenced", note: "" },
    { name: "Tax compliance status, with space to note your SARS PIN", note: "" },
    { name: "CIDB grading for construction work, and professional registrations such as ECSA or SACAP where they apply", note: "" },
    { name: "Project references with the client, value, dates and a contact person", note: "" },
    { name: "Key staff and their qualifications, plus an organogram for larger teams", note: "" },
    { name: "Health and safety, quality and environmental policies or certifications", note: "" },
    { name: "Plant, vehicles and equipment, for contractors", note: "" },
  ],
  industriesHeading: "Profiles by industry",
  industries: [
    { name: "Construction and engineering", body: "Project photography carries these profiles, so we plan spreads around your best sites with the scope, value and client beside each one. CIDB grading and safety records sit near the front." },
    { name: "Security companies", body: "Clients want to see PSIRA registration, the sites you guard, your control room and how fast you respond. We give armed response, guarding and technical services a section each, so a buyer can find the one they need." },
    { name: "Professional services", body: "Law, accounting and consulting firms sell their people. Partner profiles, sector experience and a few short case studies matter more here than glossy imagery." },
    { name: "Manufacturers and suppliers", body: "Product ranges, capacity, certifications and delivery areas. Where the range is large, we pair the profile with a [product catalogue or brochure](/pricing/marketing-materials-pretoria) so the profile stays short." },
  ],
  localWork: [],
  processHeading: "How the work runs",
  process: [
    { title: "Brief", body: "You send your content, logo and photos, or we meet at the studio in Waterkloof Glen to go through them. We confirm the page count and give you a fixed quote." },
    { title: "Two design options", body: "We design the cover and a sample spread in two different directions so you can compare them properly." },
    { title: "Full layout", body: "Once you pick a direction, we lay out every page, including tables, charts and certificate pages." },
    { title: "Two revision rounds", body: "You mark up the PDF and we make the changes. Further rounds are charged separately if you need them." },
    { title: "Handover", body: "You receive a print-ready PDF with bleed and crop marks and a lighter PDF for email and WhatsApp. The step that takes longest is nearly always gathering content: project photos from site managers, updated certificates and client permissions for references. Starting that early is the best way to hit a tender deadline." },
  ],
  faqs: [
    { q: "How much does a company profile cost in South Africa?", a: "Ours are priced per page at R780, which includes two design options, two revision rounds and print-ready files. The total follows the page count you choose, and we quote it before work starts. Writing, new photography and printing are separate if you need them." },
    { q: "How many pages should my company profile have?", a: "Enough to answer what your reader is checking, and no more. A small service business can say it all in eight pages. Companies bidding on tenders usually land between 12 and 20 once registrations, references and project photos are in." },
    { q: "Can you write the content for us?", a: "Yes. Our [copywriting service](/pricing/copywriting-services-pretoria-johannesburg) can interview you and write the profile, or edit what you already have. Text that is final before layout starts keeps the design cost where we quoted it." },
    { q: "Can you update the company profile we already have?", a: "Yes. Send us the current file, or a PDF if the original is lost, along with a list of what has changed. We will quote the pages that need work." },
    { q: "Can we get the editable files?", a: "You receive the final print-ready PDF and a lighter PDF for email. Ask us about editable source files when you request your quote, so it is agreed in writing before work starts." },
    { q: "Can the profile be clickable for email?", a: "Yes. We can add a contents page that jumps to each section, plus live links to your website, email and map. For a more involved document with buttons and embedded media, see [interactive PDF design](/pricing/interactive-digital-publication-interactive-pdf-design-pretoria)." },
  ],
  closingHeading: "Get a fixed quote for your profile",
  closing: "Tell us roughly how many pages you need and what the profile is for. We will come back with a fixed price. Call [+27 62 369 3769](tel:+27623693769), email [info@wlcreationx.co.za](mailto:info@wlcreationx.co.za) or [send a brief online](/get-in-touch-pretoria).",
  extraSections: [
  ],
  relatedLinks: [
    { href: "/branding-solutions-pretoria", label: "Brand identity packages" },
    { href: "/pricing/annual-report-design-and-print-pretoria", label: "Annual report design" },
    { href: "/pricing/presentation-design-services-pretoria", label: "Presentation design" },
    { href: "/pricing/photography-pretoria", label: "Corporate photography" },
    { href: "/creative-industry-blog-pretoria/corporate-branding-south-africa", label: "Corporate branding: what it includes and costs" },
    { href: "/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026", label: "Graphic design prices in Pretoria" },
  ],
};

export default page;
