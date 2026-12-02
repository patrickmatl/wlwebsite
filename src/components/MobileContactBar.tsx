'use client';

import { BUSINESS, MAP_LINKS } from '@/data/business';

/**
 * The contact bar at the bottom of the screen on phones: WhatsApp, Call and Directions.
 * Every number and link comes from business.ts (the phone and WhatsApp numbers and the
 * map links), so the bar cannot drift from the footer, the contact page or the map block.
 *
 * Directions opens the same Google Maps link FindUs and the footer use. It is a plain
 * link: no script, no tracking. The site has no analytics (owner decision D18), so the
 * click is not counted anywhere.
 *
 * The bar is fixed to the bottom of the screen, so it would cover the last lines of
 * every page, which in the footer are the Privacy, Terms and Cookie links. The style
 * below gives the page the same amount of room at the bottom while the bar is on screen
 * (below the md breakpoint, where `md:hidden` takes the bar away) so those links can
 * still be reached. It exists only while this component is mounted.
 */
const WHATSAPP_URL = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
  "Hi WL CreationX, I'd like to chat about a project.",
)}`;
const TEL_URL = `tel:${BUSINESS.phoneE164}`;

const PAGE_ROOM = `@media (max-width: 767.98px) { body { padding-bottom: calc(5rem + env(safe-area-inset-bottom)); } }`;

// Three equal buttons, icon above label, so "WhatsApp" and "Directions" fit on a 320px screen.
const BUTTON =
  'flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-xs font-semibold text-black transition-colors active:scale-[0.99]';

export default function MobileContactBar() {
  return (
    <>
      <style>{PAGE_ROOM}</style>
      <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
        <div className="border-t border-neutral-800 bg-black/85 px-3 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-3 shadow-[0_-6px_20px_rgba(0,0,0,0.6)] backdrop-blur">
          <div role="group" aria-label="Contact the studio" className="mx-auto flex max-w-7xl gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className={`${BUTTON} bg-[#25D366] hover:bg-[#1ebe5a]`}
            >
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M20.52 3.48A11.9 11.9 0 0 0 12.06 0C5.5 0 .18 5.32.18 11.88a11.7 11.7 0 0 0 1.53 5.82L0 24l6.46-1.67a11.8 11.8 0 0 0 5.6 1.43h.01c6.56 0 11.88-5.32 11.88-11.88 0-3.18-1.24-6.16-3.43-8.4Zm-8.46 18.9h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.2-3.83 1 1.02-3.73-.23-.38a9.9 9.9 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.03 2.9a9.87 9.87 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.92 9.92Zm5.47-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.93 1.17-.17.2-.34.22-.63.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.79-1.66-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.58-.9-2.17-.24-.58-.48-.5-.66-.5-.17 0-.37-.02-.57-.02-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.86 1.22 3.06c.15.2 2.1 3.2 5.08 4.38.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.43.25-.71.25-1.31.17-1.44-.08-.13-.27-.2-.57-.35Z" />
              </svg>
              <span>WhatsApp</span>
            </a>
            <a
              href={TEL_URL}
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
              className={`${BUTTON} bg-[#FFD700] hover:bg-[#FFC000]`}
            >
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M2 5a3 3 0 0 1 3-3h2a2 2 0 0 1 2 2v2a2 2 0 0 1-.586 1.414l-1 1A12.954 12.954 0 0 0 15.586 18l1-1A2 2 0 0 1 18 16h2a2 2 0 0 1 2 2v2a3 3 0 0 1-3 3h-1C8.82 23 1 15.18 1 6V5Z" />
              </svg>
              <span>Call</span>
            </a>
            <a
              href={MAP_LINKS.google}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Directions to the studio in Google Maps"
              className={`${BUTTON} bg-white hover:bg-neutral-200`}
            >
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
              <span>Directions</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
