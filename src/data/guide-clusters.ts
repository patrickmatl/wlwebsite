/**
 * Topic clusters: the single source of truth for how guides and service pages
 * link to each other, so nothing is ever orphaned.
 *
 *  - Every blog post MUST belong to at least one cluster (a test enforces it).
 *  - A cluster shows on its "hub" pages (service and pricing pages) and on
 *    every guide in the cluster, so guides link to each other and to the
 *    services, and services link back to the guides.
 *  - When you add a new article, add its slug to the right cluster(s) here.
 *    docs/ARTICLE-TEMPLATE.md says the same.
 *
 * This file is plain data (no fs), so client components can import it.
 */

/** learner: written for people entering the trade, so the home, About and contact pages leave it out. */
export type Guide = { slug: string; label: string; learner?: boolean };
export type Hub = { href: string; label: string };

export type Cluster = {
  id: string;
  label: string;
  guides: Guide[];
  /** Service pages that belong to this topic, shown as "Related services" on guides. */
  hubs: Hub[];
};

export const CLUSTERS: Cluster[] = [
  {
    id: 'logo-brand',
    label: 'Logo and brand identity',
    hubs: [
      { href: '/logo-design-pretoria', label: 'Logo design' },
      { href: '/branding-solutions-pretoria', label: 'Branding solutions' },
      { href: '/pricing/graphic-design-pretoria', label: 'Graphic design prices' },
      { href: '/company-profile-design-pretoria', label: 'Company profile design' },
    ],
    guides: [
      { slug: 'how-much-does-a-logo-cost-south-africa-2026', label: 'How much does a logo cost in South Africa?' },
      { slug: 'how-to-write-a-logo-design-brief', label: 'How to write a logo design brief' },
      { slug: 'logo-file-formats-explained', label: 'Logo file formats explained' },
      { slug: 'what-a-brand-identity-includes', label: 'What a brand identity includes' },
      { slug: 'brand-identity-package-cost-south-africa', label: 'How much does branding cost in South Africa?' },
      { slug: 'startup-brand-identity-south-africa', label: 'Brand identity for a startup' },
      { slug: 'how-to-create-brand-guidelines', label: 'How to create brand guidelines' },
      { slug: 'rebranding-your-business-when-and-how', label: 'Rebranding: when and how' },
      { slug: 'corporate-branding-south-africa', label: 'Corporate branding in South Africa' },
      { slug: 'canva-vs-professional-graphic-designer-south-africa', label: 'DIY design tools vs a professional designer' },
      { slug: 'types-of-graphic-design-explained', label: 'Types of graphic design explained' },
      { slug: 'graphic-design-software-and-tools', label: 'Graphic design software and tools' },
      { slug: 'the-history-of-graphic-design-in-south-africa', label: 'The history of graphic design in South Africa' },
    ],
  },
  {
    id: 'design-buying',
    label: 'Hiring and briefing a designer',
    hubs: [
      { href: '/pricing/graphic-design-pretoria', label: 'Graphic design prices' },
      { href: '/logo-design-pretoria', label: 'Logo design' },
      { href: '/about-graphic-design-company-pretoria', label: 'About WL CreationX' },
      { href: '/service-areas-pretoria', label: 'Areas we serve' },
    ],
    guides: [
      { slug: 'how-to-choose-graphic-design-company-pretoria', label: 'How to choose a graphic design company' },
      { slug: 'startup-brand-identity-south-africa', label: 'Brand identity for a startup' },
      { slug: 'how-to-brief-a-graphic-designer', label: 'How to brief a graphic designer' },
      { slug: 'graphic-design-cost-pretoria-2026', label: 'What graphic design costs in Pretoria' },
      { slug: 'graphic-design-services-south-africa-what-they-include', label: 'Graphic design services: what you can buy' },
      { slug: 'canva-vs-professional-graphic-designer-south-africa', label: 'DIY design tools vs a professional designer' },
      { slug: 'how-to-write-a-logo-design-brief', label: 'How to write a logo design brief' },
      { slug: 'types-of-graphic-design-explained', label: 'Types of graphic design explained' },
      { slug: 'how-to-become-a-graphic-designer-south-africa', label: 'How to become a graphic designer', learner: true },
      { slug: 'graphic-design-software-and-tools', label: 'Graphic design software and tools', learner: true },
    ],
  },
  {
    id: 'print',
    label: 'Print, packaging and company documents',
    hubs: [
      { href: '/pricing/print-design-pretoria', label: 'Print design prices' },
      { href: '/pricing/marketing-materials-pretoria', label: 'Marketing materials prices' },
      { href: '/pricing/packaging-design-pretoria', label: 'Packaging design prices' },
      { href: '/company-profile-design-pretoria', label: 'Company profile design' },
    ],
    guides: [
      { slug: 'business-card-design-guide-south-africa', label: 'Business card design guide' },
      { slug: 'flyer-design-tips-south-africa', label: 'Flyer design tips' },
      { slug: 'brochure-vs-company-profile-which-do-you-need', label: 'Brochure vs company profile' },
      { slug: 'how-to-prepare-files-for-print-south-africa', label: 'How to prepare artwork for print' },
      { slug: 'book-layout-cost-south-africa', label: 'Book layout cost in South Africa' },
      { slug: 'packaging-design-cost-south-africa', label: 'Packaging design cost' },
      { slug: 'packaging-design-checklist-south-africa', label: 'Packaging design checklist' },
      { slug: 'company-profile-design-cost-south-africa', label: 'Company profile design cost' },
      { slug: 'what-to-include-in-a-company-profile-south-africa', label: 'What to include in a company profile' },
    ],
  },
  {
    id: 'web',
    label: 'Websites and getting found',
    // The pillar stays first: hubs are capped at eight and this list is exactly eight.
    hubs: [
      { href: '/web-design-pretoria', label: 'Web design in Pretoria' },
      { href: '/pricing/website-design-pretoria', label: 'Website design prices' },
      { href: '/pricing/seo-pretoria', label: 'SEO prices' },
      { href: '/pricing/ecommerce-pretoria', label: 'E-commerce prices' },
      { href: '/pricing/website-maintenance-pretoria', label: 'Website maintenance' },
      { href: '/pricing/custom-development-pretoria', label: 'Custom web development' },
      { href: '/pricing/mobile-solutions-pretoria', label: 'Mobile app solutions' },
      { href: '/pricing/copywriting-services-pretoria-johannesburg', label: 'Copywriting services' },
    ],
    guides: [
      { slug: 'website-design-cost-pretoria-2026', label: 'What a website costs in South Africa' },
      { slug: 'how-to-choose-a-web-design-company-pretoria', label: 'How to choose a web design company' },
      { slug: 'web-design-vs-web-development', label: 'Web design vs web development' },
      { slug: 'web-design-for-small-business-south-africa', label: 'Web design for small business' },
      { slug: 'types-of-websites-which-does-your-business-need', label: 'Types of websites' },
      { slug: 'website-content-checklist-south-africa', label: 'Website content checklist' },
      { slug: 'website-project-checklist-south-africa', label: 'Website project checklist' },
      { slug: 'website-redesign-when-and-how-south-africa', label: 'Website redesign: when and how' },
      { slug: 'google-business-profile-guide-south-africa', label: 'Google Business Profile guide' },
      { slug: 'seo-cost-south-africa', label: 'SEO cost in South Africa' },
      { slug: 'website-builder-vs-web-designer-south-africa', label: 'Website builder vs web designer' },
      { slug: 'online-shop-cost-south-africa', label: 'Online shop cost in South Africa' },
      { slug: 'website-maintenance-what-it-includes-and-costs', label: 'Website maintenance and costs' },
      { slug: 'web-hosting-for-your-business-south-africa-what-to-look-for', label: 'Web hosting and CMS explained' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports and presentations',
    hubs: [
      { href: '/pricing/annual-report-design-and-print-pretoria', label: 'Annual report design prices' },
      { href: '/pricing/sustainability-esg-report-design-services-pretoria', label: 'ESG report design' },
      { href: '/pricing/presentation-design-services-pretoria', label: 'Presentation design' },
      { href: '/pricing/investor-relations-material-design-services-pretoria', label: 'Investor relations design' },
      { href: '/pricing/infographic-data-visualization-design-pretoria', label: 'Infographic design' },
      { href: '/pricing/interactive-digital-publication-interactive-pdf-design-pretoria', label: 'Interactive publications' },
      { href: '/pricing/internal-communications-design-pretoria', label: 'Internal communications design' },
      { href: '/pricing/copy-editing-services-pretoria-johannesburg', label: 'Copy editing and proofreading' },
    ],
    guides: [
      { slug: 'annual-report-design-cost-south-africa', label: 'Annual report design cost' },
      { slug: 'what-goes-in-an-annual-report-south-africa', label: 'What goes in an annual report' },
      { slug: 'esg-report-design-cost-south-africa', label: 'ESG report design cost' },
      { slug: 'presentation-design-cost-south-africa', label: 'Presentation design cost' },
      { slug: 'company-profile-design-cost-south-africa', label: 'Company profile design cost' },
    ],
  },
  {
    id: 'media',
    label: 'Photography, video and drone',
    hubs: [
      { href: '/photography-services-pretoria', label: 'Photography services' },
      { href: '/videography-services-pretoria', label: 'Videography services' },
      { href: '/pricing/photography-pretoria', label: 'Photography prices' },
      { href: '/pricing/drone-video-pretoria', label: 'Drone video prices' },
      { href: '/pricing/corporate-video-pretoria', label: 'Corporate video prices' },
      { href: '/pricing/product-photography-pretoria', label: 'Product photography prices' },
      { href: '/video-editing-services-pretoria', label: 'Video editing services' },
      { href: '/pricing/transcription-services-pretoria-johannesburg', label: 'Transcription services' },
      { href: '/video-editing-johannesburg', label: 'Video editing in Johannesburg' },
      { href: '/video-editing-cape-town', label: 'Video editing in Cape Town' },
      { href: '/video-editing-durban', label: 'Video editing in Durban' },
    ],
    guides: [
      { slug: 'business-photography-cost-pretoria', label: 'Commercial photographer cost' },
      { slug: 'drone-video-cost-south-africa', label: 'Drone video cost' },
      { slug: 'corporate-video-production-cost-pretoria', label: 'Corporate video production cost' },
      { slug: 'video-editing-cost-south-africa', label: 'Video editing cost in South Africa' },
      { slug: 'how-to-prepare-footage-for-video-editing', label: 'How to prepare footage for video editing' },
      { slug: 'social-media-video-editing-guide-south-africa', label: 'Social media video editing guide' },
    ],
  },
  {
    id: 'social',
    label: 'Social media and marketing',
    hubs: [
      { href: '/pricing/social-media-pretoria', label: 'Social media design prices' },
      { href: '/digital-marketing-services-pretoria', label: 'Digital marketing services' },
      { href: '/pricing/content-marketing-pretoria', label: 'Content marketing' },
      { href: '/pricing/email-marketing-pretoria', label: 'Email marketing' },
      { href: '/pricing/google-ads-pretoria', label: 'Google Ads management' },
      { href: '/pricing/seo-pretoria', label: 'SEO prices' },
    ],
    guides: [
      { slug: 'social-media-design-for-business-south-africa', label: 'Social media design for business' },
      { slug: 'flyer-design-tips-south-africa', label: 'Flyer design tips' },
      { slug: 'google-business-profile-guide-south-africa', label: 'Google Business Profile guide' },
      { slug: 'social-media-video-editing-guide-south-africa', label: 'Social media video editing guide' },
      { slug: 'what-is-digital-marketing-south-africa', label: 'What is digital marketing?' },
      { slug: 'seo-tips-for-small-businesses-south-africa', label: 'SEO tips for small businesses' },
      { slug: 'seo-cost-south-africa', label: 'SEO cost in South Africa' },
      { slug: 'types-of-google-ads-explained', label: 'Types of Google Ads explained' },
    ],
  },
  {
    id: 'publishing',
    label: 'Books, editing and publishing',
    hubs: [
      { href: '/book-layout-design-pretoria', label: 'Book layout and typesetting' },
      { href: '/manuscript-editing-and-proofreading-pretoria', label: 'Manuscript editing and proofreading' },
      { href: '/book-layout-design-cape-town', label: 'Book layout in Cape Town' },
      { href: '/book-layout-design-johannesburg', label: 'Book layout in Johannesburg' },
      { href: '/manuscript-editing-cape-town', label: 'Editing in Cape Town' },
      { href: '/manuscript-editing-johannesburg', label: 'Editing in Johannesburg' },
      { href: '/pricing/copy-editing-services-pretoria-johannesburg', label: 'Copy editing prices' },
      { href: '/pricing/copywriting-services-pretoria-johannesburg', label: 'Copywriting prices' },
    ],
    guides: [
      { slug: 'book-layout-cost-south-africa', label: 'Book layout cost in South Africa' },
      { slug: 'how-to-prepare-a-manuscript-for-layout', label: 'How to prepare a manuscript for layout' },
      { slug: 'copy-editing-vs-proofreading-explained', label: 'Copy editing vs proofreading' },
      { slug: 'self-publishing-in-south-africa-guide', label: 'Self-publishing in South Africa' },
      { slug: 'how-to-prepare-files-for-print-south-africa', label: 'How to prepare artwork for print' },
    ],
  },
  {
    id: 'design-services',
    label: 'Signage, invitations, banners and more',
    hubs: [
      { href: '/signage-design-pretoria', label: 'Signage and vehicle branding design' },
      { href: '/corporate-gift-and-merchandise-artwork-pretoria', label: 'Corporate gift and merchandise artwork' },
      { href: '/signage-design-johannesburg', label: 'Signage design in Johannesburg' },
      { href: '/signage-design-cape-town', label: 'Signage design in Cape Town' },
      { href: '/wedding-and-event-invitation-design-pretoria', label: 'Wedding and event invitation design' },
      { href: '/wedding-invitation-design-johannesburg', label: 'Wedding invitations in Johannesburg' },
      { href: '/wedding-invitation-design-cape-town', label: 'Wedding invitations in Cape Town' },
      { href: '/cv-design-pretoria', label: 'CV and resume design' },
      { href: '/banner-design-pretoria', label: 'Pull-up and web banner design' },
    ],
    guides: [
      { slug: 'signage-design-guide-south-africa', label: 'Signage design guide' },
      { slug: 'signage-for-restaurants-and-shops-south-africa', label: 'Signage for restaurants and shops' },
      { slug: 'vehicle-branding-design-guide-south-africa', label: 'Vehicle branding design guide' },
      { slug: 'wedding-invitation-design-guide-south-africa', label: 'Wedding invitation design guide' },
      { slug: 'digital-wedding-invitations-and-whatsapp-guide', label: 'Digital wedding invitations and WhatsApp' },
      { slug: 'how-to-design-a-cv-south-africa', label: 'How to design a CV' },
      { slug: 'pull-up-banner-design-guide-south-africa', label: 'Pull-up banner design guide' },
      { slug: 'corporate-gifts-and-branded-merchandise-guide-south-africa', label: 'Corporate gifts and branded merchandise' },
    ],
  },
  {
    id: 'apps',
    label: 'Mobile apps and web apps',
    hubs: [
      { href: '/mobile-app-development-pretoria', label: 'Mobile app development' },
      { href: '/mobile-app-development-johannesburg', label: 'App development in Johannesburg' },
      { href: '/mobile-app-development-cape-town', label: 'App development in Cape Town' },
      { href: '/pricing/mobile-solutions-pretoria', label: 'Mobile solutions pricing' },
      { href: '/pricing/custom-development-pretoria', label: 'Custom web application pricing' },
    ],
    guides: [
      { slug: 'mobile-app-development-cost-south-africa', label: 'Mobile app development cost in South Africa' },
      { slug: 'how-to-build-a-mobile-app-south-africa', label: 'How to build a mobile app' },
      { slug: 'pwa-vs-native-app-which-to-build', label: 'PWA vs native app' },
      { slug: 'types-of-websites-which-does-your-business-need', label: 'Types of websites' },
      { slug: 'web-design-vs-web-development', label: 'Web design vs web development' },
      { slug: 'web-hosting-for-your-business-south-africa-what-to-look-for', label: 'Web hosting and CMS explained' },
    ],
  },
  {
    id: 'industries',
    label: 'Design for your industry',
    hubs: [
      { href: '/pricing/graphic-design-pretoria', label: 'Graphic design prices' },
      { href: '/logo-design-pretoria', label: 'Logo design' },
      { href: '/branding-solutions-pretoria', label: 'Branding solutions' },
      { href: '/project-showcase-pretoria', label: 'Project showcase' },
      { href: '/service-bundles-pretoria', label: 'Service bundles' },
      { href: '/service-areas-pretoria', label: 'Areas we serve' },
      { href: '/pricing/event-branding-design-pretoria', label: 'Event branding design' },
    ],
    guides: [
      { slug: 'graphic-design-for-restaurants-south-africa', label: 'Graphic design for restaurants and cafés' },
      { slug: 'graphic-design-for-law-firms-south-africa', label: 'Graphic design and websites for law firms' },
      { slug: 'graphic-design-for-construction-companies-south-africa', label: 'Graphic design for construction companies' },
      { slug: 'graphic-design-for-medical-practices-south-africa', label: 'Branding and web design for medical practices' },
      { slug: 'graphic-design-for-schools-south-africa', label: 'Graphic design for schools and training providers' },
      { slug: 'graphic-design-for-retail-businesses-south-africa', label: 'Graphic design for retail businesses' },
      { slug: 'graphic-design-for-ngos-nonprofits-south-africa', label: 'Graphic design for NGOs and non-profits' },
      { slug: 'graphic-design-for-real-estate-south-africa', label: 'Graphic design for estate agents and developers' },
      { slug: 'graphic-design-for-agriculture-south-africa', label: 'Graphic design for farms and agri-businesses' },
      { slug: 'graphic-design-for-hospitality-and-guesthouses-south-africa', label: 'Graphic design for guesthouses and hospitality' },
      { slug: 'graphic-design-for-fitness-and-wellness-south-africa', label: 'Graphic design for gyms and wellness businesses' },
      { slug: 'graphic-design-for-automotive-businesses-south-africa', label: 'Graphic design for car dealers and automotive businesses' },
      { slug: 'graphic-design-for-manufacturers-and-engineering-south-africa', label: 'Graphic design for manufacturers and engineering' },
    ],
  },
];

const BLOG = '/creative-industry-blog-pretoria/';
export const guideHref = (slug: string) => `${BLOG}${slug}`;

/** Which clusters a page belongs to, by URL path. Unknown paths get none. */
export function clusterIdsForPath(path: string): string[] {
  const p = (path.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/');

  if (p.startsWith(BLOG)) {
    const slug = p.slice(BLOG.length);
    return CLUSTERS.filter((c) => c.guides.some((g) => g.slug === slug)).map((c) => c.id);
  }

  const exact: Record<string, string[]> = {
    '/': ['design-buying', 'web'],
    '/about-graphic-design-company-pretoria': ['design-buying'],
    '/service-areas-pretoria': ['design-buying', 'industries'],
    '/service-bundles-pretoria': ['industries', 'design-buying'],
    // Industries alone, so all thirteen industry guides fit under the cap.
    '/project-showcase-pretoria': ['industries'],
    '/get-in-touch-pretoria': ['design-buying'],
    '/pricing': ['design-buying', 'web', 'print'],
    '/logo-design-pretoria': ['logo-brand'],
    '/branding-solutions-pretoria': ['logo-brand', 'design-services'],
    '/company-profile-design-pretoria': ['print', 'reports'],
    '/digital-marketing-services-pretoria': ['social', 'web'],
    '/photography-services-pretoria': ['media'],
    '/videography-services-pretoria': ['media'],
    // The page now lists the print pieces the retired visual communication page used to carry.
    '/pricing/graphic-design-pretoria': ['logo-brand', 'design-buying', 'design-services', 'industries', 'print'],
    '/pricing/print-design-pretoria': ['print', 'design-services'],
    '/pricing/marketing-materials-pretoria': ['print', 'reports'],
    '/pricing/packaging-design-pretoria': ['print'],
    '/web-design-pretoria': ['web'],
    '/pricing/website-design-pretoria': ['web'],
    '/pricing/seo-pretoria': ['web', 'social'],
    '/pricing/ecommerce-pretoria': ['web'],
    '/pricing/website-maintenance-pretoria': ['web'],
    '/pricing/custom-development-pretoria': ['apps', 'web'],
    '/pricing/mobile-solutions-pretoria': ['apps', 'web'],
    '/pricing/google-ads-pretoria': ['social', 'web'],
    '/pricing/content-marketing-pretoria': ['social'],
    '/pricing/email-marketing-pretoria': ['social'],
    '/pricing/social-media-pretoria': ['social'],
    '/pricing/copywriting-services-pretoria-johannesburg': ['web', 'social', 'publishing'],
    '/pricing/copy-editing-services-pretoria-johannesburg': ['publishing', 'reports'],
    '/pricing/transcription-services-pretoria-johannesburg': ['media', 'reports'],
    '/pricing/event-branding-design-pretoria': ['industries', 'social'],
    '/pricing/internal-communications-design-pretoria': ['reports', 'print'],
    '/pricing/infographic-data-visualization-design-pretoria': ['reports'],
    '/pricing/interactive-digital-publication-interactive-pdf-design-pretoria': ['reports'],
    '/pricing/annual-report-design-and-print-pretoria': ['reports'],
    '/pricing/sustainability-esg-report-design-services-pretoria': ['reports'],
    '/pricing/presentation-design-services-pretoria': ['reports'],
    '/pricing/investor-relations-material-design-services-pretoria': ['reports'],
    '/pricing/corporate-video-pretoria': ['media'],
    '/pricing/drone-video-pretoria': ['media'],
    '/pricing/photography-pretoria': ['media'],
    '/pricing/product-photography-pretoria': ['media', 'print'],
  };
  if (exact[p]) return exact[p];

  // Two area pages show one cluster in full, so the tail of that cluster is linked from a service page.
  if (p === '/corporate-gift-and-merchandise-artwork-pretoria') return ['design-services'];
  if (p === '/graphic-design-pretoria-east') return ['design-buying'];

  // Area pages: one written page per city and service.
  if (p.startsWith('/book-layout-design-') || p.startsWith('/manuscript-editing-')) return ['publishing', 'print'];
  if (p.startsWith('/video-editing-')) return ['media', 'social'];
  if (p.startsWith('/mobile-app-development-')) return ['apps', 'web'];
  if (/^\/(signage-design|wedding-and-event-invitation-design|wedding-invitation-design|cv-design|banner-design|corporate-gift-and-merchandise-artwork)-?/.test(p)) return ['design-services', 'print'];
  if (p.startsWith('/web-design-')) return ['web'];
  if (p.startsWith('/annual-report-design-')) return ['reports'];
  if (p.startsWith('/graphic-design-')) return ['design-buying', 'logo-brand'];
  return [];
}

/** Guides to show on a page, other guides in its clusters first, capped. */
export function guidesForPath(path: string, cap = 14): Guide[] {
  const self = path.startsWith(BLOG) ? path.slice(BLOG.length).replace(/\/+$/, '') : null;
  const buyer = ['/', '/about-graphic-design-company-pretoria', '/get-in-touch-pretoria'].includes(path.replace(/\/+$/, '') || '/');
  const lists = clusterIdsForPath(path).map((id) => (CLUSTERS.find((x) => x.id === id)?.guides ?? []).filter((g) => !(buyer && g.learner)));
  return interleave(lists, cap, (g) => g.slug, new Set<string>(self ? [self] : []));
}

/** Round-robin across lists, so a page that lists several clusters shows each of them before the cap cuts. */
function interleave<T>(lists: T[][], cap: number, key: (x: T) => string, skip: Set<string>): T[] {
  const out: T[] = [];
  const seen = new Set(skip);
  for (let i = 0; out.length < cap && lists.some((l) => i < l.length); i++) {
    for (const l of lists) {
      if (i >= l.length) continue;
      const k = key(l[i]);
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(l[i]);
      if (out.length >= cap) break;
    }
  }
  return out;
}

/** Service pages to show on a page (blog posts show their cluster's hubs). */
export function hubsForPath(path: string, cap = 8): Hub[] {
  const self = path.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const lists = clusterIdsForPath(path).map((id) => CLUSTERS.find((x) => x.id === id)?.hubs ?? []);
  return interleave(lists, cap, (h) => h.href, new Set<string>([self]));
}
