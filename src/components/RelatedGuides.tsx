'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { guideHref, guidesForPath, hubsForPath } from '@/data/guide-clusters';

/**
 * "Related guides" block rendered under every page that belongs to a topic
 * cluster (see src/data/guide-clusters.ts). It is what keeps articles and
 * service pages from being orphaned: guides link to each other and to the
 * services, and service pages link back to the guides.
 *
 * Plain data only, so it is safe in a client component and costs no fetch.
 */
export default function RelatedGuides() {
  const pathname = usePathname() || '/';
  const guides = guidesForPath(pathname);
  const hubs = hubsForPath(pathname);
  if (guides.length === 0 && hubs.length === 0) return null;

  const isGuide = pathname.startsWith('/creative-industry-blog-pretoria/');

  return (
    <aside
      aria-label="Related guides"
      className="w-full border-t border-neutral-800 bg-[#0A0A0A] px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        {guides.length > 0 && (
          <>
            <h2 className="mb-4 text-xl font-bold text-white">
              {isGuide ? 'Related guides' : 'Guides that help you decide'}
            </h2>
            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={guideHref(g.slug)} className="text-[#FFD700] underline underline-offset-2 hover:text-white">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        {hubs.length > 0 && (
          <>
            <h2 className={`mb-4 ${guides.length > 0 ? 'mt-8' : ''} text-xl font-bold text-white`}>Related services</h2>
            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {hubs.map((h) => (
                <li key={h.href}>
                  <Link href={h.href} className="text-[#FFD700] underline underline-offset-2 hover:text-white">
                    {h.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-8 text-sm text-neutral-300">
          <Link href="/creative-industry-blog-pretoria" className="underline underline-offset-2 hover:text-white">
            All guides
          </Link>
          {' · '}
          <Link href="/get-in-touch-pretoria" className="underline underline-offset-2 hover:text-white">
            Get a fixed quote
          </Link>
        </p>
      </div>
    </aside>
  );
}
