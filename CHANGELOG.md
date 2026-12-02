# Changelog

All notable changes to this project are documented in this file.

This project adheres to a changelog style inspired by Keep a Changelog and Semantic Versioning principles.

## 2026-12-02 — SEO, trust and AI-readiness release (branch `seo/growth-pillar-trust-aeo`, not yet merged)

### Added
- `/web-design-pretoria`: a page for the six web design searches that each draw about 1,000 a month in Pretoria. `/pricing/website-design-pretoria` keeps its address and now answers cost and package searches.
- Guides: a hub with a "Start here" row, a visible FAQ and question headings on all 82 guides, six cornerstone rewrites, three new guides (SEO cost, web design versus web development, startup brand identity) and a history article with sources.
- One route registry (`src/lib/site-routes.ts`) feeds `sitemap.xml` (183 addresses, real `lastmod` dates, no priority or changefreq) and `llms.txt`. Page dates come from `src/data/page-meta.ts` and guide dates from front matter.
- Local signals: a "Visit the studio" block, a rebuilt contact page whose FAQ and form options come from the price catalogue and the quote terms, and a service list on the form that matches what the studio sells.
- Tests: over 1,000 (price guard, banned claims, FAQ markup equals visible text, internal links, sitemap and llms.txt parity, robots rules, guide template, area coverage lists). `npm run check:built` checks the finished pages. CI runs both.
- Plain-CSS styles for long-form text (`.prose` in `src/app/globals.css`): headings, lists, links and spacing on the guides, legal pages and text blocks on the niche price pages. The `prose` classes had never done anything because the typography plugin was never installed.

### Changed
- Eleven legacy price pages are server components built from the catalogue (`PriceListPage`, `src/data/price-list.ts`). Every rand amount on the site is read from `src/data/pricing.ts`.
- Titles and descriptions of the 55 area pages, the price pages and the `/pricing` hub were rewritten to fit a search result. Price page headings now match their titles, and the content marketing page covers "content creation".
- Footer, navigation, breadcrumbs, 68 redirects and four security headers (`next.config.js`). One Next config file instead of three. `robots.ts` no longer blocks any public page by prefix.
- Guide closing paragraphs were rewritten from each guide's own subject, and duplicated answers were removed.
- The "Get Started" enquiry form opens over the page instead of inside its price card, and returns focus to the button when it closes.
- Area pages list a web design page under "in person" or "remote" by its real coverage, never both.

### Removed
- Doorway routes (`/[city]/[service]` and the location and service-area detail routes), the visual communication page, the careers upload form and its API route, dead data modules and components, and two unused images.
- Hidden FAQ blocks and claims the repository cannot back: invented timelines, guarantees, software names, ownership promises beyond `STANDARD_INCLUSIONS`, and other firms' names.

### Verification
- `npm test`, `tsc`, `next lint` and a production build pass. All 183 sitemap addresses return 200 on desktop and mobile in a browser, 68 of 68 redirects are correct, and the built-page check finds no violations.

Decisions still open: see `seo-data-2026-12-01/OWNER-DECISIONS.md` (outside the repository).

## 2025-10-14 — Mobile Contact Bar & Cursor UX Improvements

### Changed
- Mobile contact bar (`src/components/MobileContactBar.tsx`)
  - Lifted bar slightly from the device bottom (`bottom-2`) to avoid clipping.
  - Increased bottom padding with safe-area support: `pb-4 pb-[calc(env(safe-area-inset-bottom)+0.5rem)]`.
- Desktop-only floating contact buttons (`src/components/WhatsAppButton.tsx`)
  - Hidden on mobile, visible on desktop via `hidden md:flex`.
- Play button positioning (`src/components/AudioPlayer.tsx`)
  - Raised on mobile (`bottom-24`) and kept lower on desktop (`md:bottom-4`) with `z-[60]` to remain clickable above the contact bar.
- Cursor UX refinements
  - `ClientRootWrapper`: Show custom cursor only on devices with a fine pointer and when users do not prefer reduced motion.
  - `globals.css`: Hide default cursor only for fine pointers; disable custom cursor for coarse pointers; keep mobile performance optimizations.
  - `CustomCursor`: Removed duplicate component-scoped styles to rely on centralized global CSS.

### Added
- Expanded service FAQs (`src/data/serviceFAQs.ts`)
  - Added or enhanced entries for Website Design, Branding, Logo Design, and Packaging Design.

### Verification
- Local preview run validated UI: mobile contact bar shows fully, play button remains clickable on mobile, desktop retains floating WhatsApp/Call buttons.

## 2025-10-10 — Initial Setup
- Project structure, core components, and initial styling.