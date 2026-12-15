import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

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
  lead: `We are your neighbours: the studio is on Bancor Avenue in Waterkloof Glen, about ten minutes from Menlyn. East-side practices, restaurants and firms can book a time to go through a design with us in person and agree changes face to face. A three-page business website is ${randInline('website')}.`,
  ctaLabel: "Get a Pretoria East website quote",
  quickFacts: [
    { label: "Three-page site", value: rand('website') },
    { label: "Studio", value: "Waterkloof Glen, about 10 minutes from Menlyn" },
    { label: "Prices", value: "Published, in rand" },
  ],
  introHeading: "What a Pretoria East website has to do",
  intro: [
    "Someone searching for a Pretoria East business is often on a phone and close by. They want to know whether you are open, how to get there and how to book. A good local site answers those three things on the first screen. After that, it depends on the kind of business.",
  ],
  servicesHeading: "Website packages and prices",
  servicesIntro: `Choose by the number of pages you need, or by whether customers will pay online. A 50% deposit secures your slot, with the balance due at handover. POPIA set-up is ${rand('popia')}; other add-ons are on the [website design pricing page](/pricing/website-design-pretoria).`,
  services: [
    { title: "3 Page Custom Website", priceId: "website", body: "Right for a Garsfontein coffee shop or a Moreleta Park plumber: hours, location, what you offer and a tap-to-call number, with basic SEO setup.", href: "/pricing/website-design-pretoria", linkLabel: "The three-page package" },
    { title: "6 Page Custom Website", priceId: "website-6", body: "Lynnwood dental and medical rooms use the six for practitioners, treatments, medical aids and booking. Salons use it for a gallery and a price list.", href: "/pricing/website-design-pretoria", linkLabel: "The six-page package" },
    { title: "9 Page Custom Website", priceId: "website-9", body: "For Menlyn Maine and Brooklyn consultancies with several practice areas, partner profiles and written case studies to show.", href: "/pricing/website-design-pretoria", linkLabel: "The nine-page package" },
    { title: "Catalogue Website", priceId: "website-catalog", body: "Shops in the east with a large range, from furniture to tiles, can list it with search and filters and let customers ask about stock before they drive over.", href: "/pricing/website-design-pretoria", linkLabel: "The catalogue package" },
    { title: "E-commerce website, Advanced", priceId: "ecommerce-advanced", body: "Boutiques that sell online as well as in store: a bigger catalogue than Basic, and accounts where regulars see what they ordered before.", href: "/pricing/ecommerce-pretoria", linkLabel: "The Advanced shop package" },
  ],
  districtsHeading: "Pretoria East areas",
  districtsIntro: "The studio is close to the east side. For logos, menus, signage and print in the same areas, see [graphic design in Pretoria East](/graphic-design-pretoria-east).",
  districts: [
    { name: "Menlyn and Menlyn Maine", note: "Office tenants and professional firms, judged online before anyone phones. Credentials and people come first." },
    { name: "Lynnwood and Lynnwood Ridge", note: "Practices and shops. Opening hours, services and a contact route, all on the first screen." },
    { name: "Brooklyn, Waterkloof and Hatfield", note: "Student-facing and commuter businesses, looked up on a phone between lectures or meetings." },
    { name: "Garsfontein, Faerie Glen and Moreleta Park", note: "Restaurants and neighbourhood services. A visitor should find the menu or the number within seconds." },
    { name: "Silver Lakes, Mooikloof and Equestria", note: "Estate-based and home businesses. A short site that says what you offer and which estates you serve." },
  ],
  industriesHeading: "Sector notes for Pretoria East businesses",
  industries: [
    { name: "Medical and dental practices", body: "Show the practitioners with photos and qualifications, the medical aids you accept, your hours and parking. A booking request or a WhatsApp button is easier for a patient than a contact form." },
    { name: "Restaurants and coffee shops", body: "Put the menu on the page as text rather than a PDF, so it loads quickly and Google can read it. Keep hours current, and link straight to bookings and delivery apps." },
    { name: "Boutiques and salons", body: "A six-page site with a gallery and a price list suits a salon. Shops that want to sell online need the e-commerce package, with a payment gateway." },
    { name: "Firms and consultancies", body: "Lynnwood and Brooklyn firms sell expertise. Clear service pages, partner profiles and a few written case studies are easier for a buyer to judge than animation." },
  ],
  localWork: [],
  processHeading: "Working with a studio down the road",
  process: [
    { title: "A first meeting in Waterkloof Glen", body: "At the studio we agree the pages, the features and your deadline. A fixed quote follows, with a checklist of the text and photos each page needs." },
    { title: "Words and pictures", body: "You supply the copy and images, or our copywriting and photography services fill the gaps. Start gathering menus, practitioner photos and price lists early." },
    { title: "See it before anyone else does", body: "The design sits on a private preview you can open on your phone, or we look at it together at the studio. Two rounds of changes are covered by the quote." },
    { title: "Go live", body: "The site launches, you receive the administrator logins, and your staff learn to update pages through the content management system." },
  ],
  faqs: [
    { q: "Can we meet at your studio?", a: "Yes. We are in Park Lane West Building, 194 Bancor Avenue, Waterkloof Glen, about ten minutes from Menlyn. Phone or email ahead so the designer on your project is in." },
    { q: "Should our restaurant menu be a PDF?", a: "Better as a page of text. It opens faster on a phone, Google can read the dishes, and you can change a price in the content management system without making a new file." },
    { q: "Can patients book appointments through the site?", a: "The simplest routes are a booking request form or a WhatsApp button on every page. If your practice already uses an online booking system, the site can link straight to it." },
    { q: "Can you redesign the website we already have?", a: "Yes. First we see which pages already bring in enquiries from search and keep them. Old addresses are redirected to the new ones, so neither visitors nor search engines hit dead ends." },
    { q: "Who holds the domain, hosting and logins?", a: "Register the domain to your company, not to a designer; the administrator logins are handed over at launch. Our [notes on domains, hosting and logins](/web-design-pretoria#ownership) go into more detail." },
  ],
  closingHeading: "Book a time at the studio",
  closing: "We are open Monday to Friday 08:00 to 17:00 and Saturday 08:00 to 15:00. Phone [+27 62 369 3769](tel:+27623693769) or email [info@wlcreationx.co.za](mailto:info@wlcreationx.co.za) to set a time.",
  extraSections: [
    { heading: "Getting found on Google in Pretoria East", body: ["Launching a site is not the same as ranking, and we will not promise position one. Basic SEO setup comes with three pages; six and nine pages add analytics. Make sure the name, address and number on the site match your Google Business Profile word for word.", "For ongoing ranking work after launch, our [SEO service for Pretoria businesses](/pricing/seo-pretoria) takes over."] },
  ],
  relatedLinks: [
    { href: "/web-design-centurion", label: "Centurion" },
    { href: "/web-design-midrand", label: "Midrand" },
    { href: "/web-design-johannesburg", label: "Johannesburg" },
    { href: "/web-design-east-rand", label: "East Rand" },
    { href: "/creative-industry-blog-pretoria/website-design-cost-pretoria-2026", label: "What a website costs in Pretoria" },
    { href: "/creative-industry-blog-pretoria/website-project-checklist-south-africa", label: "Website project checklist" },
  ],
};

export default page;
