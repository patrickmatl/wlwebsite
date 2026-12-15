import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand, randInline } from '@/data/faqs/catalogue';

/** Clip count of the social pack, read from its catalogue line so the copy cannot drift. */
const SOCIAL_VIDEOS = includedFigure('social-video-pack', /^(\d+) vertical videos/i);

/**
 * Video editing and post production, Pretoria: in person at the studio, 194
 * Bancor Avenue, Waterkloof Glen; remote for anyone further away. All prices
 * go through the rand helpers (video-edit-only, social-video-pack,
 * video-extra-cutdowns, video-subtitles, logo-sting, video-script-storyboard).
 * Edit-only means the client supplies the footage and we cut and grade it, so a
 * base edit promises no captions or sound finishing, and there is no
 * project-file wording (D2). Pretoria copy only: other cities have their own.
 */
const page: AreaPage = {
  kind: 'video-editing',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'video-editing-services-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'Video editing services in Pretoria',
  metaTitle: 'Video Editing Services Pretoria | WL CreationX',
  metaDescription:
    `Video editing in Pretoria ${randInline('video-edit-only')}: you supply the footage and we cut and grade it. Also social video edits, subtitles and animated logo stings.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Video Editing Services in Pretoria',
  lead:
    'WL CreationX edits video from the studio at 194 Bancor Avenue in Waterkloof Glen, Pretoria: you supply the footage and we cut and grade it, whether that is one corporate film, a set of social clips or an event highlights reel. Clients in Pretoria and Centurion can arrange to review a cut with us at the studio, and everyone else reviews cuts online.',
  ctaLabel: 'Get a video editing quote',
  quickFacts: [
    { label: 'Edit-only', value: rand('video-edit-only') },
    { label: 'Social edits', value: `${SOCIAL_VIDEOS} vertical videos, ${rand('social-video-pack')}` },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'The edit is where the film is made',
  intro: [
    'Most of the quality of a video is decided at the edit. The same footage can feel slow and confused or sharp and clear, depending on what is kept, what is cut, how the sound is handled and how the picture is graded. Plenty of good footage never becomes a film: clips shot on a phone or a camera and left on a drive, or an event recorded by three people that nobody has had time to cut.',
    'Our edit-only service is for exactly that: you supply the footage, and we cut and grade it. We also edit short vertical videos for social media, add subtitles in English and Afrikaans, animate logos for intros and outros, and cut extra versions of a finished film for different platforms.',
    'The studio is in Pretoria, so clients in Pretoria and Centurion can arrange to come in, watch a cut with us and decide on changes there and then. Clients elsewhere review each version online, and feedback is most precise when it names the timecode.',
  ],
  servicesHeading: 'Editing at the Waterkloof Glen studio',
  servicesIntro:
    'Catalogue prices. The edit itself is confirmed in a fixed quote before we start.',
  services: [
    {
      title: 'Edit-only post production',
      priceId: 'video-edit-only',
      body:
        'For Menlyn corporate teams and Centurion event companies with footage already shot: bring it on a drive or send a link, and we cut and grade it. The running time and the volume of footage set the quote.',
      href: '/videography-services-pretoria',
      linkLabel: 'Videography services',
    },
    {
      title: 'Social video pack',
      priceId: 'social-video-pack',
      body:
        `For creators and small businesses in Brooklyn and Lynnwood who film every week: ${SOCIAL_VIDEOS} vertical clips cut from your own footage and sized for each platform.`,
      href: '/pricing/social-media-pretoria',
      linkLabel: 'Social media pricing',
    },
    {
      title: 'Extra vertical cutdowns',
      priceId: 'video-extra-cutdowns',
      body:
        'Already have a finished film? We recut it in 9:16 for Reels and TikTok instead of cropping the wide version.',
      href: '/videography-services-pretoria',
      linkLabel: 'Cutdown prices',
    },
    {
      title: 'English and Afrikaans subtitles',
      priceId: 'video-subtitles',
      body:
        'Useful for Arcadia public bodies and associations whose awareness videos are often watched on mute: burned into the picture or supplied as an SRT file.',
      href: '/videography-services-pretoria',
      linkLabel: 'Subtitle prices',
    },
    {
      title: 'Animated logo sting',
      priceId: 'logo-sting',
      body:
        'A short animated opener or closer for a Hatfield lecture series, a podcast or a company channel, with a transparent-background version that other editors can drop in.',
      href: '/pricing/corporate-video-pretoria',
      linkLabel: 'Logo sting price',
    },
    {
      title: 'Scripts and explainers',
      priceId: 'video-script-storyboard',
      body:
        'If you need the film written first, we develop the concept, script and shot-by-shot storyboard. Animated explainers are scoped on a call.',
      href: '/pricing/corporate-video-pretoria',
      linkLabel: 'Scriptwriting and storyboard price',
    },
  ],
  districtsHeading: 'Video editing needs across Pretoria',
  districtsIntro:
    'Footage arrives in different shapes: interviews, lectures, launches and regular social filming.',
  districts: [
    {
      name: 'Menlyn and Pretoria East',
      note: 'Corporate teams with interview recordings, product demos and internal communications that need cutting into short, usable films.',
    },
    {
      name: 'Hatfield and the university area',
      note: 'Lecture recordings, conference sessions and student society events that need trimming and a clean intro.',
    },
    {
      name: 'Centurion',
      note: 'Business owners and event companies with footage from launches, site visits and training days.',
    },
    {
      name: 'Arcadia and the government precinct',
      note: 'Public bodies and associations producing awareness videos, speeches and event records with subtitles.',
    },
    {
      name: 'Brooklyn, Waterkloof and Lynnwood',
      note: 'Content creators, podcasters and small businesses who film regularly and want a consistent look.',
    },
  ],
  industriesHeading: 'Advice for different kinds of video',
  industries: [
    {
      name: 'Corporate and interview films',
      body:
        'Decide the one message before you cut. Keep the interview answers that carry it, cover edits with relevant footage, and keep the film as short as the message allows. Subtitles make it work in meetings where the sound is off.',
    },
    {
      name: 'Social media content',
      body:
        'Lead with the strongest second, because viewers decide quickly. Add captions, keep text inside the safe area for each platform and cut vertical versions on purpose, not by cropping a horizontal film.',
    },
    {
      name: 'Events and highlights',
      body:
        'Give us the programme and a list of moments that matter. A short highlights reel and a longer record are different films, so tell us which you need or whether you need both.',
    },
    {
      name: 'Training and explainer videos',
      body:
        'Structure carries them. Agree a script or outline, keep each video to one task, and add on-screen text for the steps. See our guide to what to send before an edit.',
    },
  ],
  localWork: [],
  processHeading: 'How an edit runs at the studio',
  process: [
    {
      title: 'Brief at the studio or by email',
      body: 'Tell us who the video is for, where it will play and how long it should be. Drop the footage at Bancor Avenue on a drive, by arrangement, or send a transfer link.',
    },
    {
      title: 'Watch the first cut together',
      body: 'Pretoria and Centurion clients can sit in at the studio for the first cut and settle changes in the room. If you cannot come in, you get a link and note changes by timecode.',
    },
    {
      title: 'Revisions, then the grade',
      body: 'Your changes go into one list and are made together. The colour grade follows once the cut is agreed.',
    },
    {
      title: 'Exports',
      body: 'Final files for each platform named in the brief, with subtitles or a logo sting if those are part of the job. Both are available as add-ons.',
    },
  ],
  faqs: [
    {
      q: 'How much does video editing cost?',
      a: `Editing footage you supply starts ${randInline('video-edit-only')}. The running time and the amount of footage decide the final figure, which we confirm before starting. The social pack of ${SOCIAL_VIDEOS} vertical videos is ${rand('social-video-pack')}, extra cutdowns start ${randInline('video-extra-cutdowns')} and subtitles ${randInline('video-subtitles')}.`,
    },
    {
      q: 'Can I sit in on the edit at the studio?',
      a: 'Yes, by arrangement, at 194 Bancor Avenue in Waterkloof Glen. It works best for the first cut, when most decisions get made. Clients outside Pretoria and Centurion review online.',
    },
    {
      q: 'We recorded a lecture series in Hatfield. Can you tidy it up?',
      a: 'Yes. We trim the dead air at the start and end, cut out the breaks, and can add a logo sting and subtitles if you want them. Send the original recordings, with audio that is clear enough to use.',
    },
    {
      q: 'Will phone footage work?',
      a: 'Usually, if you send the original files rather than copies saved from a messaging app, and the sound is usable.',
    },
    {
      q: 'Do you film as well?',
      a: 'Yes, though this page is about editing. For corporate video, event coverage or drone filming in Pretoria, see our videography services.',
    },
  ],
  closingHeading: 'Bring us your footage',
  closing:
    'Send a note on what you filmed, what the video is for and the date you need it. We will reply with a fixed quote, and you can arrange to drop the drive off at the studio.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'What video editing costs' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing', label: 'Getting footage ready for an editor' },
    { href: '/creative-industry-blog-pretoria/social-media-video-editing-guide-south-africa', label: 'Editing video for social platforms' },
  ],
};

export default page;
