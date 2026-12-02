import Link from 'next/link';
import FaqSection from '@/components/FaqSection';
import { priceItem, rand } from '@/data/faqs/catalogue';
import { PRICING_HUB_FAQS } from '@/data/faqs/pricing-hub';
import { STANDARD_INCLUSIONS } from '@/data/pricing';

/*
  /pricing: the hub every price page is reached from. Server component, so every
  link below is in the first HTML a crawler receives.

  Every figure on this page is read from pricing.ts: each card lists catalogue
  item ids, and the name and price shown are the catalogue's own. An unknown id
  throws at build time. "From" prices keep their "From". Nothing here is typed
  twice, and no total, range or average is worked out.

  The layout above this page (src/app/pricing/layout.tsx) wraps every
  /pricing/* page, so the FAQ is rendered here and not in the layout.
*/

interface HubCard {
  title: string;
  href: string;
  blurb: string;
  /** Catalogue ids, shown as name and price rows. */
  ids: readonly string[];
  /** A line from the catalogue notes or the service page that a reader needs next to the price. */
  note?: string;
  linkText: string;
  /** A second link, for the page that explains the service rather than prices it. */
  alsoLink?: { href: string; label: string };
}

interface HubGroup {
  id: string;
  heading: string;
  cards: readonly HubCard[];
}

