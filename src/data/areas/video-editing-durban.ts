import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Video editing for Durban and KwaZulu-Natal, run REMOTELY from Pretoria: files
 * come in by transfer link and each cut goes back as a link. No office, staff
 * or routine visits in the province; any filming there is by arrangement with
 * travel agreed first. Durban copy only.
 */
const page: AreaPage = {
  kind: 'video-editing',
  coverage: 'remote',
  province: 'KwaZulu-Natal',
  slug: 'video-editing-durban',
  placeName: 'Durban',
  linkLabel: 'Video editing services in Durban',
  metaTitle: 'Video Editing Services Durban | WL CreationX',
  metaDescription:
    `Video editing for Durban and Umhlanga ${randInline('video-edit-only')}: port safety videos, event highlights and corporate messages cut from footage you upload.`,
  eyebrow: 'Durban & KwaZulu-Natal · remote from Pretoria',
  h1: 'Video Editing Services in Durban',
  lead:
    'WL CreationX edits video for companies, event teams and creators in Durban, Umhlanga and the wider metro: corporate messages, event highlights, port and safety videos, and social clips. Footage reaches our Pretoria studio by transfer link, and every cut comes back as a link for your comments, so Durban projects are remote from start to finish.',
  ctaLabel: 'Get a Durban editing quote',
  quickFacts: [
    { label: 'Studio location', value: 'Pretoria' },
    { label: 'Footage in', value: 'File-transfer link' },
    { label: 'Edits', value: rand('video-edit-only') },
  ],
  introHeading: 'Video for a port, a coastline and a busy events calendar',
  intro: [
    'Durban\'s video work has its own character. There is a corporate community in Umhlanga and the city that wants polished messages and results films. There is a port and a logistics industry that needs clear operational and safety videos. There is a calendar of events, conferences and festivals that produce a great deal of footage and very little finished material, and a growing number of creators and small businesses filming for social platforms.',
    'We edit for all of these. A logistics company can send footage of a process and receive a safety video with on-screen steps. An event team can send a day of recordings and receive a highlights reel. A business can turn a morning of filming into a set of vertical clips for its social channels.',
    'All of it is handled from our Pretoria studio. You upload the footage, each cut comes back as a link, and your comments come back pinned to timecodes.',
  ],
  servicesHeading: 'Edits for Durban teams',
  servicesIntro:
    'Prices as listed in our catalogue.',
  services: [
    {
      title: 'Edit-only service',
      priceId: 'video-edit-only',
      body:
        'Process footage from the port, a day of conference recordings or interviews filmed in Umhlanga: we cut and grade it. Length and volume set the quote, which is confirmed first.',
      href: '/video-editing-services-pretoria',
      linkLabel: 'About our editing service',
    },
    {
      title: 'Social clips pack',
      priceId: 'social-video-pack',
      body:
        'For beachfront venues and festival organisers who want short vertical posts made from footage they already have.',
      href: '/pricing/social-media-pretoria',
      linkLabel: 'Social clips pricing',
    },
    {
      title: 'Cutdowns from a finished film',
      priceId: 'video-extra-cutdowns',
      body:
        'Turn an event or corporate film you already have into vertical versions for Reels and TikTok.',
      href: '/videography-services-pretoria',
      linkLabel: 'Cutdown pricing',
    },
    {
      title: 'Subtitles for loud rooms',
      priceId: 'video-subtitles',
      body:
        'English or Afrikaans, burned in or as an SRT file, so a safety briefing or results film still works in a noisy hall.',
      href: '/videography-services-pretoria',
      linkLabel: 'Subtitle pricing',
    },
  ],
  districtsHeading: 'What Durban teams film',
  districtsIntro:
    'Port safety videos, event highlights and corporate messages each need a different cut.',
  districts: [
    {
      name: 'Umhlanga and La Lucia',
      note: 'Corporate teams, professional firms and property groups with executive messages, results films and brand videos.',
    },
    {
      name: 'The port precinct and Maydon Wharf',
      note: 'Logistics and port-services companies with operational footage, safety instructions and site records.',
    },
    {
      name: 'The beachfront and city centre',
      note: 'Events, festivals, tourism and hospitality businesses with a lot of footage and limited time to edit it.',
    },
    {
      name: 'Westville, Pinetown and the inland industrial areas',
      note: 'Manufacturers and engineering firms with training videos and process walk-throughs.',
    },
  ],
  industriesHeading: 'Notes for Durban video types',
  industries: [
    {
      name: 'Port, logistics and manufacturing',
      body:
        'Safety and process videos work best when each one covers a single task. Film the steps in order, add on-screen text for each one, and agree the script with the person who owns the procedure.',
    },
    {
      name: 'Events and festivals',
      body:
        'Send the festival or conference programme with the moments you care about, and choose between a short highlights reel and a longer record. Clean stage audio makes a large difference.',
    },
    {
      name: 'Corporate communications',
      body:
        'Keep messages short. Lead with the point, add subtitles and use your brand fonts and colours on the title cards.',
    },
    {
      name: 'Tourism and hospitality',
      body:
        'Show what a guest does on the day, keep each clip brief and close with the booking details. Vertical versions suit people scrolling on a phone.',
    },
  ],
  localWork: [],
  processHeading: 'How a Durban edit runs',
  process: [
    {
      title: 'Brief',
      body: 'On a call or by email we settle what the video is for, its length, the platforms and the deadline.',
    },
    {
      title: 'Footage upload',
      body: 'Originals go through a transfer link, with a list of the moments that must stay in.',
    },
    {
      title: 'Online review',
      body: 'The first cut arrives as a link, and your timecoded comments are gathered into one list before we change anything.',
    },
    {
      title: 'Export',
      body: 'The finished video, exported for the platforms you will use.',
    },
  ],
  faqs: [
    {
      q: 'What do edits cost?',
      a: `Edits from your footage start ${randInline('video-edit-only')}, confirmed before work begins. Four short vertical social videos come as a pack at ${rand('social-video-pack')}, and cutdowns of a finished film start ${randInline('video-extra-cutdowns')}.`,
    },
    {
      q: 'Can you turn port or plant footage into a safety video?',
      a: 'Yes, if the steps were filmed in order. We cut one video per task and put each step on screen as text. The person who owns the procedure should approve the script and the wording.',
    },
    {
      q: 'Our festival left us with hours of footage. Where do we start?',
      a: 'Upload all of it with the programme, and tell us whether you want a short highlights reel, a longer record or both. Clean audio from the stage helps most.',
    },
    {
      q: 'Do you have an office in Durban?',
      a: 'No. Our only studio is in Pretoria, on Bancor Avenue, and nobody on the team is based in KwaZulu-Natal. Durban editing is done remotely, by email, phone and video call.',
    },
    {
      q: 'Do you film in Durban as well?',
      a: 'Only by arrangement. We book filming outside Pretoria once the travel cost has been agreed with you.',
    },
  ],
  faqHeading: 'Durban video editing questions',
  closingHeading: 'Send the footage details',
  closing:
    'Describe the footage, the length you have in mind and the deadline. A fixed quote and an upload link follow.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing', label: 'What to send your editor' },
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing costs in South Africa' },
  ],
};

export default page;
