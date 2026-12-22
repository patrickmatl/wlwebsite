import Image from "next/image";
import Link from "next/link";
import HeroSection from "./HeroSection";
import FAQAccordion from "./FAQ/FAQAccordion";
import FindUs from "./FindUs";
import GoogleReviews from "./GoogleReviews";
import { getAreaPage } from "@/data/area-pages";
import { BUSINESS } from "@/data/business";
import { HOME_INCLUSIONS, HOME_PRICES, TWO_ROUNDS, homeFaqs } from "@/data/homeFaqs";

/*
  A server component on purpose. The cost section reads pricing.ts, and a client
  component would ship the whole price list to every visitor's browser. The one
  interactive part, HeroSection (the background video), is a client component of
  its own. The FAQ accordion is native details and summary, so it needs no
  JavaScript.

  Link plan (the homepage holds almost every outside link the site has, so its
  anchors decide where that weight goes). Each phrase has one owner page:
    logo design      -> /logo-design-pretoria
    graphic design   -> /pricing/graphic-design-pretoria
    web design       -> /web-design-pretoria (prices and packages stay on
                        /pricing/website-design-pretoria, linked from the cost
                        section)
    company profiles -> /company-profile-design-pretoria
    print design     -> /pricing/print-design-pretoria (flyers, posters and
                        brochures; linked from the cost section)
    digital marketing -> /digital-marketing-services-pretoria
    SEO              -> /pricing/seo-pretoria
  Nothing here links to the homepage itself or to the visual communication
  page, which is being folded into the graphic design price page.

  Prices come from HOME_PRICES and the "included" list from HOME_INCLUSIONS
  (STANDARD_INCLUSIONS minus the ownership sentence, see homeFaqs.ts), both read
  from pricing.ts, so nothing on this page can drift from the quote tool. Do not
  type a rand amount into this file.

  Scope: the two rounds of changes and the other STANDARD_INCLUSIONS lines
  apply to design projects, not to video, photography or web packages, so this
  page says "design project" wherever it states them.

  Coverage: in person only at the Pretoria studio, remote across South Africa.
  No sentence here may read as national in-person coverage.
*/

const LINK = "text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]";
const H2 = "text-2xl md:text-3xl font-syne font-semibold mb-4 text-[#FFD700] opacity-90";
const BODY = "text-neutral-300 text-base leading-relaxed";

/*
  The nine newest service lines, in demand order. Slug and label are read from
  each page's own entry in area-pages.ts, so a renamed or removed page fails the
  build here instead of leaving a dead link on the homepage, and the label can
  never promise more than the page delivers (signage and invitations are
  designed here, not fabricated or printed). The city suffix is dropped from the
  label because the section already sits on the Pretoria studio's homepage.
*/
const SERVICE_PAGE_SLUGS = [
  "mobile-app-development-pretoria",
  "wedding-and-event-invitation-design-pretoria",
  "signage-design-pretoria",
  "corporate-gift-and-merchandise-artwork-pretoria",
  "banner-design-pretoria",
  "cv-design-pretoria",
  "book-layout-design-pretoria",
  "manuscript-editing-and-proofreading-pretoria",
  "video-editing-services-pretoria",
] as const;

/*
  Design samples that the logo page and the project showcase already publish,
  with the same alt text. The alt text names no client: which marks may be named
  is still an open owner question, so call these samples, never client work.
*/
const SAMPLES = [
  { src: "/images/logos/Logo1.webp", alt: "Logo: a navy letter Z with a blue water droplet at its base" },
  { src: "/images/logos/Logo3.webp", alt: "Logo: a black city skyline set against an orange sun" },
  { src: "/images/logos/Logo5.webp", alt: "Logo: a line drawing of a bull standing in front of a rust-red sun" },
  { src: "/images/logos/Logo6.webp", alt: "Logo: a green frog peering over the roof of a blue house" },
  { src: "/images/logos/Logo8.webp", alt: "Logo: a navy elephant head surrounded by orange cardboard boxes" },
  { src: "/images/logos/Logo9.webp", alt: "Logo: a geometric face built from bold blocks of red, orange and teal" },
] as const;