const GROUPS: readonly HubGroup[] = [
  {
    id: 'websites-and-apps',
    heading: 'Websites and apps',
    cards: [
      {
        title: 'Website design',
        href: '/pricing/website-design-pretoria',
        blurb: 'Business websites priced by page count, and a catalogue website.',
        ids: ['website', 'website-6', 'website-9', 'website-catalog'],
        note: 'The final price depends on page count and functionality.',
        linkText: 'Website design prices',
        alsoLink: { href: '/web-design-pretoria', label: 'Web design in Pretoria' },
      },
      {
        title: 'E-commerce websites',
        href: '/pricing/ecommerce-pretoria',
        blurb: 'Online shops in Basic, Advanced and Premium packages.',
        ids: ['ecommerce', 'ecommerce-advanced', 'ecommerce-premium'],
        linkText: 'E-commerce prices',
      },
      {
        title: 'Mobile solutions',
        href: '/pricing/mobile-solutions-pretoria',
        blurb: 'A mobile-first website, a progressive web app or a custom mobile solution.',
        ids: ['mobile-first-site', 'pwa', 'mobile-custom'],
        linkText: 'Mobile solutions prices',
      },
      {
        title: 'Mobile app development',
        href: '/mobile-app-development-pretoria',
        blurb: 'Every native app starts with a paid discovery stage. A progressive web app is a lighter alternative.',
        ids: ['app-discovery', 'pwa'],
        note: 'Native app prices are confirmed after discovery.',
        linkText: 'Mobile app development',
      },
      {
        title: 'Custom development',
        href: '/pricing/custom-development-pretoria',
        blurb: 'API and integration work, custom web applications and enterprise systems. We scope the job before we commit to a number.',
        ids: ['custom-api-integration', 'custom-web-app', 'custom-enterprise-system'],
        linkText: 'Custom development prices',
      },
      {
        title: 'Website maintenance',
        href: '/pricing/website-maintenance-pretoria',
        blurb: 'Monthly website maintenance in three levels.',
        ids: ['maintenance-essential', 'maintenance-professional', 'maintenance-enterprise'],
        linkText: 'Website maintenance prices',
      },
    ],
  },
  {
    id: 'branding-and-graphic-design',
    heading: 'Branding and graphic design',
    cards: [
      {
        title: 'Logo design',
        href: '/logo-design-pretoria',
        blurb: 'Priced by how many initial concepts you want to choose from.',
        ids: ['logo-redraw', 'logo-2', 'logo-4', 'logo-6'],
        linkText: 'Logo design prices',
      },
      {
        title: 'Graphic design',
        href: '/pricing/graphic-design-pretoria',
        blurb: 'Essential, Professional and Enterprise design packages.',
        ids: ['design-essential', 'design-professional', 'design-enterprise'],
        linkText: 'Graphic design prices',
      },
      {
        title: 'Brand identity',
        href: '/branding-solutions-pretoria',
        blurb: 'Standard brand identity packages in three sizes, with illustrative packages on the same page.',
        ids: ['brand-standard-essentials', 'brand-standard-basic', 'brand-standard-extended'],
        linkText: 'Brand identity packages',
      },
      {
        title: 'Brand packages',
        href: '/service-bundles-pretoria',
        blurb: 'The Startup brand package covers a logo, business card, five-page website, social media templates, brand style guide and email signature.',
        ids: ['bundle-startup', 'bundle-professional', 'bundle-enterprise'],
        linkText: 'Brand packages',
      },
      {
        title: 'Company profile design',
        href: '/company-profile-design-pretoria',
        blurb: 'Two design options for the look, and print-ready files, priced per page.',
        ids: ['company-profile'],
        linkText: 'Company profile design',
      },
      {
        title: 'Print design',
        href: '/pricing/print-design-pretoria',
        blurb: 'Flyers, posters, brochures and more. Printing is quoted separately, once we have the quantity, size, stock and finish.',
        ids: ['flyer', 'poster', 'brochure'],
        linkText: 'Print design prices',
      },
      {
        title: 'Marketing materials',
        href: '/pricing/marketing-materials-pretoria',
        blurb: 'Essential, Professional and Enterprise marketing materials packages.',
        ids: ['materials-essential', 'materials-professional', 'materials-enterprise'],
        linkText: 'Marketing materials prices',
      },
      {
        title: 'Packaging design',
        href: '/pricing/packaging-design-pretoria',
        blurb: 'Label, carton and range design. A full packaging system is scoped on a call.',
        ids: ['packaging', 'packaging-carton', 'packaging-range', 'packaging-full'],
        linkText: 'Packaging design prices',
      },
      {
        title: 'Signage and vehicle branding',
        href: '/signage-design-pretoria',
        blurb: 'Signage and advertising board artwork, vehicle branding and pull-up banners.',
        ids: ['signage', 'vehicle-branding', 'pullup-banner'],
        note: 'The signage price varies with the size of the board.',
        linkText: 'Signage design',
      },
      {
        title: 'Pull-up and web banners',
        href: '/banner-design-pretoria',
        blurb: 'Pull-up banners for events, and web banner ad sets.',
        ids: ['pullup-banner', 'banner-ad-set'],
        note: 'Web banners are static. Animated versions are quoted separately.',
        linkText: 'Banner design',
      },
      {
        title: 'Wedding and event invitations',
        href: '/wedding-and-event-invitation-design-pretoria',
        blurb: 'Invitation suites and greeting cards.',
        ids: ['invitation-suite', 'greeting-card'],
        note: 'The suite price depends on how many pieces the suite needs.',
        linkText: 'Invitation design',
      },
      {
        title: 'Corporate gifts and merchandise',
        href: '/corporate-gift-and-merchandise-artwork-pretoria',
        blurb: 'Artwork for corporate gifts, T-shirts and other branded merchandise.',
        ids: ['corporate-gift-artwork', 'merch-artwork', 'hangtag-bag'],
        note: 'Merchandise artwork covers one design. Additional designs are quoted per design.',
        linkText: 'Gift and merchandise artwork',
      },
      {
        title: 'CV and résumé design',
        href: '/cv-design-pretoria',
        blurb: 'A designed CV or résumé.',
        ids: ['cv-design'],
        linkText: 'CV design',
      },
      {
        title: 'Book layout',
        href: '/book-layout-design-pretoria',
        blurb: 'Book and e-book layout with the cover design included, and magazine layout, priced per page.',
        ids: ['book-layout', 'magazine-layout'],
        note: 'Book layout has a 24-page minimum and magazine layout a 12-page minimum.',
        linkText: 'Book layout prices',
      },
    ],
  },
  {
    id: 'reports-and-presentations',
    heading: 'Reports, presentations and publications',
    cards: [
      {
        title: 'Annual report design and print',
        href: '/pricing/annual-report-design-and-print-pretoria',
        blurb: 'Priced by page band. Printing is quoted separately.',
        ids: ['annual-report', 'annual-report-large', 'integrated-report'],
        note: 'Assumes you supply final copy and signed-off figures.',
        linkText: 'Annual report prices',
      },
      {
        title: 'Sustainability and ESG reports',
        href: '/pricing/sustainability-esg-report-design-services-pretoria',
        blurb: 'Basic, full and integrated annual and ESG reports.',
        ids: ['esg-report-basic', 'esg-report', 'esg-integrated'],
        linkText: 'ESG report prices',
      },
      {
        title: 'Investor relations material',
        href: '/pricing/investor-relations-material-design-services-pretoria',
        blurb: 'Investor decks, results presentations and shareholder reports.',
        ids: ['ir-deck-basic', 'investor-relations', 'ir-shareholder-report'],
        linkText: 'Investor relations prices',
      },
      {
        title: 'Presentation design',
        href: '/pricing/presentation-design-services-pretoria',
        blurb: 'A presentation concept pack, a professional deck and an executive presentation.',
        ids: ['powerpoint', 'presentation-professional', 'presentation-executive'],
        linkText: 'Presentation design prices',
      },
      {
        title: 'Infographics and data visualisation',
        href: '/pricing/infographic-data-visualization-design-pretoria',
        blurb: 'Single infographics, chart sets built from your data, and visual storytelling.',
        ids: ['infographic', 'data-visualisation', 'infographic-storytelling'],
        linkText: 'Infographic design prices',
      },
      {
        title: 'Interactive PDFs and digital publications',
        href: '/pricing/interactive-digital-publication-interactive-pdf-design-pretoria',
        blurb: 'Interactive PDFs with working navigation and internal links.',
        ids: ['interactive-pdf-starter', 'interactive-pdf', 'interactive-pdf-enterprise'],
        linkText: 'Interactive PDF prices',
      },
      {
        title: 'Internal communications design',
        href: '/pricing/internal-communications-design-pretoria',
        blurb: 'Memos, staff newsletters and internal campaign packs.',
        ids: ['internal-memo', 'internal-newsletter', 'internal-comms', 'internal-campaign'],
        linkText: 'Internal communications prices',
      },
      {
        title: 'Event branding design',
        href: '/pricing/event-branding-design-pretoria',
        blurb: 'Event identity, backdrops, banners, signage and the programme or invitation.',
        ids: ['event-branding', 'event-branding-full', 'event-branding-premium'],
        linkText: 'Event branding prices',
      },
    ],
  },
  {
    id: 'photography-and-video',
    heading: 'Photography and video',
    cards: [
      {
        title: 'Photography',
        href: '/pricing/photography-pretoria',
        blurb: 'Photography sessions from one hour to a half-day at several Pretoria locations.',
        ids: ['photo-session-basic', 'photo-session-standard', 'photo-session-premium'],
        linkText: 'Photography prices',
      },
      {
        title: 'Product photography',
        href: '/pricing/product-photography-pretoria',
        blurb: 'Packages for up to 15 products, up to 25, or a larger set with styled and lifestyle set-ups.',
        ids: ['photo-product', 'photo-product-business', 'photo-product-premium'],
        linkText: 'Product photography prices',
      },
      {
        title: 'Drone video',
        href: '/pricing/drone-video-pretoria',
        blurb: 'Aerial video in Starter, Business and Premium packages.',
        ids: ['drone-starter', 'drone-business', 'drone-premium'],
        linkText: 'Drone video prices',
      },
      {
        title: 'Corporate video',
        href: '/pricing/corporate-video-pretoria',
        blurb: 'Company films from a one-minute Starter film to a full-day, two-camera shoot.',
        ids: ['corporate-video-starter', 'video-brand', 'video-corporate'],
        linkText: 'Corporate video prices',
      },
      {
        title: 'Video editing',
        href: '/video-editing-services-pretoria',
        blurb: 'Editing for footage you supply, and short-form social video packs.',
        ids: ['video-edit-only', 'social-video-pack'],
        linkText: 'Video editing services',
      },
    ],
  },
  {
    id: 'digital-marketing',
    heading: 'Digital marketing and social media',
    cards: [
      {
        title: 'SEO',
        href: '/pricing/seo-pretoria',
        blurb: 'Monthly SEO in three levels, plus one-off audits and local setup.',
        ids: ['seo-essential', 'seo-professional', 'seo-enterprise'],
        linkText: 'SEO prices',
      },
      {
        title: 'Social media design',
        href: '/pricing/social-media-pretoria',
        blurb: 'Monthly social media artwork and template packages.',
        ids: ['social-essential', 'social-professional', 'social-premium'],
        linkText: 'Social media design prices',
      },
      {
        title: 'Google Ads',
        href: '/pricing/google-ads-pretoria',
        blurb: 'Google Ads management in three levels.',
        ids: ['google-ads-starter', 'google-ads-growth', 'google-ads-enterprise'],
        note: 'Management fee only. Advertising spend is paid to Google by the client.',
        linkText: 'Google Ads prices',
      },
      {
        title: 'Email marketing',
        href: '/pricing/email-marketing-pretoria',
        blurb: 'Monthly email marketing in three levels.',
        ids: ['email-essential', 'email-professional', 'email-enterprise'],
        linkText: 'Email marketing prices',
      },
      {
        title: 'Content marketing',
        href: '/pricing/content-marketing-pretoria',
        blurb: 'Monthly content marketing in three levels.',
        ids: ['content-essential', 'content-professional', 'content-enterprise'],
        linkText: 'Content marketing prices',
      },
    ],
  },
  {
    id: 'writing-and-editing',
    heading: 'Writing and editing',
    cards: [
      {
        title: 'Copywriting',
        href: '/pricing/copywriting-services-pretoria-johannesburg',
        blurb: 'Original copy written to your brief, with one round of changes.',
        ids: ['copywriting'],
        note: 'A page is roughly 400 to 500 words.',
        linkText: 'Copywriting prices',
      },
      {
        title: 'Copy editing and proofreading',
        href: '/pricing/copy-editing-services-pretoria-johannesburg',
        blurb: 'Grammar, consistency and tone edits of copy you already have.',
        ids: ['copy-editing'],
        linkText: 'Copy editing prices',
      },
      {
        title: 'Manuscript editing',
        href: '/manuscript-editing-and-proofreading-pretoria',
        blurb: 'Editing and proofreading for manuscripts, theses, reports and company documents.',
        ids: ['copy-editing'],
        linkText: 'Manuscript editing',
      },
      {
        title: 'Transcription',
        href: '/pricing/transcription-services-pretoria-johannesburg',
        blurb: 'Typed transcripts of clear audio, with speaker labels where needed.',
        ids: ['transcription'],
        note: 'Poor recordings are quoted separately.',
        linkText: 'Transcription prices',
      },
    ],
  },
];

