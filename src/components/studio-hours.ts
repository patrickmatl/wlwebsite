import { BUSINESS, OPENING_HOURS_TEXT } from '@/data/business';

/*
  Which days the studio is closed, worked out from BUSINESS.openingHours (src/data/business.ts,
  the one place the hours are written). A day that business.ts gives no opening hours is a closed
  day, so if Sunday ever gains hours, every "Closed on Sundays" line that reads this file changes
  with it instead of staying wrong.

  Read by FindUs.tsx and by the contact page (get-in-touch-pretoria/content.ts). If business.ts
  later exports the same text next to OPENING_HOURS_TEXT, delete this file and import it from there.
*/

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

/** The days of the week that no entry in `openingHours` covers, in week order. */
export function closedDaysOf(openingHours: readonly { days: readonly string[] }[]): string[] {
  return WEEK.filter((day) => !openingHours.some((hours) => hours.days.includes(day)));
}

/** "Sundays", "Saturdays and Sundays", or an empty string when no day is closed. */
export function closedDaysText(closedDays: readonly string[]): string {
  const plural = closedDays.map((day) => `${day}s`);
  return plural.length > 1 ? `${plural.slice(0, -1).join(', ')} and ${plural[plural.length - 1]}` : (plural[0] ?? '');
}

/** The days the studio is closed, from the opening hours in business.ts. */
export const CLOSED_DAYS: readonly string[] = closedDaysOf(BUSINESS.openingHours);

/** "Sundays". Empty if the studio opens every day. */
export const CLOSED_DAYS_TEXT = closedDaysText(CLOSED_DAYS);

/** "Mon–Fri 08:00–17:00, Sat 08:00–15:00. Closed on Sundays." The hours line the studio blocks print. */
export const HOURS_LINE = `${OPENING_HOURS_TEXT}.${CLOSED_DAYS_TEXT ? ` Closed on ${CLOSED_DAYS_TEXT}.` : ''}`;