/** The nine newest service lines, digital marketing and SEO, then the guides hub. Each href is a live page. */
const SERVICE_LINKS: { href: string; label: string }[] = [
  ...SERVICE_PAGE_SLUGS.map((slug) => {
    const page = getAreaPage(slug);
    return { href: `/${page.slug}`, label: page.linkLabel.replace(/ in Pretoria$/, "") };
  }),
  { href: "/digital-marketing-services-pretoria", label: "Digital marketing packages" },
  { href: "/pricing/seo-pretoria", label: "SEO packages" },
  { href: "/creative-industry-blog-pretoria", label: "Design and marketing guides" },
];

/*
  The same five steps, with the same names, as the About page. Nothing here is
  a claim the repo cannot back: the earlier "Research & Strategy" step (market,
  audience and competitor research on every project) appears nowhere else in the
  repo or the owner's decisions, so it is out until the owner confirms it.
*/
const PROCESS = [
  {
    title: "The Brief",
    text: "We start with a conversation, at the studio in Waterkloof Glen or over a call, so we know what the project has to achieve.",
  },
  {
    title: "Written Quote",
    text: "You receive a written quote with a fixed price and a defined scope before any work begins.",
  },
  {
    title: "Concepts",
    text: "You receive initial concepts, with the thinking behind each one explained. A logo comes with two, four or six concepts, depending on the price you choose.",
  },
  {
    title: "Changes",
    text: `${TWO_ROUNDS}. A package that lists a different number says so.`,
  },
  {
    title: "Handover",
    text: "The finished work is delivered, and your brand colours, codes and fonts are documented with it.",
  },
] as const;

