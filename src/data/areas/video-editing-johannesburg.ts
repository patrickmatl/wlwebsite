import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Video editing for Johannesburg, done REMOTELY at the Pretoria studio: footage
 * arrives by transfer link and cuts are reviewed online. In person only in
 * Pretoria and Centurion; anything on site in Johannesburg is by arrangement,
 * with travel costed and agreed first. Johannesburg copy only.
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
    'WL CreationX edits footage for companies, creators and event teams across Johannesburg and Sandton. Your team shoots it and uploads the files, and we cut and grade them into finished videos that you check online. Our studio is in Pretoria, so Johannesburg projects run remotely and nothing waits for a courier.',
  ctaLabel: 'Get a Johannesburg editing quote',
  quickFacts: [
    { label: 'Footage', value: 'Uploaded by transfer link' },
    { label: 'Reviews', value: 'Online, by timecode' },
    { label: 'Edit-only', value: rand('video-edit-only') },
  ],
  introHeading: 'Edits for a city that records everything',
  intro: [
    'Johannesburg records a lot of video: product launches in Sandton, results announcements, staff town halls, conference panels, podcasts and a large community of content creators. Some of it is recorded and then sits on a drive because nobody has time to turn it into something shareable.',
    'That is where an edit-only service helps. Your team films what it already films, and we turn it into a finished video: a three-minute summary of a conference, a set of vertical clips for your social channels, a town-hall highlights reel with subtitles so it works in open-plan offices where the sound is off.',
    'Everything is remote. Footage goes to us through a transfer link, we send a first cut as an online link, and you note your changes against exact timecodes. Johannesburg is close to Pretoria, but nothing about editing needs a meeting in person, and if one is useful it can be arranged by agreement, with travel costed and agreed first.',
  ],
  servicesHeading: 'What Johannesburg teams send us',
  servicesIntro:
    'From the price list, in the order most Johannesburg clients use them.',
  services: [
    {
      title: 'Editing your uploaded footage',
      priceId: 'video-edit-only',
      body:
        'Conference sessions, launch footage or a town hall: upload it and we cut and grade it. How long the video runs and how much footage there is decide the quote, which we confirm first.',
      href: '/video-editing-services-pretoria',
      linkLabel: 'Our Pretoria editing studio',
    },
    {
      title: 'Vertical social clips',
      priceId: 'social-video-pack',
      body:
        'For Braamfontein creators and agencies who need fresh short material every week, cut from footage they send.',
      href: '/pricing/social-media-pretoria',
      linkLabel: 'Social video pack',
    },
    {
      title: 'Subtitles for open-plan offices',
      priceId: 'video-subtitles',
      body:
        'English or Afrikaans, burned in or as an SRT file, so a Sandton town-hall video still makes sense on mute.',
      href: '/videography-services-pretoria',
      linkLabel: 'Subtitle pricing',
    },
    {
      title: 'Corporate video',
      priceId: 'corporate-video-starter',
      body:
        'If nothing has been filmed yet, the corporate video starter is a one-minute professionally shot film. Filming in Johannesburg is by arrangement, and travel is costed and agreed before we book.',
      href: '/pricing/corporate-video-pretoria',
      linkLabel: 'Corporate video pricing',
    },
  ],
  districtsHeading: 'Johannesburg footage by area',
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
  industriesHeading: 'Getting the most from the edit',
  industries: [
    {
      name: 'Conferences and town halls',
      body:
        'Record room audio separately if you can, because speaker sound makes or breaks the edit. Mark the sessions that count and say whether you want a highlights cut, the full sessions, or both.',
    },
    {
      name: 'Podcasts and creator content',
      body:
        'Consistency matters more than polish. Agree an intro and a lower-third style up front, and we apply them to the edit.',
    },
    {
      name: 'Corporate communications',
      body:
        'An executive message works best short, with the main point in the first sentence and title cards in your brand colours.',
    },
    {
      name: 'Safety and training videos',
      body:
        'Keep each video to a single task, put the steps on screen, and have the procedure owner sign off the script.',
    },
  ],
  localWork: [],
  processHeading: 'How a Johannesburg edit works',
  process: [
    {
      title: 'A call to set the brief',
      body: 'Purpose, running time, platforms and the date you need it by, settled on a call or by email.',
    },
    {
      title: 'Transfer link',
      body: 'Upload the original files rather than compressed copies, and flag the speakers or moments that matter.',
    },
    {
      title: 'Cut and comments',
      body: 'You watch the first cut online and send comments with timecodes, which we collect into one list.',
    },
    {
      title: 'Delivery',
      body: 'Exports for the screens and platforms in the brief.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Johannesburg?',
      a: 'No. Everything is edited at our one studio, in Pretoria on Bancor Avenue, and you work directly with the editor by email, phone and video call. A meeting in Johannesburg can be arranged if it is really needed, with travel costed and agreed first.',
    },
    {
      q: 'What does an edit cost?',
      a: `Edit-only work starts ${randInline('video-edit-only')} and the figure is confirmed before we begin. Extra cutdowns start ${randInline('video-extra-cutdowns')}, subtitles ${randInline('video-subtitles')}, and the pack of four short vertical videos costs ${rand('social-video-pack')}.`,
    },
    {
      q: 'Can you turn a full-day conference into something people will watch?',
      a: 'Yes. Send the session recordings with the programme, mark the speakers that matter, and tell us whether you want a short summary film, single talks cut down, or both.',
    },
    {
      q: 'Our results announcement has a fixed date. Can you work to it?',
      a: 'Give us the date at the briefing. The schedule is fixed once the 50% deposit books the job.',
    },
    {
      q: 'Can you match our brand style?',
      a: 'Yes. Send your logo and brand guidelines, and we apply your fonts, colours and title style to the edit.',
    },
  ],
  faqHeading: 'Johannesburg video editing questions',
  closingHeading: 'Send us the brief',
  closing:
    'Let us know what you recorded, roughly how much of it there is, where the video will run and the deadline. You get a fixed quote and an upload link.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing', label: 'Preparing footage before you upload' },
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing prices explained' },
  ],
};

export default page;
