'use client';

import Link from 'next/link';
import { BUSINESS, FULL_ADDRESS, MAP_LINKS } from '@/data/business';
import { HOURS_LINE } from './studio-hours';

/**
 * The footer is rendered once, visibly, on every page, so its links are in the
 * HTML a crawler reads. It is the site's real internal link graph: the main
 * navigation is a hamburger overlay whose links exist only once a visitor opens
 * it. Every money page has to be reachable from here or from /pricing.
 *
 * Anchor text names the service and, where a person would say it, the place:
 * anchor text is the strongest on-page signal about the page at the other end.
 * Each phrase has one owner page. "Web design in Pretoria" goes to the web
 * design page, "Website design prices" goes to the price page.
 *
 * Do not import src/data/area-pages.ts here. This is a client component, and
 * that file would ship every area page's copy to the browser. The area links
 * arrive as a prop, built on the server in layout.tsx.
 */

const LINK = 'text-neutral-400 hover:text-white transition-colors text-sm';

const SERVICE_LINKS: [string, string][] = [
  ['/', 'Graphic design company in Pretoria'],
  ['/logo-design-pretoria', 'Logo design in Pretoria'],
  ['/web-design-pretoria', 'Web design in Pretoria'],
  ['/pricing/website-design-pretoria', 'Website design prices'],
  ['/pricing/graphic-design-pretoria', 'Graphic design prices'],
  ['/company-profile-design-pretoria', 'Company profile design'],
  ['/pricing/packaging-design-pretoria', 'Packaging design in Pretoria'],
  ['/branding-solutions-pretoria', 'Brand identity design'],
  ['/pricing/annual-report-design-and-print-pretoria', 'Annual report design'],
  ['/pricing/seo-pretoria', 'SEO services in Pretoria'],
  ['/digital-marketing-services-pretoria', 'Digital marketing in Pretoria'],
  ['/service-bundles-pretoria', 'Design and web service bundles'],
  ['/photography-services-pretoria', 'Photography in Pretoria'],
  ['/videography-services-pretoria', 'Videography in Pretoria'],
];

// The nine newest service lines. Before this row they had no link from any page
// but the price hub and the homepage. Labels match the hub labels in guide-clusters.ts.
const MORE_SERVICE_LINKS: [string, string][] = [
  ['/mobile-app-development-pretoria', 'Mobile app development'],
  ['/wedding-and-event-invitation-design-pretoria', 'Wedding and event invitation design'],
  ['/signage-design-pretoria', 'Signage and vehicle branding design'],
  ['/corporate-gift-and-merchandise-artwork-pretoria', 'Corporate gift and merchandise artwork'],
  ['/banner-design-pretoria', 'Pull-up and web banner design'],
  ['/cv-design-pretoria', 'CV and resume design'],
  ['/book-layout-design-pretoria', 'Book layout and typesetting'],
  ['/manuscript-editing-and-proofreading-pretoria', 'Manuscript editing and proofreading'],
  ['/video-editing-services-pretoria', 'Video editing services'],
];

export default function Footer({ areaLinks = [] }: { areaLinks?: { href: string; label: string }[] }) {
  return (
    <footer className="bg-black w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div>
            <p className="text-white font-syne font-bold text-lg mb-4">WL CreationX</p>
            <p className="text-neutral-400 text-sm">
              Graphic design, branding, web design, packaging, video and photography from one studio in
              Waterkloof Glen, Pretoria. In business since {BUSINESS.foundedYear}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white font-syne font-bold text-lg mb-4">Quick Links</p>
            <ul className="space-y-2">
              <li>
                <Link href="/about-graphic-design-company-pretoria" className={LINK}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className={LINK}>
                  Services and prices
                </Link>
              </li>
              <li>
                <Link href="/project-showcase-pretoria" className={LINK}>
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/creative-industry-blog-pretoria" className={LINK}>
                  Design and marketing guides
                </Link>
              </li>
              <li>
                <Link href="/get-in-touch-pretoria" className={LINK}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-syne font-bold text-lg mb-4">Services in Pretoria</p>
            <ul className="space-y-2">
              {SERVICE_LINKS.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={LINK}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas served in person. The footer is the site's crawlable link
              graph (see the note above), so the area landing pages must be
              linked from here or they become orphans, and an orphaned city
              page looks like a doorway. The remote-city and annual report
              pages are linked from /service-areas-pretoria and from each
              other, which keeps this column short. */}
          <div>
            <p className="text-white font-syne font-bold text-lg mb-4">Areas We Serve</p>
            <ul className="space-y-2">
              {areaLinks.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className={LINK}>
                    {a.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/service-areas-pretoria" className={LINK}>
                  All cities &amp; annual report pages
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <p className="text-white font-syne font-bold text-lg mb-4">Contact Us</p>
            <ul className="space-y-2">
              <li className="text-neutral-400 text-sm">Email: <a href={`mailto:${BUSINESS.email}`} className="hover:text-white">{BUSINESS.email}</a></li>
              <li className="text-neutral-400 text-sm">Phone: <a href={`tel:${BUSINESS.phoneE164}`} className="hover:text-white">{BUSINESS.phoneDisplay}</a></li>
              <li className="text-neutral-400 text-sm">
                WhatsApp: <a href={`https://wa.me/${BUSINESS.whatsappNumber}`} className="hover:text-white" target="_blank" rel="noopener noreferrer">message us</a>
              </li>
              <li className="text-neutral-400 text-sm">{FULL_ADDRESS}, South Africa</li>
              <li className="text-neutral-400 text-sm">
                {HOURS_LINE}
              </li>
              <li className="text-sm">
                <a href={MAP_LINKS.google} className="text-neutral-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  Get directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* The nine newest service lines, one row so none is left without a link */}
        <div className="mt-10 pt-8 border-t border-neutral-800">
          <p className="text-white font-syne font-bold text-lg mb-4">More design, print and app services</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {MORE_SERVICE_LINKS.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            {/* No year here. The page is built once and a calendar year printed
                at build time is wrong from 1 January until the next deploy. */}
            <p className="text-neutral-400 text-sm">
              &copy; WL CreationX. All rights reserved.
            </p>
            {/*
              Client portal sign-in, for clients who have been told they have one.

              The staff sign-in (/studio/login) is not linked from the public
              site. It is blocked in robots.txt and noindex, and a link to it
              from every page is a link to a page nobody else needs. Staff open
              it by address.
            */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <Link href="/portal/login" rel="nofollow" className="text-neutral-300 hover:text-[#FFD700] transition-colors text-sm font-medium">
                Client portal
              </Link>
              <span aria-hidden="true" className="text-neutral-700">|</span>
              <Link href="/data-protection-policy-pretoria" className={LINK}>
                Privacy Policy
              </Link>
              <Link href="/legal-terms-pretoria" className={LINK}>
                Terms of Service
              </Link>
              <Link href="/website-cookie-guidelines-pretoria" className={LINK}>
                Cookie Guidelines
              </Link>
              {/* A plain page, noindex, with no roles listed (owner decision D9). */}
              <Link href="/join-our-team-pretoria" rel="nofollow" className={LINK}>
                Send us your portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
