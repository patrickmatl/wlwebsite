import type { AreaPage } from '@/data/area-pages';

/**
 * Video editing, Johannesburg. Served REMOTELY from the Pretoria studio: the
 * footage travels online. In person only in Pretoria and Centurion; elsewhere
 * on-site by arrangement with travel costed and agreed first. Do not copy this
 * entry for another city.
 */
const page: AreaPage = {
  kind: 'video-editing',
  coverage: 'remote',
  province: 'Gauteng',
  slug: 'video-editing-johannesburg',
  placeName: 'Johannesburg',
  linkLabel: 'Video editing services in Johannesburg',
  metaTitle: 'Video Editing Services Johannesburg | WL CreationX',
  metaDescription:
    'Video editing for Johannesburg and Sandton companies, creators and event teams from R1,950: you upload the footage, we cut, grade and caption it. Run remotely from Pretoria.',
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Video Editing Services in Johannesburg',
  lead:
    'WL CreationX edits video for companies, creators and event teams in Johannesburg, Sandton and the surrounding metro. You upload the footage, we cut, grade and caption it, and you review each version online. The studio is in Pretoria, so Johannesburg projects run remotely, with no travel and no waiting for a courier.',
  ctaLabel: 'Get a Johannesburg editing quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Upload, review online' },
    { label: 'Edit-only from', value: 'R1,950' },
  ],
  introHeading: 'Fast turnarounds for a city that records everything',
  intro: [
    'Johannesburg produces more video than almost anywhere in the country: product launches in Sandton, results announcements, staff town halls, conference panels, podcasts and a very large community of content creators. Much of it is recorded and then sits on a drive because nobody has time to turn it into something shareable.',
    'That is where an edit-only service helps. Your team films what it already films, and we turn it into a finished video: a three-minute summary of a conference, a set of vertical clips for the following week, a town-hall highlights reel with subtitles so it works in open-plan offices where the sound is off.',
    'Everything is remote. Footage goes to us through a transfer link, we send a first cut as a private online link, and you comment against exact timecodes. Johannesburg is close to Pretoria, but nothing about editing needs a meeting in person, and if one is useful it can be arranged by agreement, with travel costed and agreed first.',
  ],
  servicesHeading: 'Video services for Johannesburg clients',
  servicesIntro:
    'From the price list, in the order most Johannesburg clients use them.',
  services: [
    {
      title: 'Edit-only and post production',
      priceId: 'video-edit-only',
      body:
        'You upload the footage and we cut and grade it. The quote depends on the length and the amount of footage, and is confirmed before we start.',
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
      title: 'Subtitles',
      priceId: 'video-subtitles',
      body:
        'Burned-in or SRT subtitles in English and Afrikaans, for internal films and public ones.',
      href: '/videography-services-pretoria',
      linkLabel: 'Videography services',
    },
    {
      title: 'Corporate video',
      priceId: 'corporate-video-starter',
      body:
        'If you need the film shot as well, our corporate video starter is a one-minute professionally filmed video. Outside Pretoria, filming is by arrangement, with travel costed and agreed before booking.',
      href: '/pricing/corporate-video-pretoria',
      linkLabel: 'Corporate video pricing',
    },
  ],
  districtsHeading: 'Where Johannesburg\'s video comes from',
  districtsIntro:
    'All served remotely. The kinds of footage we expect from each part of the city.',
  districts: [
    {
      name: 'Sandton and Rosebank',
      note: 'Executive messages, results announcements, product launches and conference sessions that need a polished, concise edit.',
    },
    {
      name: 'Braamfontein and the creative precinct',
      note: 'Content creators, agencies and campaign teams producing a lot of short material for social platforms.',
    },
    {
      name: 'Randburg and Fourways',
      note: 'Small and medium business owners with recorded demos, testimonials and training clips.',
    },
    {
      name: 'The East Rand and Midrand',
      note: 'Industrial and logistics companies with safety videos, process records and site walk-throughs.',
    },
  ],
  industriesHeading: 'Advice for Johannesburg\'s video types',
  industries: [
    {
      name: 'Conferences and town halls',
      body:
        'Record the room audio separately if you can, because speaker audio makes or breaks the edit. Tell us the moments that matter, and decide whether you need a short highlight reel, a full record, or both.',
    },
    {
      name: 'Podcasts and creator content',
      body:
        'Consistency matters more than polish. Agree an intro, a lower-third style and a caption look, and we apply it to every episode and every clip.',
    },
    {
      name: 'Corporate communications',
      body:
        'Keep it short. Lead with the point, add subtitles, and use the same title cards and colours as the rest of your brand material.',
    },
    {
      name: 'Safety and training videos',
      body:
        'One video, one task. Add on-screen text for the steps, and agree the script with the person who owns the procedure.',
    },
  ],
  localWork: [],
  processHeading: 'How a Johannesburg video project runs',
  process: [
    {
      title: 'Brief by call or email',
      body: 'We agree the purpose, length, platforms and deadline.',
    },
    {
      title: 'Upload the footage',
      body: 'Send the original files through a transfer link, with a short note of what matters.',
    },
    {
      title: 'Review online',
      body: 'We send a private link to the first cut. You comment against timecodes, and changes come from one consolidated list.',
    },
    {
      title: 'Final files',
      body: 'We deliver the video in the formats you need. Native project files are not included in the price and can be quoted separately.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. You deal directly with the editor by email, phone and video call. If an in-person meeting is needed, it can be arranged by agreement, with travel costed and agreed with you first.',
    },
    {
      q: 'How much does video editing cost?',
      a: 'Edit-only and post production starts from R1,950, confirmed before we start. Four short vertical social videos are R4,850, extra cutdowns start at R1,150 and subtitles from R850.',
    },
    {
      q: 'How do I send large video files?',
      a: 'Through a file-transfer link. We tell you what to use when we agree the project.',
    },
    {
      q: 'Can you work to a tight deadline?',
      a: 'Tell us the deadline at the start. We confirm what is possible when we confirm the price.',
    },
    {
      q: 'Can you match our brand style?',
      a: 'Yes. Send your logo and brand guidelines, and we apply your fonts, colours and title style to the edit.',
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
