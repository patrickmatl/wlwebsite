import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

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
    `Johannesburg video editing ${randInline('video-edit-only')}: send your conference, town-hall or launch footage through a transfer link and review each cut online.`,
  eyebrow: 'Johannesburg · remote from Pretoria',
  h1: 'Video Editing Services in Johannesburg',
  lead:
    'WL CreationX edits video for companies, creators and event teams in Johannesburg, Sandton and the surrounding metro. You upload the footage, we cut and grade it, and you review each version online. The studio is in Pretoria, so Johannesburg projects run remotely: nobody needs to travel and nothing waits for a courier.',
  ctaLabel: 'Get a Johannesburg editing quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Upload, review online' },
    { label: 'Edit-only', value: rand('video-edit-only') },
  ],
  introHeading: 'Edits for a city that records everything',
  intro: [
    'Johannesburg records a lot of video: product launches in Sandton, results announcements, staff town halls, conference panels, podcasts and a large community of content creators. Some of it is recorded and then sits on a drive because nobody has time to turn it into something shareable.',
    'That is where an edit-only service helps. Your team films what it already films, and we turn it into a finished video: a three-minute summary of a conference, a set of vertical clips for your social channels, a town-hall highlights reel with subtitles so it works in open-plan offices where the sound is off.',
    'Everything is remote. Footage goes to us through a transfer link, we send a first cut as an online link, and you note your changes against exact timecodes. Johannesburg is close to Pretoria, but nothing about editing needs a meeting in person, and if one is useful it can be arranged by agreement, with travel costed and agreed first.',
  ],
  servicesHeading: 'Video services for Johannesburg clients',
  servicesIntro:
    'From the price list, in the order most Johannesburg clients use them.',
  services: [
    {
      title: 'Edit-only and post production',
      priceId: 'video-edit-only',
      body:
        'You upload the footage and we cut and grade it. The quote follows the length and the amount of footage and is confirmed before work starts.',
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
    'Conferences, town halls and launches produce long recordings that have to be cut down.',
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
        'Consistency matters more than polish. Agree an intro and a lower-third style up front, and we apply them to the edit.',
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
      body: 'We send a link to the first cut. You note your changes against timecodes, and we work from one consolidated list.',
    },
    {
      title: 'Final files',
      body: 'We deliver the video in the formats you need.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. You deal directly with the editor by email, phone and video call. If an in-person meeting is needed, it can be arranged by agreement, with travel costed and agreed with you first.',
    },
    {
      q: 'How much does video editing cost?',
      a: `Edit-only and post production starts ${randInline('video-edit-only')}, confirmed before we start. Four short vertical social videos are ${rand('social-video-pack')}, extra cutdowns start ${randInline('video-extra-cutdowns')} and subtitles ${randInline('video-subtitles')}.`,
    },
    {
      q: 'How do I send large video files?',
      a: 'Through a file-transfer link. We tell you what to use when we agree the project.',
    },
    {
      q: 'Can you work to a tight deadline?',
      a: 'Tell us the deadline at the start. The schedule is confirmed when the 50% deposit books the job.',
    },
    {
      q: 'Can you match our brand style?',
      a: 'Yes. Send your logo and brand guidelines, and we apply your fonts, colours and title style to the edit.',
    },
  ],
  faqHeading: 'Questions about video editing in Johannesburg',
  closingHeading: 'Tell us about your video',
  closing:
    'Send the length and amount of footage, where it will be shown and your deadline. We will confirm a fixed quote and set up the upload.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing', label: 'How to prepare footage for editing' },
  ],
};

export default page;
