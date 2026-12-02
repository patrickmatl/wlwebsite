'use client';

import { usePathname, useSelectedLayoutSegments } from 'next/navigation';
import Link from 'next/link';
import { FiChevronRight } from 'react-icons/fi';
import { breadcrumbTrail, showsBreadcrumb } from '@/lib/schema';

const Breadcrumb = () => {
  // Guarded like every other client component that reads the pathname: this one
  // sits in the root layout, so a throw here would take every page down.
  const pathname = usePathname() ?? '/';
  const layoutSegments = useSelectedLayoutSegments();

  // One rule decides this for the trail and for the JSON-LD (see showsBreadcrumb
  // in lib/schema.ts). No trail on the homepage; none under a 404, where
  // "Home / Web Design Pretoria" would dress a missing URL up as a real page;
  // none in the studio and the portal, which have their own navigation; and
  // none on the private /q/<token> and /i/<token> links, where the token would
  // be printed into the page.
  if (!showsBreadcrumb(pathname, layoutSegments)) return null;

  // Labels and "is this parent a real page" come from breadcrumbTrail(), the
  // same helper the JSON-LD uses, so the trail and the schema always agree
  // (and a -2026 slug reads 2027 in both). A parent that is not a real route
  // (e.g. the bare city segment of /pretoria/graphic-design) renders as plain
  // text, otherwise the breadcrumb emits internal links that 404.
  const pathSegments = breadcrumbTrail(pathname);

  return (
    <nav aria-label="Breadcrumb" className="w-full bg-black/95 backdrop-blur-sm py-4 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 text-sm">
          <Link
            href="/"
            className="text-neutral-400 hover:text-[#FFD700] transition-colors"
          >
            Home
          </Link>

          {pathSegments.map((segment, index) => (
            <div key={segment.path} className="flex items-center space-x-2">
              <FiChevronRight className="text-neutral-600 w-4 h-4" />
              {index === pathSegments.length - 1 ? (
                <span aria-current="page" className="text-[#FFD700]">{segment.name}</span>
              ) : segment.linkable ? (
                <Link
                  href={segment.path}
                  className="text-neutral-400 hover:text-[#FFD700] transition-colors"
                >
                  {segment.name}
                </Link>
              ) : (
                <span className="text-neutral-400">{segment.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Breadcrumb;
