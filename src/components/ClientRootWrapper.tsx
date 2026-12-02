'use client';

import { Fragment, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import Footer from './Footer';
import { AudioPlaybackProvider } from './AudioContext';
import { isAppPath } from '@/lib/schema';

const CustomCursor = dynamic(() => import('./CustomCursor'), {
  ssr: false,
  loading: () => null,
});

// Server-rendered on purpose. With ssr:false the site navigation existed only
// after hydration, so Googlebot's HTML pass — and every AI crawler that does
// not run JavaScript — saw no site structure at all on any of the 69 indexed
// pages. The component reads no browser API during render; its only effect is
// a route-change menu close.
//
// Still a dynamic import, not a static one, and that is deliberate. Navigation
// imports framer-motion, and in the production build the dynamic import pulls in
// that chunk (about 110 KB) next to the component's own ~10 KB. A static import
// would move all of it into the layout's critical path, so every page would
// download and run it before it hydrates. As it is, the browser fetches it at
// low priority once the page is usable. The server HTML already holds every link
// either way.
const Navigation = dynamic(() => import('./Navigation'));

interface ClientRootWrapperProps {
  children: React.ReactNode;
  /** Footer area links, built on the server so the area copy never ships to the browser. */
  areaLinks?: { href: string; label: string }[];
}

export default function ClientRootWrapper({ children, areaLinks = [] }: ClientRootWrapperProps) {
  const pathname = usePathname();

  /**
   * The studio and the client portal are applications, not pages of the
   * marketing site, and they carry their own navigation.
   *
   * Rendering the site chrome over them put the marketing nav pill on top of
   * the portal's own tabs and the studio's header — two navigations fighting
   * for the same strip of screen, offering a signed-in client links to
   * "Pricing" and "Portfolio" while covering the tabs they came for. It also
   * dropped the marketing footer, the WhatsApp bubble and a breadcrumb reading
   * "Home Studio Contacts f0e4a7d5-…" underneath every record.
   *
   * The SEO reason the nav is server-rendered at all does not apply here:
   * every route below is noindex, so there is nothing for a crawler to follow.
   */
  // The first path segment, not a string prefix: a marketing slug that merely
  // starts with "studio" or "portal" (/studio-photography-pretoria) is a page of
  // the site and must keep its navigation and footer. DeferredUI asks the same
  // function.
  const isApp = isAppPath(pathname);

  // Both start false, so the server HTML and the first client render agree and
  // the cursor slot is empty until the effect below has read the media queries.
  // There is no separate "mounted" flag: hasFinePointer cannot be true before
  // that effect has run.
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const finePointerMq = window.matchMedia('(pointer: fine)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setHasFinePointer(finePointerMq.matches);
    setPrefersReducedMotion(reducedMotionMq.matches);

    const handlePointerChange = (e: MediaQueryListEvent) => {
      setHasFinePointer(e.matches);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    finePointerMq.addEventListener('change', handlePointerChange);
    reducedMotionMq.addEventListener('change', handleMotionChange);

    return () => {
      finePointerMq.removeEventListener('change', handlePointerChange);
      reducedMotionMq.removeEventListener('change', handleMotionChange);
    };
  }, []);

  if (isApp) {
    return <AudioPlaybackProvider>{children}</AudioPlaybackProvider>;
  }

  // ONE return for every render, with a key on every slot.
  //
  // This used to be two returns. Before mount it gave Navigation, page,
  // Footer. After mount it gave CustomCursor, Navigation, page, Footer. React
  // matches unkeyed children by position, so the cursor slot appearing at the
  // front moved every other child along by one. Each new child then met an
  // old child of a different kind at its position, and React threw all three
  // old subtrees away and built them again: Navigation, the whole page and
  // Footer. That happened once per page load, right after hydration, so page
  // effects ran twice and the hero video was created twice. Keys tie each
  // child to its own identity, and the cursor, the only slot that comes and
  // goes, sits last so nothing moves. This is reasoned from React's rules;
  // confirm it in a browser (a mount count in a page-level client component)
  // before relying on it.
  //
  // The server HTML is the same as before: until mount the cursor slot is
  // empty, so a crawler still gets Navigation, page and Footer.
  //
  // Footer and Navigation are rendered on the server on purpose. Footer has no
  // browser-only dependencies, and leaving it out meant the site's internal
  // links were absent from the server HTML entirely. Navigation is the bigger
  // half of that: an audit once found the digital marketing page linked from 0
  // of 65 pages because the crawler's HTML held no navigation at all. It only
  // needs the browser for its overlay, which is state-driven and starts
  // closed, so rendering it on the server costs nothing and puts the desktop
  // nav where it can be followed. Footer is visible on every page, homepage
  // included. CustomCursor stays client-only: it genuinely requires pointer
  // APIs.
  return (
    <AudioPlaybackProvider>
      <Navigation key="site-navigation" />
      <Fragment key="page">{children}</Fragment>
      <Footer key="site-footer" areaLinks={areaLinks} />
      {hasFinePointer && !prefersReducedMotion ? <CustomCursor key="custom-cursor" /> : null}
    </AudioPlaybackProvider>
  );
}
