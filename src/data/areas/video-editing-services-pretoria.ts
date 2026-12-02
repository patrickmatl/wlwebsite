import type { AreaPage } from '@/data/area-pages';
import { includedFigure, rand, randInline } from '@/data/faqs/catalogue';

/** "4", read from the catalogue line "4 vertical videos edited from footage you supply". */
const SOCIAL_VIDEOS = includedFigure('social-video-pack', /^(\d+) vertical videos/i);

/**
 * Video editing and post production, Pretoria. In person at the Pretoria
 * studio (194 Bancor Avenue, Waterkloof Glen), remote elsewhere. Every price
 * is read from the catalogue through the rand helpers (video-edit-only,
 * social-video-pack, video-extra-cutdowns, video-subtitles, logo-sting). The
 * catalogue says edit-only is "you supply the footage, we cut and grade it",
 * so captions and sound finishing are not promised on a base edit, and no
 * project-file wording is used (D2). Do not copy this entry for another city:
 * each location page has its own copy.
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
  servicesHeading: 'What we edit',
  servicesIntro:
    'Video post-production from the price list.',
  services: [
    {
      title: 'Edit-only and post production',
      priceId: 'video-edit-only',
      body:
        'You supply the footage and we cut and grade it. The price is for the edit, so the quote depends on the length and the amount of footage, and is confirmed before we start.',
      href: '/videography-services-pretoria',
      linkLabel: 'Videography services',
    },
    {
      title: 'Short-form social video edits',
      priceId: 'social-video-pack',
      body:
        'Four vertical videos edited from footage you supply, up to 60 seconds each, with captions, on-screen text, licensed music and exports sized for every platform.',
      href: '/pricing/social-media-pretoria',
      linkLabel: 'Social media pricing',
    },
    {
      title: 'Extra social cutdowns',
      priceId: 'video-extra-cutdowns',
      body:
        'Vertical 9:16 versions of a finished film, cut for Reels and TikTok.',
      href: '/videography-services-pretoria',
      linkLabel: 'Extra cutdown prices',
    },
    {
      title: 'Subtitles',
      priceId: 'video-subtitles',
      body:
        'Burned-in or SRT subtitles in English and Afrikaans, so a video works with the sound off.',
      href: '/videography-services-pretoria',
      linkLabel: 'Subtitle prices',
    },
    {
      title: 'Animated logo sting',
      priceId: 'logo-sting',
      body:
        'Your logo animated as a 3 to 5 second intro or outro, with a licensed sound effect, in Full HD and 4K and a transparent-background version for other editors.',
      href: '/pricing/corporate-video-pretoria',
      linkLabel: 'Animated logo sting price',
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
  processHeading: 'How a video editing project runs',
  process: [
    {
      title: 'Brief and footage handover',
      body: 'We agree the purpose, audience, length and platforms. You send the footage through a file-transfer link or, by arrangement, bring it to the studio on a drive.',
    },
    {
      title: 'First cut',
      body: 'We assemble a first cut with placeholder music and graphics. You review it online, noting your changes against timecodes, or at the studio by arrangement.',
    },
    {
      title: 'Changes and colour grade',
      body: 'We make the changes from one consolidated list, then grade the picture.',
    },
    {
      title: 'Delivery',
      body: 'You receive the final video in the formats you need for your platforms.',
    },
  ],
  faqs: [
    {
      q: 'How much does video editing cost?',
      a: `Edit-only and post production starts ${randInline('video-edit-only')}, where you supply the footage and we cut and grade it. The final price depends on the length and the amount of footage and is confirmed before we start. Four short vertical social videos are ${rand('social-video-pack')}, extra social cutdowns start ${randInline('video-extra-cutdowns')} and subtitles ${randInline('video-subtitles')}.`,
    },
    {
      q: 'Can I supply my own footage?',
      a: 'Yes, that is what edit-only is for. Phone and camera footage both work, provided the files are the originals and the audio is usable.',
    },
    {
      q: 'Can I come to the studio?',
      a: 'Yes, by arrangement at 194 Bancor Avenue in Waterkloof Glen. Clients in Pretoria and Centurion can watch the cut with us there. Everyone else reviews online.',
    },
    {
      q: 'Do you film as well?',
      a: 'Yes. We offer corporate video, event coverage and drone video. If you want us to shoot and edit, see our videography services.',
    },
    {
      q: 'What do I receive at the end?',
      a: 'The final video exported for the platforms you need.',
    },
    {
      q: 'Can you add subtitles in Afrikaans?',
      a: 'Yes. Subtitles are available in English and Afrikaans, burned in or as an SRT file.',
    },
  ],
  closingHeading: 'Tell us about your video',
  closing:
    'Send the length and amount of footage, where the video will be shown and your deadline. We will confirm a fixed quote, and you can arrange to bring the footage to the studio.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing', label: 'How to prepare footage for editing' },
    { href: '/creative-industry-blog-pretoria/social-media-video-editing-guide-south-africa', label: 'Social media video editing guide' },
  ],
};

export default page;
