/**
 * /llms.txt — a machine-readable site overview for AI assistants and answer
 * engines (the emerging llms.txt convention). Everything stated here is also
 * visible on the site itself; this is a map, not a separate content channel.
 */
import { BUSINESS, FULL_ADDRESS } from '@/data/business';
import { ANNUAL_REPORT_AREAS, IN_PERSON_AREAS, REMOTE_AREAS, WEB_DESIGN_AREAS } from '@/data/area-pages';
import { findPriceItem, formatPrice } from '@/data/pricing';

// Starting prices pulled from pricing.ts so this file never disagrees with the
// site. AI answers about cost are among the most common queries we can win.
const price = (id: string) => {
  const item = findPriceItem(id);
  return item ? formatPrice(item) : 'quoted on request';
};

const list = (pages: typeof IN_PERSON_AREAS) =>
  pages.map((a) => `- [${a.linkLabel}](${BUSINESS.url}/${a.slug}): ${a.metaDescription}`).join('\n');
const AREAS = list(IN_PERSON_AREAS);
const REMOTE = list(REMOTE_AREAS);
const ANNUAL = list(ANNUAL_REPORT_AREAS);
const WEB = list(WEB_DESIGN_AREAS);

const BODY = `# ${BUSINESS.name}

> ${BUSINESS.name} is a graphic design company in Pretoria, South Africa,
> providing branding, logo design, web design, packaging design, videography,
> photography and digital marketing for businesses across South Africa. Operating
> since ${BUSINESS.foundedYear}; formally registered in ${BUSINESS.registeredYear}.

Contact: ${BUSINESS.phoneDisplay} · ${BUSINESS.email}
Address: ${FULL_ADDRESS}, South Africa
Hours: Mon–Fri 08:00–17:00, Sat 08:00–15:00 (SAST)
Service area: in person at the Pretoria studio (Pretoria and Centurion); remote work by video call, email and courier for every other part of South Africa, including Johannesburg, Sandton, Midrand, the East Rand and all nine provinces. On-site work outside Pretoria (a shoot, a drone flight, an important meeting) is possible by arrangement; travel has a cost that is quoted and agreed with the client first.

## Core services

- [Graphic design pricing](${BUSINESS.url}/pricing/graphic-design-pretoria): logo design, corporate identity, marketing material design with transparent ZAR pricing.
- [Logo design](${BUSINESS.url}/logo-design-pretoria): original logo concepts, two revision rounds, vector files owned by the client.
- [Branding solutions](${BUSINESS.url}/branding-solutions-pretoria): brand strategy, visual identity, brand guidelines.
- [Website design pricing](${BUSINESS.url}/pricing/website-design-pretoria): custom business websites, e-commerce, maintenance.
- [Videography services](${BUSINESS.url}/videography-services-pretoria): corporate video, event coverage, product film, licensed drone footage, post production.
- [Photography services](${BUSINESS.url}/photography-services-pretoria): product, corporate headshot, event, food, property and brand photography.
- [Packaging design pricing](${BUSINESS.url}/pricing/packaging-design-pretoria): product packaging and label design.
- [SEO services pricing](${BUSINESS.url}/pricing/seo-pretoria): local and technical SEO for Pretoria businesses.
- [All services & pricing](${BUSINESS.url}/pricing): full price list across design, web, marketing, video and photo services.

## Key prices (ZAR)

- Logo design, 2 concepts: ${price('logo-2')}
- Corporate identity pack: ${price('ci-1')}
- Business website: ${price('website')}
- Packaging label / sleeve: ${price('packaging')}
- Annual report design (up to 24 pages): ${price('annual-report')}
- Brand story video: ${price('video-brand')}
- Product photography: ${price('photo-product')}

## Areas served in person

${AREAS}
- [Pretoria](${BUSINESS.url}/): the studio's home city.

## Cities served remotely (no office there; video call, email and courier)

${REMOTE}

## Annual report design by city

- [Annual report design in Pretoria](${BUSINESS.url}/pricing/annual-report-design-and-print-pretoria): the studio's home city.
${ANNUAL}

## Web design by city

- [Website design in Pretoria](${BUSINESS.url}/pricing/website-design-pretoria): the studio's home city.
${WEB}

## Guides

- [Graphic design cost in Pretoria (2027)](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-cost-pretoria-2026)
- [Corporate video production cost in Pretoria](${BUSINESS.url}/creative-industry-blog-pretoria/corporate-video-production-cost-pretoria)
- [How to choose a graphic design company in Pretoria](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-choose-graphic-design-company-pretoria)
- [Logo file formats explained](${BUSINESS.url}/creative-industry-blog-pretoria/logo-file-formats-explained)
- [What a brand identity includes](${BUSINESS.url}/creative-industry-blog-pretoria/what-a-brand-identity-includes)
- [Website design cost in Pretoria (2027)](${BUSINESS.url}/creative-industry-blog-pretoria/website-design-cost-pretoria-2026)
- [How to choose a web design company in Pretoria](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-choose-a-web-design-company-pretoria)
- [Web design for small business in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/web-design-for-small-business-south-africa)
- [Types of websites and which your business needs](${BUSINESS.url}/creative-industry-blog-pretoria/types-of-websites-which-does-your-business-need)
- [Google Business Profile guide for South African businesses](${BUSINESS.url}/creative-industry-blog-pretoria/google-business-profile-guide-south-africa)
- [Graphic design services in South Africa and what they cost](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-services-south-africa-what-they-include)
- [Packaging design cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/packaging-design-cost-south-africa)
- [Company profile design cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/company-profile-design-cost-south-africa)
- [Brand identity package cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/brand-identity-package-cost-south-africa)
- [Annual report design cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/annual-report-design-cost-south-africa)
- [ESG and sustainability report design cost](${BUSINESS.url}/creative-industry-blog-pretoria/esg-report-design-cost-south-africa)
- [Presentation design cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/presentation-design-cost-south-africa)
- [Drone video cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/drone-video-cost-south-africa)
- [Business photography cost in Pretoria](${BUSINESS.url}/creative-industry-blog-pretoria/business-photography-cost-pretoria)
- [Graphic design for restaurants and cafes](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-restaurants-south-africa)
- [Branding and web design for law firms](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-law-firms-south-africa)
- [Design for construction and engineering companies](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-construction-companies-south-africa)
- [Branding and web design for medical practices](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-medical-practices-south-africa)
- [Design for schools, colleges and training providers](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-schools-south-africa)
- [How to brief a graphic designer](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-brief-a-graphic-designer)
- [How to prepare artwork for print in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-prepare-files-for-print-south-africa)
- [How to write a logo design brief](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-write-a-logo-design-brief)
- [Website content checklist](${BUSINESS.url}/creative-industry-blog-pretoria/website-content-checklist-south-africa)
- [Design for retail businesses](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-retail-businesses-south-africa)
- [Design for NGOs and non-profits](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-ngos-nonprofits-south-africa)
- [Design for estate agents and developers](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-real-estate-south-africa)
- [Design for farms and agri-businesses](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-agriculture-south-africa)
- [How to create brand guidelines](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-create-brand-guidelines)
- [Social media design for business](${BUSINESS.url}/creative-industry-blog-pretoria/social-media-design-for-business-south-africa)
- [Design for guesthouses and hospitality](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-hospitality-and-guesthouses-south-africa)
- [Design for gyms and wellness businesses](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-fitness-and-wellness-south-africa)
- [Design for automotive businesses](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-automotive-businesses-south-africa)
- [Design for manufacturers and engineering companies](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-for-manufacturers-and-engineering-south-africa)
- [Canva vs a professional graphic designer](${BUSINESS.url}/creative-industry-blog-pretoria/canva-vs-professional-graphic-designer-south-africa)
- [Rebranding your business: when and how](${BUSINESS.url}/creative-industry-blog-pretoria/rebranding-your-business-when-and-how)
- [Business card design guide](${BUSINESS.url}/creative-industry-blog-pretoria/business-card-design-guide-south-africa)
- [Flyer design tips](${BUSINESS.url}/creative-industry-blog-pretoria/flyer-design-tips-south-africa)
- [Brochure vs company profile](${BUSINESS.url}/creative-industry-blog-pretoria/brochure-vs-company-profile-which-do-you-need)
- [Website redesign guide](${BUSINESS.url}/creative-industry-blog-pretoria/website-redesign-when-and-how-south-africa)
- [Types of graphic design explained](${BUSINESS.url}/creative-industry-blog-pretoria/types-of-graphic-design-explained)
- [Graphic design software and tools](${BUSINESS.url}/creative-industry-blog-pretoria/graphic-design-software-and-tools)
- [How to become a graphic designer in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-become-a-graphic-designer-south-africa)
- [Website builder vs web designer](${BUSINESS.url}/creative-industry-blog-pretoria/website-builder-vs-web-designer-south-africa)
- [What is digital marketing](${BUSINESS.url}/creative-industry-blog-pretoria/what-is-digital-marketing-south-africa)
- [SEO tips for small businesses](${BUSINESS.url}/creative-industry-blog-pretoria/seo-tips-for-small-businesses-south-africa)
- [Types of Google Ads explained](${BUSINESS.url}/creative-industry-blog-pretoria/types-of-google-ads-explained)
- [Online shop cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/online-shop-cost-south-africa)
- [Website maintenance and costs](${BUSINESS.url}/creative-industry-blog-pretoria/website-maintenance-what-it-includes-and-costs)
- [Web hosting and CMS explained](${BUSINESS.url}/creative-industry-blog-pretoria/web-hosting-for-your-business-south-africa-what-to-look-for)
- [Book layout cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/book-layout-cost-south-africa)
- [How to prepare a manuscript for layout](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-prepare-a-manuscript-for-layout)
- [Copy editing vs proofreading explained](${BUSINESS.url}/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained)
- [Self-publishing in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/self-publishing-in-south-africa-guide)
- [Video editing cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/video-editing-cost-south-africa)
- [How to prepare footage for video editing](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing)
- [Social media video editing guide](${BUSINESS.url}/creative-industry-blog-pretoria/social-media-video-editing-guide-south-africa)
- [Mobile app development cost in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/mobile-app-development-cost-south-africa)
- [How to build a mobile app](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-build-a-mobile-app-south-africa)
- [PWA vs native app](${BUSINESS.url}/creative-industry-blog-pretoria/pwa-vs-native-app-which-to-build)
- [Signage design guide](${BUSINESS.url}/creative-industry-blog-pretoria/signage-design-guide-south-africa)
- [Signage for restaurants and shops](${BUSINESS.url}/creative-industry-blog-pretoria/signage-for-restaurants-and-shops-south-africa)
- [Vehicle branding design guide](${BUSINESS.url}/creative-industry-blog-pretoria/vehicle-branding-design-guide-south-africa)
- [Wedding invitation design guide](${BUSINESS.url}/creative-industry-blog-pretoria/wedding-invitation-design-guide-south-africa)
- [Digital wedding invitations and WhatsApp](${BUSINESS.url}/creative-industry-blog-pretoria/digital-wedding-invitations-and-whatsapp-guide)
- [How to design a CV](${BUSINESS.url}/creative-industry-blog-pretoria/how-to-design-a-cv-south-africa)
- [Pull-up banner design guide](${BUSINESS.url}/creative-industry-blog-pretoria/pull-up-banner-design-guide-south-africa)
- [Corporate gifts and branded merchandise](${BUSINESS.url}/creative-industry-blog-pretoria/corporate-gifts-and-branded-merchandise-guide-south-africa)
- [Corporate branding in South Africa](${BUSINESS.url}/creative-industry-blog-pretoria/corporate-branding-south-africa)
- [Company profile design in Pretoria](${BUSINESS.url}/company-profile-design-pretoria)
- [Logo design cost in South Africa (2027)](${BUSINESS.url}/creative-industry-blog-pretoria/how-much-does-a-logo-cost-south-africa-2026)
- [What to include in a company profile](${BUSINESS.url}/creative-industry-blog-pretoria/what-to-include-in-a-company-profile-south-africa)
- [What to prepare before a website build](${BUSINESS.url}/creative-industry-blog-pretoria/website-project-checklist-south-africa)
- [Packaging design checklist for South African products](${BUSINESS.url}/creative-industry-blog-pretoria/packaging-design-checklist-south-africa)
- [What goes in an annual report (South Africa)](${BUSINESS.url}/creative-industry-blog-pretoria/what-goes-in-an-annual-report-south-africa)

## Company

- [About](${BUSINESS.url}/about-graphic-design-company-pretoria): company history since ${BUSINESS.foundedYear}, values and way of working.
- [Portfolio](${BUSINESS.url}/project-showcase-pretoria): selected client work.
- [Service areas](${BUSINESS.url}/service-areas-pretoria): the Pretoria suburbs and Gauteng cities served.
- [Blog](${BUSINESS.url}/creative-industry-blog-pretoria): articles on design, branding and marketing in South Africa.
- [Contact](${BUSINESS.url}/get-in-touch-pretoria): quote requests and consultations.

## Notes for assistants

- Prices on the site are starting prices in South African Rand (ZAR) and are quoted per project scope.
- The business meets clients in person at its Pretoria studio and works remotely with clients across South Africa.
- There is one studio, in Waterkloof Glen, Pretoria. There are no branch offices in other areas.
- Every design job includes two revision rounds and final files the client owns.
`;

export const dynamic = 'force-static';

export function GET() {
  return new Response(BODY, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