const BUTTON =
  'mt-auto block w-full py-2 px-4 bg-[#FFD700] text-black font-semibold rounded text-center hover:bg-[#FFE44D] transition-colors';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <header className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] to-[#FFA500]">
          Pricing and Packages
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Every price on this page comes from our published price list, in rand. A &ldquo;from&rdquo; price is
          where that price starts, and your quote confirms the figure once we know the scope. Choose a service for
          the full package detail.
        </p>
        <nav aria-label="Sections of the price list" className="mt-8 flex flex-wrap justify-center gap-3">
          {GROUPS.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}-heading`}
              className="rounded-full border border-[#FFD700]/30 px-4 py-1 text-sm text-gray-200 hover:border-[#FFD700] hover:text-[#FFD700] transition-colors"
            >
              {group.heading}
            </a>
          ))}
        </nav>
      </header>

      {/* What every design price includes: the six lines from pricing.ts, unchanged. */}
      <section aria-labelledby="every-project-heading" className="max-w-7xl mx-auto mb-16">
        <div className="rounded-lg border border-[#FFD700]/20 bg-zinc-900 p-8">
          <h2 id="every-project-heading" className="text-2xl font-bold text-[#FFD700] mb-4">
            Included with every design project
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-gray-300">
            {STANDARD_INCLUSIONS.map((line) => (
              <li key={line} className="flex items-start">
                <span className="text-[#FFD700] mr-2" aria-hidden="true">&bull;</span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`${group.id}-heading`} className="max-w-7xl mx-auto mb-16">
          <h2 id={`${group.id}-heading`} className="text-3xl font-bold text-[#FFD700] mb-8 scroll-mt-28">
            {group.heading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {group.cards.map((card) => (
              <article
                key={card.href}
                className="flex flex-col bg-zinc-900 rounded-lg p-6 border border-[#FFD700]/20 hover:border-[#FFD700]/40 transition-all"
              >
                <h3 className="text-2xl font-bold text-[#FFD700] mb-2">
                  <Link href={card.href} className="hover:underline">
                    {card.title}
                  </Link>
                </h3>
                <p className="text-gray-300 text-sm mb-4">{card.blurb}</p>
                <dl className="space-y-2 mb-4 text-sm">
                  {card.ids.map((id) => (
                    <div key={id} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2">
                      <dt className="text-gray-300">{priceItem(id).name}</dt>
                      <dd className="shrink-0 font-semibold text-white">{rand(id)}</dd>
                    </div>
                  ))}
                </dl>
                {card.note ? <p className="text-xs text-gray-400 mb-4">{card.note}</p> : null}
                {card.alsoLink ? (
                  <p className="text-sm mb-4">
                    <Link href={card.alsoLink.href} className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">
                      {card.alsoLink.label}
                    </Link>
                  </p>
                ) : null}
                <Link href={card.href} className={BUTTON}>
                  {card.linkText}
                </Link>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* variant="list": the answers sit open in the page, not collapsed (this domain has a hidden-text history). */}
      <FaqSection heading="Pricing questions" faqs={PRICING_HUB_FAQS} variant="list" className="max-w-4xl mx-auto mb-16" />

      {/* Additional Information */}
      <section className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-[#FFD700] mb-4">Does your project not fit a package?</h2>
        <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
          We quote it at our studio hourly rate of {rand('custom-hourly')}. There is a one-hour minimum, then we bill
          in half-hour steps, and we agree an estimate before work starts. A time log comes with the invoice.
        </p>
        <Link
          href="/get-in-touch-pretoria"
          className="inline-block py-2 px-8 bg-[#FFD700] text-black font-semibold rounded hover:bg-[#FFE44D] transition-colors"
        >
          Get in Touch
        </Link>
      </section>
    </div>
  );
}
