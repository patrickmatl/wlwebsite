"use client";
import { usePathname, useSelectedLayoutSegments } from "next/navigation";
import { BUSINESS } from "@/data/business";
import { breadcrumbTrail, showsBreadcrumb } from "@/lib/schema";

/**
 * BreadcrumbList JSON-LD.
 *
 * Previously this rendered through next/head, which is a no-op in the App
 * Router — the schema never reached the HTML at all. It now renders as an
 * inline script tag, which Google reads from anywhere in the DOM.
 *
 * Labels come from breadcrumbTrail(), the same helper the visible trail uses,
 * so the two always match (including a -2026 slug shown as 2027).
 */
export default function BreadcrumbJsonLd() {
  // usePathname() is typed as a string in the App Router, but every other client
  // component that reads it guards a null, and this one sits in the root layout:
  // a throw here would take every page down.
  const pathname = usePathname() ?? '/';
  const layoutSegments = useSelectedLayoutSegments();

  // One rule decides this for the visible trail and the schema alike: no trail
  // on the homepage, on a URL that matches no page (the 404 used to publish a
  // trail ending in the missing URL), or in the studio, the portal and the
  // private /q/ and /i/ links.
  if (!showsBreadcrumb(pathname, layoutSegments)) return null;

  const trail = breadcrumbTrail(pathname);
  if (trail.length === 0) return null;

  // Only real routes may carry an `item` URL — intermediate path segments that
  // are not pages themselves (e.g. the bare city in /pretoria/graphic-design)
  // must be name-only ListItems, otherwise the schema points crawlers at 404s.
  const itemListElement = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: BUSINESS.url + "/",
    },
    ...trail.map((crumb, idx) => {
      const isLast = idx === trail.length - 1;
      const entry: Record<string, unknown> = {
        "@type": "ListItem",
        position: idx + 2,
        name: crumb.name,
      };
      if (isLast || crumb.linkable) {
        entry.item = BUSINESS.url + crumb.path;
      }
      return entry;
    }),
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // "<" is written as its JSON escape, so no path segment can close the
        // script element early. JSON.parse of the result returns the same data.
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
