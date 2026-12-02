'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * The click-to-load half of the map block (see FindUs.tsx, mapLoad="click").
 *
 * It shows a plain card with a "Show the map" button. The map frame, which FindUs builds and
 * passes in as `children`, is rendered only after the button is pressed. Until then the page
 * makes no request to Google, so the embed cannot cost a money page its load time.
 *
 * This is the only client code in the map block. FindUs itself stays a server component, so the
 * home page and the web design page do not ship it to the browser. The map frame is not written
 * here on purpose: src/data/faqs/faq-integrity.test.ts requires the embed to live in FindUs.tsx,
 * because the cookie policy names that file and must be edited in the same change as any new embed.
 */
export type MapOnDemandProps = {
  /** Names the map for a screen reader once it is on the page. FindUs passes the text the map frame uses as its title. */
  label: string;
  /** Class for the "Show the map" button, so it matches FindUs's directions links. */
  buttonClassName: string;
  /** The map frame. It is not rendered until the visitor presses the button. */
  children: ReactNode;
};

export default function MapOnDemand({ label, buttonClassName, children }: MapOnDemandProps) {
  const [loaded, setLoaded] = useState(false);
  const mapGroup = useRef<HTMLDivElement>(null);

  // The button disappears when it is pressed, which would drop a keyboard user's place back to the
  // top of the page. Move focus to the map group instead. It has a name (the label) so a screen
  // reader announces it, and a visible ring when focus arrived from the keyboard.
  useEffect(() => {
    if (loaded) mapGroup.current?.focus();
  }, [loaded]);

  if (loaded) {
    return (
      <div
        ref={mapGroup}
        role="group"
        aria-label={label}
        tabIndex={-1}
        className="h-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FFD700]"
      >
        {children}
      </div>
    );
  }

  return (
    <div className="flex h-72 flex-col items-center justify-center gap-3 bg-zinc-900/60 px-6 text-center">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-[#FFD700]">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>
      <button type="button" onClick={() => setLoaded(true)} className={buttonClassName}>
        Show the map
      </button>
      <p className="max-w-xs text-xs text-gray-400">The map comes from Google and loads only when you press the button.</p>
    </div>
  );
}
