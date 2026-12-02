'use client';

import { usePathname, useSelectedLayoutSegments } from 'next/navigation';
import { webPageNode } from '@/data/page-meta';
import { isNotFoundRender } from '@/lib/schema';

/**
 * One WebPage JSON-LD node for the current page, carrying its real modified day and, where the registry
 * has one, its published day, from src/data/page-meta.ts. Mounted once, in the root layout, next to
 * BreadcrumbJsonLd (page-meta.test.ts reports until the integrator makes that edit, then checks it).
 *
 * It renders nothing for: a guide (it writes an Article node), a page marked `own` (the area pages,
 * About, the web design page, the guides hub and the History article write their own node), a path with
 * no registry entry, the 404, the studio, the portal and the private /q/ and /i/ links. Which pages those
 * are is decided by webPageNode() in page-meta.ts, which page-meta.test.ts covers; this file only reads
 * the pathname and prints what that function returns.
 *
 * In the static HTML. Same reasoning as BreadcrumbJsonLd, which A6 and A7 saw in the live HTML:
 *
 *   - A client component is rendered on the server first. Its markup is part of the prerendered page.
 *   - usePathname() reads PathnameContext, which the server renderer fills with the URL being rendered
 *     (next/dist/client/components/navigation.js). Its only extra step, useDynamicRouteParams(), acts when
 *     a route is prerendered with unknown ("fallback") params, and none here are: the guides list every
 *     slug in generateStaticParams and set dynamicParams = false.
 *   - Nothing here calls headers(), cookies() or searchParams, so no page turns dynamic.
 *   page-meta.test.ts renders this component with react-dom/server and checks the script is in the string.
 *
 * It can never throw. One error in a root-layout client component turns EVERY page into "Application
 * error" in the browser, so: usePathname() may be null (outside the app router), the layout segments may
 * be null, and the node is built inside a try block. On any doubt the page simply gets no node.
 *
 * Why the registry is imported here and not passed in from a server wrapper. A server component cannot
 * read the pathname without headers(), which would make every page dynamic and lose static generation. A
 * wrapper could pass the whole registry as props instead, but props to a client component are serialised
 * into the HTML of every page. Importing the registry costs one small chunk with the layout (about 100
 * short lines, 9 KB raw and about 1 KB gzipped), loaded once and cached across pages.
 */
export default function PageMetaJsonLd() {
  const pathname = usePathname();
  const layoutSegments = useSelectedLayoutSegments();

  let json: string | null = null;
  try {
    // A URL that matches no route renders through /_not-found. It has no entry anyway; this is the second lock.
    if (!isNotFoundRender(layoutSegments)) {
      const node = webPageNode(pathname);
      // "<" in a string must not be able to close the script element.
      if (node) json = JSON.stringify(node).replace(/</g, '\\u003c');
    }
  } catch {
    json = null;
  }

  if (json === null) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
