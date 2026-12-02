import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Video editing, Durban. Served REMOTELY from the Pretoria studio: the footage
 * travels online. No office, staff or routine visits in KwaZulu-Natal. Do not
 * copy this entry for another city.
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
    'WL CreationX edits video for companies, event teams and creators in Durban, Umhlanga and the surrounding metro: corporate communications, event highlights, operational and safety videos and social content. You upload the footage, we cut and grade it, and you review online. The studio is in Pretoria, so Durban projects run remotely.',
  ctaLabel: 'Get a Durban editing quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Upload, review online' },
    { label: 'Edit-only', value: rand('video-edit-only') },
  ],
  introHeading: 'Video for a port, a coastline and a busy events calendar',
  intro: [
    'Durban\'s video work has its own character. There is a corporate community in Umhlanga and the city that wants polished messages and results films. There is a port and a logistics industry that needs clear operational and safety videos. There is a calendar of events, conferences and festivals that produce a great deal of footage and very little finished material, and a growing number of creators and small businesses filming for social platforms.',
    'We edit for all of these. A logistics company can send footage of a process and receive a safety video with on-screen steps. An event team can send a day of recordings and receive a highlights reel. A business can turn a morning of filming into a set of vertical clips for its social channels.',
    'Everything is run from our Pretoria studio. Footage comes by file-transfer link, we send a link back to each cut, and you note your changes against exact moments in the film.',
  ],
  servicesHeading: 'Video services for Durban clients',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Edit-only and post production',
      priceId: 'video-edit-only',
      body:
        'Send the footage and we cut and grade it. The quote depends on how long it is and how much there is, and we confirm it before we start.',
      href: '/video-editing-services-pretoria',
      linkLabel: 'Video editing services',
    },
    {
      title: 'Short-form social video edits',
      priceId: 'social-video-pack',
      body:
        'A pack of four vertical videos of up to 60 seconds each, with captions, on-screen text and licensed music, exported for every platform.',
      href: '/pricing/social-media-pretoria',
      linkLabel: 'Social media pricing',
    },
    {
      title: 'Extra social cutdowns',
      priceId: 'video-extra-cutdowns',
      body:
        'Vertical 9:16 versions of a finished event or corporate film, cut for Reels and TikTok.',
      href: '/videography-services-pretoria',
      linkLabel: 'Videography services',
    },
    {
      title: 'Subtitles',
      priceId: 'video-subtitles',
      body:
        'Burned-in or SRT subtitles in English and Afrikaans, so a video works in a noisy hall or an open-plan office.',
      href: '/videography-services-pretoria',
      linkLabel: 'Videography services',
    },
  ],
  districtsHeading: 'Where Durban\'s video comes from',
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
  industriesHeading: 'Advice for Durban\'s video types',
  industries: [
    {
      name: 'Port, logistics and manufacturing',
      body:
        'Safety and process videos work best when each one covers a single task. Film the steps in order, add on-screen text for each one, and agree the script with the person who owns the procedure.',
    },
    {
      name: 'Events and festivals',
      body:
        'Give us the programme and the moments that matter, and agree whether you want a short highlights reel, a longer record, or both. Clean audio from the stage makes a large difference.',
    },
    {
      name: 'Corporate communications',
      body:
        'Keep messages short. Lead with the point, add subtitles and use your brand fonts and colours on the title cards.',
    },
    {
      name: 'Tourism and hospitality',
      body:
        'Show the guest\'s experience, keep clips short and end with how to book. Vertical cutdowns reach people on their phones.',
    },
  ],
  localWork: [],
  processHeading: 'How a Durban video project runs',
  process: [
    {
      title: 'Brief by call or email',
      body: 'We agree the purpose, length and platforms, and note your deadline.',
    },
    {
      title: 'Upload the footage',
      body: 'Send the original files through a transfer link and list the moments that matter.',
    },
    {
      title: 'Review online',
      body: 'We send the first cut as a link. Your changes, noted against timecodes, go into one consolidated list.',
    },
    {
      title: 'Final files',
      body: 'We export the finished video for the platforms you will use.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Durban?',
      a: 'No. We have one studio, on Bancor Avenue in Pretoria, and nobody on our team is based in KwaZulu-Natal. Editing is done remotely, by email, phone and video call.',
    },
    {
      q: 'How much does video editing cost?',
      a: `Edit-only and post production starts ${randInline('video-edit-only')} and is confirmed before we start. The social pack of four short vertical videos is ${rand('social-video-pack')}, and extra cutdowns start ${randInline('video-extra-cutdowns')}.`,
    },
    {
      q: 'Can you edit event footage to a deadline?',
      a: 'Tell us the date when you brief us. The schedule is confirmed once the 50% deposit books the job.',
    },
    {
      q: 'Do you film in Durban as well?',
      a: 'Only by arrangement. Filming outside Pretoria is booked once travel has been costed and agreed with you.',
    },
    {
      q: 'What formats do I receive?',
      a: 'The final video exported for the platforms you need.',
    },
  ],
  faqHeading: 'Questions about video editing in Durban',
  closingHeading: 'Tell us about your video',
  closing:
    'Tell us what the footage covers, how long the finished video should be and your deadline. We will confirm a fixed quote and send an upload link.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing', label: 'How to prepare footage for editing' },
  ],
};

export default page;
