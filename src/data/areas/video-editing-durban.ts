import type { AreaPage } from '@/data/area-pages';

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
    'Video editing for Durban and Umhlanga companies, event teams and creators from R1,950: upload the footage, we cut, grade and caption it. Run remotely from the Pretoria studio.',
  eyebrow: 'Durban & KwaZulu-Natal · remote from Pretoria',
  h1: 'Video Editing Services in Durban',
  lead:
    'WL CreationX edits video for companies, event teams and creators in Durban, Umhlanga and the surrounding metro: corporate communications, event highlights, operational and safety videos and social content. You upload the footage, we cut, grade and caption it, and you review online. The studio is in Pretoria, so Durban projects run remotely.',
  ctaLabel: 'Get a Durban editing quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Upload, review online' },
    { label: 'Edit-only from', value: 'R1,950' },
  ],
  introHeading: 'Video for a port, a coastline and a busy events calendar',
  intro: [
    'Durban\'s video work has its own character. There is a corporate community in Umhlanga and the city that wants polished messages and results films. There is a port and a logistics industry that needs clear operational and safety videos. There is a calendar of events, conferences and festivals that produce a great deal of footage and very little finished material, and a growing number of creators and small businesses filming for social platforms.',
    'We edit for all of these. A logistics company can send footage of a process and receive a safety video with on-screen steps. An event team can send a day of recordings and receive a highlights reel the following week. A business can turn a morning of filming into a month of vertical clips, with captions and subtitles.',
    'Everything is run from our Pretoria studio. Footage comes by file-transfer link, we send a private link back to each cut, and your comments are tied to exact moments in the film.',
  ],
  servicesHeading: 'Video services for Durban clients',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Edit-only and post production',
      priceId: 'video-edit-only',
      body:
        'You upload the footage and we cut and grade it. The quote depends on the length and amount of footage and is confirmed before we start.',
      href: '/video-editing-services-pretoria',
      linkLabel: 'Video editing services',
    },
    {
      title: 'Short-form social video edits',
      priceId: 'social-video-pack',
      body:
        'Four vertical videos of up to 60 seconds each, with captions, on-screen text, licensed music and exports for every platform.',
      href: '/pricing/social-media-pretoria',
      linkLabel: 'Social media pricing',
    },
    {
      title: 'Extra social cutdowns',
      priceId: 'video-extra-cutdowns',
      body:
        'Vertical 9:16 versions of a finished event or corporate film for Reels, TikTok and Shorts.',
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
    'All served remotely. The kinds of footage we expect from each part of the city.',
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
      body: 'We agree the purpose, length, platforms and deadline.',
    },
    {
      title: 'Upload the footage',
      body: 'Send the original files through a transfer link, with a note of what matters most.',
    },
    {
      title: 'Review online',
      body: 'A private link to the first cut, with comments tied to timecodes. Changes come from one consolidated list.',
    },
    {
      title: 'Final files',
      body: 'The finished video in the formats you need. Native project files are not included in the price and can be quoted separately.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Durban?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue, and nobody on our team is based in KwaZulu-Natal. Editing is done remotely, by email, phone and video call.',
    },
    {
      q: 'How much does video editing cost?',
      a: 'Edit-only and post production starts from R1,950, confirmed before we start. Four short vertical social videos are R4,850, extra cutdowns start at R1,150 and subtitles from R850.',
    },
    {
      q: 'Can you edit event footage quickly?',
      a: 'Tell us the deadline at the start and we confirm what is possible when we confirm the price.',
    },
    {
      q: 'Do you film in Durban as well?',
      a: 'Filming outside Pretoria is by arrangement, and travel is costed and agreed with you before anything is booked.',
    },
    {
      q: 'What formats do I receive?',
      a: 'The final video exported for the platforms you need. Native project files are not included in the price and can be quoted separately.',
    },
  ],
  closingHeading: 'Tell us about your video',
  closing:
    'Send the length and amount of footage, where it will be shown and your deadline. We will confirm a fixed quote and set up the upload.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing', label: 'How to prepare footage for editing' },
  ],
};

export default page;