export default function HomeContent() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Hero Section (Visible Content) */}
      <HeroSection
        headline="Graphic Design Company in Pretoria"
        title="Design"
        subtitle="Agency"
        description="Branding, websites, video and photography from one studio, with the prices published. In person in Pretoria, remote across South Africa."
      />

      {/* Defer below-the-fold work from initial render */}
      <div style={{ contentVisibility: "auto", containIntrinsicSize: "1200px" }}>
        {/* Intro and the four main service cards */}
        <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-4xl mx-auto">
            <h2 className={H2}>Graphic Design Services in Pretoria Since 2013</h2>
            <p className={`mb-4 ${BODY}`}>
              WL CreationX is a graphic design studio in Waterkloof Glen, Pretoria.
            </p>
            <p className={`mb-6 ${BODY}`}>
              We do{" "}
              <Link href="/pricing/graphic-design-pretoria" className={LINK}>graphic design</Link>{" "}
              for businesses:{" "}
              <Link href="/branding-solutions-pretoria" className={LINK}>branding</Link>,{" "}
              <Link href="/logo-design-pretoria" className={LINK}>logo design</Link>, packaging and{" "}
              <Link href="/company-profile-design-pretoria" className={LINK}>company profiles</Link>.
              We also do{" "}
              <Link href="/web-design-pretoria" className={LINK}>web design</Link>, video and photography.
              If you want to see work first, the{" "}
              <Link href="/project-showcase-pretoria" className={LINK}>project showcase</Link>{" "}
              has logos and packaging.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <Link href="/branding-solutions-pretoria">
                <div className="bg-black/50 p-6 rounded-lg hover:bg-black/70 transition-all">
                  <h3 className="text-2xl font-syne font-bold mb-4 text-[#FFD700]">Branding Solutions</h3>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    Six brand identity packages at published prices. Every package includes the logo, a colour
                    palette and typography guide, a letterhead and email signatures. The larger packages add
                    business cards, social media templates and a presentation template.
                  </p>
                </div>
              </Link>
              <Link href="/web-design-pretoria">
                <div className="bg-black/50 p-6 rounded-lg hover:bg-black/70 transition-all">
                  <h3 className="text-2xl font-syne font-bold mb-4 text-[#FFD700]">Web Design</h3>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    Business websites with custom responsive design, content management and basic SEO setup.
                    The price depends on page count and functionality, and online shops have their own
                    published packages.
                  </p>
                </div>
              </Link>
              <Link href="/logo-design-pretoria">
                <div className="bg-black/50 p-6 rounded-lg hover:bg-black/70 transition-all">
                  <h3 className="text-2xl font-syne font-bold mb-4 text-[#FFD700]">Logo Design</h3>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    A logo is priced by how many concepts you want to choose from: two, four or six. The logo
                    page shows each price and what it includes.
                  </p>
                </div>
              </Link>
              <Link href="/company-profile-design-pretoria">
                <div className="bg-black/50 p-6 rounded-lg hover:bg-black/70 transition-all">
                  <h3 className="text-2xl font-syne font-bold mb-4 text-[#FFD700]">Company Profiles and Print</h3>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    Company profiles are priced per page, with two design options to compare. The page also
                    prices company folders and Z-fold brochures.
                  </p>
                </div>
              </Link>
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/get-in-touch-pretoria"
                className="inline-block bg-[#FFD700] text-black px-8 py-3 rounded-full font-bold hover:bg-[#FFD700]/90 transition-all"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </section>

        {/* Design samples */}
        <section className="py-16 px-4 bg-gray-900">
          <div className="max-w-4xl mx-auto">
            <h2 className={H2}>Sample Logo Designs</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {SAMPLES.map((sample) => (
                <Image
                  key={sample.src}
                  src={sample.src}
                  alt={sample.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  sizes="(min-width: 896px) 280px, (min-width: 640px) 33vw, 50vw"
                  className="h-auto w-full rounded-lg bg-zinc-900"
                />
              ))}
            </div>
            <p className={`mt-6 ${BODY}`}>
              See more logos, and packaging samples, in the{" "}
              <Link href="/project-showcase-pretoria" className={LINK}>design portfolio</Link>.
            </p>
          </div>
        </section>

        {/* How We Work: Process Strip */}
        <section className="py-16 px-4 bg-black">
          <div className="max-w-4xl mx-auto">
            <h2 className={H2}>How We Work</h2>
            <p className={`mb-8 ${BODY}`}>
              Most design projects follow these five steps.
            </p>
            {/* One column until lg: at md five columns left each step a text column of about 90px. */}
            <ol className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {PROCESS.map((step, index) => (
                <li key={step.title} className="bg-zinc-900/50 p-5 rounded-lg border border-[#FFD700]/20">
                  <span className="block text-[#FFD700] font-syne font-bold text-lg mb-2">{index + 1}</span>
                  <h3 className="text-white font-semibold text-sm mb-1">{step.title}</h3>
                  <p className="text-neutral-400 text-xs leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* One Studio for the Whole Job */}
        <section className="py-16 px-4 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-4xl mx-auto">
            <h2 className={H2}>One Studio for the Whole Job</h2>
            <p className={`mb-4 ${BODY}`}>
              Design, web, video and photography all come from the one studio in Waterkloof Glen, so your logo,
              website, photographs and video can start from one brief instead of three.
            </p>
            <p className={`mb-6 ${BODY}`}>
              Start with{" "}
              <Link href="/pricing/graphic-design-pretoria" className={LINK}>graphic design</Link>{" "}
              or a full{" "}
              <Link href="/branding-solutions-pretoria" className={LINK}>brand identity</Link>, then add{" "}
              <Link href="/web-design-pretoria" className={LINK}>website design</Link>,{" "}
              <Link href="/videography-services-pretoria" className={LINK}>video production</Link> or{" "}
              <Link href="/photography-services-pretoria" className={LINK}>photography</Link> as the project grows.
            </p>
          </div>
        </section>

        {/*
          Two questions every enquiry opens with: what it costs, and what is
          included. Answered on the page instead of behind a form. Every figure
          is the published one from src/data/pricing.ts (HOME_PRICES), and the
          list below is STANDARD_INCLUSIONS from the same file, minus the
          ownership sentence that D2 keeps to price and service pages
          (HOME_INCLUSIONS). It is headed "design project" because the
          catalogue scopes those lines to design work.
        */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-4xl mx-auto">
            <h2 className={H2}>What Design Costs in Pretoria</h2>
            <p className={`mb-4 ${BODY}`}>
              We publish our prices. The logo price follows how many directions you want to compare.
            </p>
            <ul className={`mb-4 list-disc pl-6 space-y-1 ${BODY}`}>
              <li>Logo: {HOME_PRICES.logo2} with two concepts, {HOME_PRICES.logo4} with four, {HOME_PRICES.logo6} with six</li>
              <li>Brand identity packages: from Standard Essentials at {HOME_PRICES.brandEssentials}</li>
              <li>
                <Link href="/pricing/website-design-pretoria" className={LINK}>Business website</Link>:{" "}
                {HOME_PRICES.website}
              </li>
              <li>Packaging design for one product: {HOME_PRICES.packaging}</li>
            </ul>
            <p className={`mb-4 ${BODY}`}>
              Each service has its own price page listing what is included. Flyers, posters and brochures, for
              example, are on the{" "}
              <Link href="/pricing/print-design-pretoria" className={LINK}>print design price page</Link>, and the{" "}
              <Link href="/pricing" className={LINK}>pricing page</Link> links to the rest.
            </p>
            <p className={`mb-6 ${BODY}`}>
              For a new business that needs the basics at once, the{" "}
              <Link href="/service-bundles-pretoria" className={LINK}>Startup brand package</Link>{" "}
              is {HOME_PRICES.startupPackage}.
            </p>

            <h3 className="text-xl font-syne font-semibold mb-3 text-white">Included with every design project</h3>
            <ul className={`mb-4 space-y-2 list-disc pl-5 marker:text-[#FFD700] ${BODY}`}>
              {HOME_INCLUSIONS.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className={`mb-4 ${BODY}`}>
              A 50% deposit books the work into the schedule, and the balance is due on handover.
            </p>
            <p className={BODY}>
              A few jobs cannot be priced from a list. Integrated reports and enterprise mobile applications are
              quoted on request, once we have scoped the job. Printing is bought in from trade printers, so it is
              quoted separately once we have the quantity, size, stock and finish.
            </p>
          </div>
        </section>

        {/* The nine newest service lines and the guides hub */}
        <section className="py-10 px-4 bg-black/60">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg font-syne font-semibold mb-3 text-[#FFD700] opacity-90">
              More Services From the Studio
            </h2>
            <p className="mb-4 text-sm text-neutral-300">
              Other things the studio does, and the guides we publish for people choosing a designer.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-neutral-300">
              {SERVICE_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={LINK}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact and location: full address, hours, phone, directions and the map */}
        <div className="py-12 px-4 bg-black">
          <div className="max-w-4xl mx-auto">
            <FindUs />
            <p className="mt-6 text-sm text-neutral-300">
              Prefer to write? Email{" "}
              <a href={`mailto:${BUSINESS.email}`} className={LINK}>{BUSINESS.email}</a> or use the{" "}
              <Link href="/get-in-touch-pretoria" className={LINK}>contact form</Link>.
            </p>
          </div>
        </div>

        {/* Real Google reviews: the rating and count are read from src/data/reviews.ts */}
        <GoogleReviews />

        {/* Frequently Asked Questions */}
        <section className="py-16 px-4 bg-black">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-syne font-bold mb-8 text-[#FFD700]">
              Frequently Asked Questions
            </h2>
            <FAQAccordion faqs={homeFaqs} />
          </div>
        </section>

        {/* Call-to-Action Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-syne font-bold mb-6 text-[#FFD700]">
              Tell Us What You Need
            </h2>
            <p className="mb-8 text-neutral-300 text-lg">
              Send us the brief and we will reply with a quote. The prices are published, so you can check them
              first.
            </p>
            <Link
              href="/get-in-touch-pretoria"
              className="inline-flex items-center justify-center px-8 py-3 bg-[#FFD700] text-black hover:bg-[#FFD700]/90 transition-all duration-300 font-medium text-lg"
            >
              Contact the Studio
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
