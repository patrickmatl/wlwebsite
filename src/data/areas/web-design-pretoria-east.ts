import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';
import { includesLine } from '@/data/web-packages';

/**
 * Pretoria East web design. The studio is here, so meetings are in person.
 * Content comes from the SEO pack (wlcreationx-seo-pack/web-design-pretoria-east.html), reviewed and corrected before use.
 * Read the rules at the top of area-pages.ts. Do not copy this entry for another place.
 */
const page: AreaPage = {
  slug: "web-design-pretoria-east",
  kind: "web-design",
  coverage: "in-person",
  province: 'Gauteng',
  placeName: "Pretoria East",
  linkLabel: "Web design in Pretoria East",
  metaTitle: 'Web Design Pretoria East & Menlyn | WL CreationX',
  metaDescription: `Websites for Pretoria East, Menlyn, Lynnwood and Faerie Glen businesses ${randInline('website')}. Meet at our Waterkloof Glen studio by arrangement. Published prices.`,
  eyebrow: "Pretoria East & Menlyn · about 10 minutes from the studio",
  h1: "Web Design for Pretoria East and Menlyn Businesses",
  lead: `Our studio is on Bancor Avenue in Waterkloof Glen, about ten minutes from Menlyn. Pretoria East businesses can meet the team at the studio by arrangement, check progress on a live preview link and talk the design through face to face. Prices are published, and a three-page business website is ${randInline('website')}.`,
  ctaLabel: "Get a Pretoria East website quote",
  quickFacts: [
    { label: "Websites", value: `${rand('website')} for three pages` },
    { label: "Studio", value: "Waterkloof Glen, about 10 minutes from Menlyn" },
    { label: "Prices", value: "Published, in rand" },
  ],
  introHeading: "What a Pretoria East website has to do",
  intro: [
    "Someone searching for a Pretoria East business is often on a phone and close by. They want to know whether you are open, how to get there and how to book. A good local site answers those three things on the first screen. After that, it depends on the kind of business.",
  ],
  servicesHeading: "Website packages and prices",
  servicesIntro: `Pick a package by page count, or by whether you sell online. Add-ons: POPIA set-up (privacy policy, cookie consent and data handling notices) ${rand('popia')}. Custom web applications ${randInline('custom-web-app')}. Maintenance plans start at ${rand('maintenance-essential')}. We take a 50% deposit to book and invoice the balance at handover. Full detail is on the [website design pricing page](/pricing/website-design-pretoria).`,
  services: [
    { title: "3 Page Custom Website", priceId: "website", body: includesLine('website'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "6 Page Custom Website", priceId: "website-6", body: includesLine('website-6'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "9 Page Custom Website", priceId: "website-9", body: includesLine('website-9'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "Catalogue Website", priceId: "website-catalog", body: includesLine('website-catalog'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
    { title: "E-commerce website, Advanced", priceId: "ecommerce-advanced", body: includesLine('ecommerce-advanced'), href: "/pricing/website-design-pretoria", linkLabel: "Website design packages and prices" },
  ],
  districtsHeading: "Pretoria East areas",
  districtsIntro: "The studio is close to the east side. For logos, menus, signage and print in the same areas, see [graphic design in Pretoria East](/graphic-design-pretoria-east).",
  districts: [
    { name: "Menlyn and Menlyn Maine", note: "Offices and professional firms here need a site that builds trust before the first call." },
    { name: "Lynnwood and Lynnwood Ridge", note: "Practices and shops here need clear opening hours, services and a simple way to get in touch." },
    { name: "Brooklyn, Waterkloof and Hatfield", note: "Student-facing and commuter businesses here need a site that works well on a phone." },
    { name: "Garsfontein, Faerie Glen and Moreleta Park", note: "Restaurants and local service businesses here need a site that is easy to find and easy to act on." },
    { name: "Silver Lakes, Mooikloof and Equestria", note: "Estate-based and home businesses here need a simple site that shows what they offer and where they serve." },
  ],
  industriesHeading: "Sector notes for Pretoria East businesses",
  industries: [
    { name: "Medical and dental practices", body: "Show the practitioners with photos and qualifications, the medical aids you accept, your hours and parking. A booking request or a WhatsApp button is easier for a patient than a contact form." },
    { name: "Restaurants and coffee shops", body: "Put the menu on the page as text rather than a PDF, so it loads quickly and Google can read it. Keep hours current, and link straight to bookings and delivery apps." },
    { name: "Boutiques and salons", body: "A six-page site with a gallery and a price list suits a salon. Shops that want to sell online need the e-commerce package, with a payment gateway." },
    { name: "Firms and consultancies", body: "Lynnwood and Brooklyn firms sell expertise. Clear service pages, partner profiles and a few written case studies are easier for a buyer to judge than animation." },
  ],
  localWork: [],
  processHeading: "How a project runs",
  process: [
    { title: "Brief at the studio", body: "We agree the pages, features and deadline, and give you a fixed quote." },
    { title: "Sitemap and content", body: "You send the text and photos, or our copywriting and photography services can supply them. We agree who supplies which text and photos and by when, and give you a checklist." },
    { title: "Design on a preview link", body: "You see the site in your own browser and phone before anything is public." },
    { title: "Build and review", body: "You review the build on the preview link and send your changes." },
    { title: "Launch", body: "We go live and hand over the administrator logins. Content management is included in the three-, six- and nine-page packages, so your team can update the site." },
  ],
  faqs: [
    { q: "Can we meet at your studio?", a: "Yes. We are at Park Lane West Building, 194 Bancor Avenue in Waterkloof Glen, about ten minutes from Menlyn. Book a time first by phone or email so the right designer is there." },
    { q: "How much does a website cost in Pretoria East?", a: `The same as anywhere else we work. A three-page business website is ${randInline('website')}, six pages are ${rand('website-6')} and nine pages are ${rand('website-9')}. A catalogue site is ${rand('website-catalog')}. An online shop starts with the Basic package, also ${rand('ecommerce')}.` },
    { q: "How long does a website take?", a: "There is no standard timeline. It depends on the package you choose and on how soon your text and photos are ready: menus and hours for a restaurant, practitioner photos for a clinic." },
    { q: "Can you redesign the website we already have?", a: "Yes. We look at what your current site ranks for before we change anything, keep the pages that bring in enquiries and redirect old addresses to the new ones, so search engines can follow the move." },
    { q: "What does your POPIA set-up cover?", a: `Our POPIA set-up adds a privacy policy, cookie consent and data handling notices for ${rand('popia')}. It is practical set-up, not legal advice, so ask an attorney what the law requires of your business.` },
    { q: "Who holds the domain, hosting and logins?", a: "The domain should be registered to you or your company, and the administrator logins reach you at launch. [How domains, hosting and logins work](/web-design-pretoria#ownership) is set out on our web design page." },
  ],
  closingHeading: "Book a time at the studio",
  closing: "Call [+27 62 369 3769](tel:+27623693769) or email [info@wlcreationx.co.za](mailto:info@wlcreationx.co.za) to book a time at the studio. Studio hours are Monday to Friday 08:00 to 17:00 and Saturday 08:00 to 15:00.",
  extraSections: [
    { heading: "Getting found on Google in Pretoria East", body: ["A new website does not rank by itself, and we will not promise you position one. The three-page package includes basic SEO setup, and the six- and nine-page packages include SEO setup and analytics. Your business name, address and phone number should match your Google Business Profile exactly.", "If you want ongoing work on rankings after launch, our [SEO service for Pretoria businesses](/pricing/seo-pretoria) picks up from there."] },
  ],
  relatedLinks: [
    { href: "/web-design-centurion", label: "Centurion" },
    { href: "/web-design-midrand", label: "Midrand" },
    { href: "/web-design-johannesburg", label: "Johannesburg and Sandton" },
    { href: "/web-design-east-rand", label: "East Rand" },
    { href: "/creative-industry-blog-pretoria/website-design-cost-pretoria-2026", label: "What a website costs in Pretoria" },
    { href: "/creative-industry-blog-pretoria/website-project-checklist-south-africa", label: "Website project checklist" },
  ],
};

export default page;
