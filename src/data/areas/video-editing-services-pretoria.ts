import type { AreaPage } from '@/data/area-pages';

/**
 * Video editing and post production, Pretoria. In person at the Pretoria
 * studio (194 Bancor Avenue, Waterkloof Glen), remote elsewhere. Prices come
 * from the catalogue (video-edit-only from R1,950; social video pack R4,850;
 * extra cutdowns from R1,150; subtitles from R850; logo sting R2,950). Native
 * project files are not included in prices. Do not copy this entry for another
 * city: each location page has its own copy.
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
    'Video editing and post production in Pretoria from R1,950: you supply the footage, we cut and grade it. Social media edits, subtitles, logo stings and corporate films.',
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'Video Editing Services in Pretoria',
  lead:
    'WL CreationX edits video from the studio at 194 Bancor Avenue in Waterkloof Glen, Pretoria: you supply the footage and we cut and grade it, whether that is one corporate film, a month of social clips or an event highlights reel. Clients in Pretoria and Centurion can sit in on an edit at the studio, and everyone else reviews cuts online.',
  ctaLabel: 'Get a video editing quote',
  quickFacts: [
    { label: 'Edit-only from', value: 'R1,950' },
    { label: 'Social edits', value: '4 vertical videos, R4,850' },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'The edit is where the film is made',
  intro: [
    'Most of the quality of a video is decided at the edit. The same footage can feel slow and confused or sharp and clear, depending on what is kept, what is cut, how the sound is handled and how the picture is graded. People often come to us with good footage that was shot on a phone or a camera and never turned into anything, and with an event recorded by three people that nobody has had time to cut.',
    'Our edit-only service is for exactly that: you supply the footage, and we cut and grade it. We also edit short vertical videos for social media, add subtitles in English and Afrikaans, animate logos for intros and outros, and cut extra versions of a finished film for different platforms.',
    'The studio is in Pretoria, so clients in Pretoria and Centurion can come in, watch a cut on a large screen and decide on changes there and then. Clients elsewhere receive a private link to review each version, with timecoded comments, so feedback is precise.',
  ],
  servicesHeading: 'What we edit',
  servicesIntro:
    'Video post-production from the price list. Prices are the same for every client.',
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
        'Vertical 9:16 versions of a finished film for Reels, TikTok and Shorts, so a single shoot feeds a month of posts.',
      href: '/videography-services-pretoria',
      linkLabel: 'Videography services',
    },
    {
      title: 'Subtitles',
      priceId: 'video-subtitles',
      body:
        'Burned-in or SRT subtitles in English and Afrikaans, so a video works with the sound off and reaches more viewers.',
      href: '/videography-services-pretoria',
      linkLabel: 'Videography services',
    },
    {
      title: 'Animated logo sting',
      priceId: 'logo-sting',
      body:
        'Your logo animated as a 3 to 5 second intro or outro, with a licensed sound effect, in Full HD and 4K and a transparent-background version for other editors.',
      href: '/pricing/corporate-video-pretoria',
      linkLabel: 'Corporate video pricing',
    },
    {
      title: 'Scripts and explainers',
      priceId: 'video-script-storyboard',
      body:
        'If you need the film written first, we develop the concept, script and shot-by-shot storyboard. Animated explainers are scoped on a call.',
      href: '/pricing/corporate-video-pretoria',
      linkLabel: 'Corporate video pricing',
    },
  ],
  districtsHeading: 'Who we edit for in Pretoria',
  districtsIntro:
    'The kinds of video we are asked to edit, by part of the city.',
  districts: [
    {
      name: 'Menlyn and Pretoria East',
      note: 'Corporate teams with interview recordings, product demos and internal communications that need cutting into short, usable films.',
    },
    {
      name: 'Hatfield and the university area',
      note: 'Lecture recordings, conference sessions and student society events that need trimming, captions and a clean intro.',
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
      body: 'We agree the purpose, audience, length and platforms. You send the footage through a file-transfer link, or bring it to the studio on a drive.',
    },
    {
      title: 'First cut',
      body: 'We assemble a first cut with music and graphics placeholders. You review it online, with comments tied to timecodes, or at the studio.',
    },
    {
      title: 'Changes and colour grade',
      body: 'We make the changes from one consolidated list, then grade the picture and finish the sound and captions.',
    },
    {
      title: 'Delivery',
      body: 'You receive the final video in the formats you need for your platforms. Native project files are not included in the price and can be quoted separately.',
    },
  ],
  faqs: [
    {
      q: 'How much does video editing cost?',
      a: 'Edit-only and post production starts from R1,950, where you supply the footage and we cut and grade it. The final price depends on the length and the amount of footage and is confirmed before we start. Four short vertical social videos are R4,850, extra social cutdowns start at R1,150 and subtitles from R850.',
    },
    {
      q: 'Can I supply my own footage?',
      a: 'Yes, that is what edit-only is for. Phone and camera footage both work, provided the files are the originals and the audio is usable.',
    },
    {
      q: 'Can I come to the studio?',
      a: 'Yes, by appointment at 194 Bancor Avenue in Waterkloof Glen. Clients in Pretoria and Centurion can watch the cut on a large screen. Everyone else reviews online.',
    },
    {
      q: 'Do you film as well?',
      a: 'Yes. We offer corporate video, event coverage and drone video. If you want us to shoot and edit, see our videography services.',
    },
    {
      q: 'What do I receive at the end?',
      a: 'The final video exported for the platforms you need. Native project files are not included in the price and can be quoted separately.',
    },
    {
      q: 'Can you add subtitles in Afrikaans?',
      a: 'Yes. Subtitles are available in English and Afrikaans, burned in or as an SRT file.',
    },
  ],
  closingHeading: 'Tell us about your video',
  closing:
    'Send the length and amount of footage, where the video will be shown and your deadline. We will confirm a fixed quote, and you are welcome to bring the footage to the studio.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing cost in South Africa' },
    { href: '/creative-industry-blog-pretoria/how-to-prepare-footage-for-video-editing', label: 'How to prepare footage for editing' },
    { href: '/creative-industry-blog-pretoria/social-media-video-editing-guide-south-africa', label: 'Social media video editing guide' },
  ],
};

export default page;
