import type { MetadataRoute } from 'next';
import { siteRoutes, sitemapEntries } from '@/lib/site-routes';

/**
 * sitemap.xml, built from the route registry in src/lib/site-routes.ts, the same list that builds
 * /llms.txt, so the two cannot disagree about which pages exist.
 *
 *  - To list a page, add it to the registry (or add an area page to src/data/area-pages.ts, or an MDX
 *    guide to src/content/blog: both are picked up automatically). Do not add it here.
 *  - `lastmod` is the day the page's content last changed: lastModifiedFor() in src/data/page-meta.ts
 *    for a page, and `updated`, falling back to `date`, from front matter for a guide. A page with no
 *    honest date gets no `lastmod`. The build time is never used, so a deploy does not tell Google that a
 *    hundred pages changed.
 *  - No `priority` and no `changefreq`: Google ignores both.
 *  - A post the guide page cannot serve (front matter that will not parse, or no real `date`) is a 404,
 *    so the registry leaves it out; the tests that own the post fail instead.
 *  - src/lib/__tests__/internal-links.test.ts checks that every URL has a page, none is redirected and
 *    none is noindex. The careers page is noindex (owner decision D9), so it is not listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(siteRoutes());
}
