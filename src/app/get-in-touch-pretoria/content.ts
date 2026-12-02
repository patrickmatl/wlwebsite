import { CLOSED_DAYS, CLOSED_DAYS_TEXT } from '@/components/studio-hours';
import { BUSINESS, FULL_ADDRESS, OPENING_HOURS_TEXT } from '@/data/business';
import { rand, REVISIONS_SENTENCE } from '@/data/faqs/catalogue';
import { clause } from '@/data/faqs/terms-clauses';
import type { FAQItem } from '@/data/faqs/types';
import type { FormOption, ServiceGroup } from './ContactForm';

/*
  The copy and the option lists for /get-in-touch-pretoria.

  Every fact on this page comes from three files and nowhere else:
   - src/data/business.ts: name, address, phone, email and the opening hours (the closed days
     are worked out from the same hours, in src/components/studio-hours.ts, not typed);
   - src/data/pricing.ts: the extra revision round and the standard inclusions;
   - src/data/terms.ts: the deposit, the balance and how long a quote stays valid.
  The answers read them through the same helpers the other FAQ modules use, so a change
  in one of those files changes this page with it.

  What the page does not say, because none of those files do: how long a project takes,
  when a reply arrives, payment methods or plans, after-hours support, NDAs, project
  management software, work for clients abroad, an hourly rate for changes, or a
  consultation. It does not say the studio HAS clients outside Pretoria either: the owner
  has not answered whether it does (OWNER-DECISIONS row 14), so remote work is worded as
  something you can do with us. Coverage follows hard rule 4: in person in the Pretoria
  metro (Centurion and Pretoria East count as Pretoria), remote everywhere else, on-site
  work elsewhere by arrangement with travel costed and agreed first, and never a travel
  figure. Visits are by arrangement (owner decision D13).

  The FAQ below is the only FAQ on the page: page.tsx hands this same array to
  FaqSection, which renders it and builds the FAQPage JSON-LD from it. The hero in page.tsx
  already says how a reply arrives (a quote, or questions), so the quote answer says what to
  send and how long a quote holds instead of saying it again.

  The budget ranges on the form are not here. They are the client's own choices, and the
  price scan in src/lib/__tests__/guards.test.ts names page.tsx for them.
*/

export const FAQS: FAQItem[] = [
  {
    question: 'What services do you offer?',
    answer:
      'We design logos, brand identities, company profiles, annual reports, packaging, print, signage, banners, invitations and CVs. We build websites and mobile apps, and we do SEO and digital marketing. We shoot photography and video, edit video, lay out books and edit manuscripts. Every service has its own page with published prices.',
  },
  {
    question: 'How do I get a quote?',
    answer: `Use the contact form, or call, WhatsApp or email us. The form asks for the service, your timeline and budget range, the project details and any reference links. When the scope is clear, we send a quotation. ${clause(1)}`,
  },
  {
    question: 'What is your payment process?',
    answer: clause(4),
  },
  {
    question: 'What are your opening hours?',
    answer: `Our hours are ${OPENING_HOURS_TEXT}.${CLOSED_DAYS_TEXT ? ` The studio is closed on ${CLOSED_DAYS_TEXT}.` : ''} Call or WhatsApp ${BUSINESS.phoneDisplay} during those hours, or email ${BUSINESS.email} at any time.`,
  },
  {
    question: 'Can I visit the studio?',
    answer: `Yes, by arrangement. Please arrange a time first, by phone, on WhatsApp or with the contact form. The studio is at ${FULL_ADDRESS}, and it is our only office.`,
  },
  {
    question: 'Can you work with clients outside Pretoria?',
    answer:
      'Yes. Outside Pretoria we work remotely, by video call, email and WhatsApp. Centurion and Pretoria East count as Pretoria. On-site work anywhere else is by arrangement, and we cost and agree the travel with you before anything is booked.',
  },
  {
    question: 'How many rounds of changes are included?',
    answer: `${REVISIONS_SENTENCE} Some packages list their own number of rounds, and the package shows it. A further round is quoted before we start it. The price list shows an additional revision round at ${rand('extra-revision')}.`,
  },
];

/**
 * The rows of the hours list, built from BUSINESS.openingHours: "Monday to Friday 08:00–17:00",
 * "Saturday 08:00–15:00", and "Closed" for every day the list does not cover (CLOSED_DAYS, which
 * studio-hours.ts works out from the same hours). Same 24-hour format as OPENING_HOURS_TEXT, so the
 * page shows the hours one way.
 */
