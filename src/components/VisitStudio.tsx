import FindUs from '@/components/FindUs';

/**
 * The "Visit the studio" block: FindUs (address, hours, visits by arrangement, phone,
 * WhatsApp, directions and the map) under its own heading, plus one paragraph for
 * people who are not in Pretoria.
 *
 * Only facts the site already publishes are used here. There is nothing about
 * parking, an entrance, a floor, drive times or landmarks, because the owner has not
 * supplied them. Visits are by arrangement (owner decision D13), and FindUs says so.
 * This is not a page of its own: a standalone visit page would be thin until the owner
 * supplies about 300 words of real facts.
 *
 * Two variants:
 *  - "full" (the default) is for the contact page: the map frame is in the page and
 *    the paragraph for visitors from outside Pretoria is shown.
 *  - "compact" is for pages that sell something (the About page, the website, logo and
 *    packaging pages): the map is a card with a button, and Google's frame loads only
 *    when the visitor asks for it, so the embed never costs the page its load time.
 *
 * The paragraph for visitors from elsewhere says remote work is on offer ("you can work with us"),
 * not that the studio has clients across the country: the owner has not said whether it does
 * (OWNER-DECISIONS row 14), and the About page uses the same offer wording.
 *
 * Server component: it holds no state. FindUs is a server component too; the only client code in
 * the block is the "Show the map" button in MapOnDemand.tsx.
 */
export type VisitStudioProps = {
  variant?: 'full' | 'compact';
};

export default function VisitStudio({ variant = 'full' }: VisitStudioProps) {
  const compact = variant === 'compact';

  return (
    <FindUs heading="Visit the studio" mapLoad={compact ? 'click' : 'lazy'}>
      {compact ? null : (
        <p>
          <span className="block font-semibold text-white">Not in Pretoria?</span>
          <span className="block">
            If you are elsewhere in South Africa, you can work with us by video call, email and WhatsApp. Centurion
            and Pretoria East count as Pretoria. On-site work anywhere else is by arrangement, and we cost and agree
            the travel with you first.
          </span>
        </p>
      )}
    </FindUs>
  );
}
