'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useAudioPlayback } from './AudioContext';
import { GoogleRatingBadge } from './GoogleReviews';
// A static import, not next/dynamic. The logo strip is real proof content and
// has to be in the server HTML. A server-rendered dynamic() puts a Suspense
// boundary around it, which leaves a stray "<!--/$-->" comment in the page, and
// the strip is on screen at first paint anyway, so splitting it out saves
// nothing. Any other dynamic() or <Suspense> that renders on the server here
// would bring the marker back.

// Client-only and rendered only while the audio is playing, so it never reaches
// the server HTML and leaves no marker.
const HeroParticlesDyn = dynamic(() => import('./HeroParticles'), { ssr: false, loading: () => null });

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  /**
   * The page's H1, shown as a visible line above the display headline.
   *
   * The big "Design / Agency" words are decoration, not a heading. The real
   * H1 used to sit below the fold, in small type and inside a
   * content-visibility wrapper, so the first thing Google and visitors met was
   * a heading-less hero. Keep this visible. This domain has had a penalty for
   * hidden text, so never move it into sr-only or hide it any other way.
   */
  headline?: string;
}

export default function HeroSection({
  title = "Design",
  subtitle = "Agency",
  description = "A Pretoria graphic design studio. Branding, websites and campaigns, since 2013.",
  headline,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { isPlaying } = useAudioPlayback();

  // The background video is decoration. It plays unless the visitor has asked
  // for reduced motion, and it stops if they ask for it while the page is open.
  // There is no autoplay attribute: until this runs, and for good when motion is
  // reduced, the poster is what shows.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      if (reducedMotion.matches) {
        video.pause();
      } else {
        video.play().catch(() => {
          /* autoplay prevented — poster stays, which is fine */
        });
      }
    };
    sync();
    reducedMotion.addEventListener('change', sync);
    return () => reducedMotion.removeEventListener('change', sync);
  }, []);

  // min-h, not h: the section is at least one screen tall and grows with its
  // content. A fixed 100svh box clipped the headline (and pushed it under the
  // fixed nav) on any window shorter than the roughly 730px content stack,
  // which includes most laptop windows and short phones.
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-black">
      {/* Particles overlay when audio is playing */}
      {isPlaying && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <HeroParticlesDyn />
        </div>
      )}

      {/* Video background with poster so first paint never waits on the file.
          Decorative, so it is hidden from assistive technology; playback is
          started (or not) by the effect above. */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          aria-hidden="true"
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Cinematic overlay: vignette + bottom fade into the page ground */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 38%, rgba(255,215,0,0.07), transparent 65%)',
        }}
      />

      {/* Main content */}
      {/*
        The top padding keeps the headline clear of the fixed navigation.

        The hamburger is a 48px button at top-8 (32 to 80px) at every width, and
        from lg up the nav pill sits at top-8 as well and runs to roughly 78px.
        pt-20 (80px) clears the hamburger and lg:pt-28 (112px) clears the pill
        with room to spare. Centring alone does not do it: the stack is about
        730px tall, so it only cleared the nav in windows taller than about
        790px, and below roughly 620px it was pushed above the top of the
        section and clipped. This wrapper is at least one screen tall, centres
        the stack while there is room and grows with it when there is not, so
        the page scrolls instead of cutting the headline off.

        The bottom padding keeps the logo strip clear of the "Scroll" cue.
      */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col items-center justify-center px-4 pt-20 pb-12 sm:px-6 md:pb-16 lg:px-8 lg:pt-28">
        <div className="text-center w-full space-y-6 sm:space-y-8">
          {/* The "Pretoria · South Africa" badge that sat here was removed: on
              narrow viewports it collided with the headline, and it was purely
              decorative. Nothing is lost by taking it out — the location is
              already stated in the hero description below, in the page title,
              and in the LocalBusiness schema, so it was the one place saying it
              that also pushed the LCP element down the screen. */}

          {/* Headline — the page's LCP element. Deliberately NOT wrapped in a
              framer-motion opacity gate: it must be visible in the server HTML
              and at first paint. Its entrance is a CSS transform-only
              animation (see .hero-rise in globals.css) that never hides it. */}
          <div className="space-y-1 hero-rise">
            {headline && (
              <h1 className="font-space-grotesk text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.2em] text-[#FFD700] mb-4 sm:mb-6">
                {headline}
              </h1>
            )}
            <p className="font-syne font-bold leading-[0.85] tracking-tight">
              <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-[8.3rem] text-transparent bg-clip-text bg-gradient-to-b from-[#FFE55C] via-[#FFD700] to-[#C9A400]">
                {title}
              </span>
              <span className="text-white block text-3xl sm:text-5xl md:text-6xl lg:text-[6.8rem] -mt-1 sm:-mt-2">
                {subtitle}
              </span>
            </p>
            <p className="font-space-grotesk text-base sm:text-lg md:text-xl text-neutral-300 max-w-xs sm:max-w-lg md:max-w-2xl lg:max-w-3xl mx-auto mt-[5vh]">
              {description}
            </p>
          </div>

          {/* CTAs. Plain markup, no animated initial state: the link text is in
              the server HTML at full opacity. An initial opacity of 0 here hid
              both calls to action from anyone reading the page before
              hydration, and this domain has had a hidden-text penalty. (A
              framer-motion wrapper with initial={false} used to sit here. It
              mounted in its final state, so its transition never ran.) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-8">
            <Link
              href="/get-in-touch-pretoria"
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#FFD700] text-black rounded-full font-semibold transition-all duration-300 hover:bg-[#FFE44D] hover:shadow-[0_0_32px_rgba(255,215,0,0.35)]"
            >
              Start Your Project
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
            </Link>
            <Link
              href="/project-showcase-pretoria"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-white/20 bg-white/[0.03] backdrop-blur-sm text-white transition-all duration-300 hover:border-[#FFD700]/70 hover:text-[#FFD700] hover:bg-[#FFD700]/5"
            >
              View Portfolio
            </Link>
          </div>

          {/* Google rating badge. The rating and the count are read from
              src/data/reviews.ts, so refresh them there. */}
          <div className="flex justify-center pt-2">
            <GoogleRatingBadge />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-white/40 pointer-events-none">
        <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <span className="block w-px h-8 bg-gradient-to-b from-[#FFD700]/70 to-transparent animate-pulse motion-reduce:animate-none" />
      </div>
    </section>
  );
}