export const HOURS_ROWS: { label: string; value: string }[] = [
  ...BUSINESS.openingHours.map((h) => ({
    label: h.days.length > 1 ? `${h.days[0]} to ${h.days[h.days.length - 1]}` : h.days[0],
    value: `${h.opens}–${h.closes}`,
  })),
  ...CLOSED_DAYS.map((day) => ({ label: day, value: 'Closed' })),
];

/*
  The services on the form: what the catalogue and the price pages sell, grouped the way the
  /pricing page groups them. The six values the form has always sent (Logo Design, Brand Identity,
  Website Design, Print Design, Packaging Design, Social Media Design) are all still on the list.
  The value is only written into the lead text and the CRM deal title, so nothing validates it
  against a list.

  The acknowledgement email puts the value into a sentence in lower case ("thanks for getting in
  touch about logo design"), so a value never starts with an acronym or a brand name, and it has
  to read as plain words in that sentence. The labels that would not (SEO, CV, Google Ads, ESG,
  PDFs and "Other") send a plain-words value instead. "Other" sends "Something else", so the
  sentence reads "about something else", the thread subject reads "Your enquiry with WL CreationX
  — Something else" and the CRM deal reads "Something else — <name>". The brand package sends a
  short value so the CRM deal title (the value, then the client's name) stays readable.
*/
const same = (name: string): FormOption => ({ value: name, label: name });

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    label: 'Branding and graphic design',
    services: [
      same('Logo Design'),
      same('Brand Identity'),
      same('Graphic Design'),
      same('Company Profile Design'),
      same('Social Media Design'),
      { value: 'Brand Package', label: 'Brand Package (Startup, Professional or Enterprise)' },
      same('Event Branding Design'),
    ],
  },
  {
    label: 'Print and packaging',
    services: [
      same('Print Design'),
      same('Packaging Design'),
      same('Signage and Vehicle Branding Design'),
      same('Banner Design'),
      same('Wedding and Event Invitation Design'),
      same('Corporate Gift and Merchandise Artwork'),
      { value: 'Resume and Curriculum Vitae Design', label: 'CV and Resume Design' },
      same('Book Layout and Typesetting'),
    ],
  },
  {
    label: 'Reports, presentations and publications',
    services: [
      same('Annual Report Design'),
      { value: 'Sustainability Report Design', label: 'Sustainability and ESG Report Design' },
      same('Investor Relations Material Design'),
      same('Presentation Design'),
      { value: 'Infographic Design', label: 'Infographics and Data Visualisation' },
      { value: 'Digital Publication Design', label: 'Interactive PDFs and Digital Publications' },
      same('Internal Communications Design'),
    ],
  },
  {
    label: 'Websites and apps',
    services: [
      same('Website Design'),
      same('E-commerce Website'),
      same('Website Maintenance'),
      same('Mobile App Development'),
      same('Custom Development'),
    ],
  },
  {
    label: 'Digital marketing',
    services: [
      { value: 'Search Engine Optimisation', label: 'SEO (Search Engine Optimisation)' },
      { value: 'Online Advertising', label: 'Google Ads' },
      same('Email Marketing'),
      same('Content Marketing'),
      same('Digital Marketing'),
    ],
  },
  {
    label: 'Writing and editing',
    services: [
      same('Copywriting'),
      same('Copy Editing and Proofreading'),
      same('Manuscript Editing and Proofreading'),
      same('Transcription'),
    ],
  },
  {
    label: 'Photography and video',
    services: [same('Photography'), same('Videography'), same('Video Editing')],
  },
  { label: 'Something else', services: [{ value: 'Something else', label: 'Other' }] },
];

/*
  "How did you hear about us?" The value is written into the lead text as
  "Heard about us via: <value>" and nowhere else, so a new option needs no other change.
  The values follow the form's existing style, short lower-case words.
*/
export const HEARD_VIA_OPTIONS: FormOption[] = [
  { value: 'google', label: 'Google Search' },
  { value: 'google-maps', label: 'Google Maps or Business Profile' },
  { value: 'ai-assistant', label: 'ChatGPT or another AI assistant' },
  { value: 'directory', label: 'Directory or listing site' },
  { value: 'social', label: 'Social Media' },
  { value: 'whatsapp', label: 'WhatsApp message' },
  { value: 'referral', label: 'Referral' },
  { value: 'portfolio', label: 'Your Portfolio' },
  { value: 'event', label: 'Event/Exhibition' },
  { value: 'other', label: 'Other' },
];
