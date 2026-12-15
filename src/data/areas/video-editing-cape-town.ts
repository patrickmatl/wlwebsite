import type { AreaPage } from '@/data/area-pages';
import { rand, randInline } from '@/data/faqs/catalogue';

/**
 * Video editing for Cape Town and the Western Cape. Edited at the Pretoria
 * studio and handled REMOTELY: footage is uploaded, cuts are shared online.
 * No office, staff or routine visits in the province; filming there only by
 * arrangement with travel agreed first. Cape Town copy only.
 */
const page: AreaPage = {
  kind: 'video-editing',
  coverage: 'remote',
  province: 'Western Cape',
  slug: 'video-editing-cape-town',
  placeName: 'Cape Town',
  linkLabel: 'Video editing services in Cape Town',
  metaTitle: 'Video Editing Services Cape Town | WL CreationX',
  metaDescription:
    `Cape Town wine estates and tour operators can send footage for cutting and grading ${randInline('video-edit-only')}, with English and Afrikaans subtitles ${randInline('video-subtitles')}.`,
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Video Editing Services in Cape Town',
  lead:
    'WL CreationX edits video for tour operators, wine estates, restaurants, creators and production companies in Cape Town and the Western Cape. Send the footage from wherever it was shot, and we shape it, grade it and share each version online for your comments. The editing happens in Pretoria, so Cape Town clients never need to travel to us.',
  ctaLabel: 'Get a Cape Town editing quote',
  quickFacts: [
    { label: 'Where we edit', value: 'Our Pretoria studio' },
    { label: 'Your part', value: 'Send the footage' },
    { label: 'Cut and grade', value: rand('video-edit-only') },
  ],
  introHeading: 'Beautiful footage deserves a disciplined edit',
  intro: [
    'Cape Town is easy to film. The light, the mountain, the coast, the vineyards and the food all photograph well, and many businesses here collect more beautiful footage than they ever use. The problem is rarely the pictures. It is that a wine estate, a guesthouse or a tour operator has hours of clips and no time to shape them into something that says one clear thing.',
    'An edit gives the footage a point. A thirty-second film that makes a viewer want to book, a vertical reel for the season, a longer story about the estate with subtitles for overseas guests who watch with the sound off. We edit all of these from footage you supply, and we grade it so the clips from different cameras and different days look like one piece.',
    'It is entirely remote. You send the files, we send back a link to each version, and you note your changes against exact moments. Cape Town to our Pretoria studio is a long way, and nothing about editing needs the trip.',
  ],
  servicesHeading: 'Edits for Cape Town footage',
  servicesIntro:
    'Catalogue prices, with the edit quote confirmed before we start.',
  services: [
    {
      title: 'Cut and grade (edit-only)',
      priceId: 'video-edit-only',
      body:
        'Hours of vineyard, venue or coastline footage shaped into a film with one clear point, and graded so that different cameras and days match.',
      href: '/video-editing-services-pretoria',
      linkLabel: 'How our editing works',
    },
    {
      title: 'Vertical reels for the season',
      priceId: 'social-video-pack',
      body:
        'Short clips for a restaurant, guesthouse or tour operator to post through the season, cut from footage you send.',
      href: '/pricing/social-media-pretoria',
      linkLabel: 'Social reel pack price',
    },
    {
      title: 'Subtitles for overseas viewers',
      priceId: 'video-subtitles',
      body:
        'English or Afrikaans, burned in or as an SRT file, for guests abroad who watch with the sound off.',
      href: '/videography-services-pretoria',
      linkLabel: 'Subtitle and add-on prices',
    },
    {
      title: 'Drone footage',
      priceId: 'drone-starter',
      body:
        'No aerial shots of the estate or coastline yet? The drone starter covers up to an hour of flying and a short edited clip. Outside Pretoria it is by arrangement, with travel costed and agreed with you first.',
      href: '/pricing/drone-video-pretoria',
      linkLabel: 'Drone video pricing',
    },
  ],
  districtsHeading: 'What Cape Town clients film',
  districtsIntro:
    'Harvest, tasting and tourism footage is cut differently from property and creator content.',
  districts: [
    {
      name: 'The City Bowl and the Waterfront',
      note: 'Hospitality, retail and tourism businesses with footage of venues, menus and guest experiences.',
    },
    {
      name: 'Woodstock, Salt River and the creative precinct',
      note: 'Studios, agencies and independent producers with footage that needs a consistent grade and finish.',
    },
    {
      name: 'The Atlantic Seaboard and Southern Suburbs',
      note: 'Property, lifestyle and wellness businesses producing short video for social platforms.',
    },
    {
      name: 'Stellenbosch, Franschhoek and Paarl',
      note: 'Wine estates and farms with harvest, cellar and tasting footage, where subtitles help international viewers follow.',
    },
  ],
  industriesHeading: 'Cutting Cape Town footage well',
  industries: [
    {
      name: 'Wine, food and hospitality',
      body:
        'Show the place and the people, and cut to a point: a harvest morning, a tasting, a chef at work. Keep clips short, grade for a consistent warm look and add subtitles, because many viewers watch without sound.',
    },
    {
      name: 'Tourism and tour operators',
      body:
        'Open with the best shot, show what a guest actually does, and end with how to book. Vertical cutdowns reach people on their phones while they plan a trip.',
    },
    {
      name: 'Creators and production companies',
      body:
        'Agree the look and the delivery formats up front, and send clean, labelled footage. A consistent grade across episodes is what makes a channel feel professional.',
    },
    {
      name: 'Property and lifestyle',
      body:
        'Light and space sell. Choose clips that show a property at its best, keep the film short and add the key details on screen.',
    },
  ],
  localWork: [],
  processHeading: 'From upload to finished film',
  process: [
    {
      title: 'Short brief',
      body: 'Tell us where the film will play, how long it should be and the date it is needed.',
    },
    {
      title: 'Send it all',
      body: 'Upload every clip, sorted by day and camera, with your favourite shots marked.',
    },
    {
      title: 'Comment on a link',
      body: 'Each version arrives as a link, and you reply with notes tied to timecodes.',
    },
    {
      title: 'Graded and exported',
      body: 'Once the cut is settled we grade it and export the versions you asked for.',
    },
  ],
  faqs: [
    {
      q: 'What will the edit cost?',
      a: `Cutting and grading footage you supply starts ${randInline('video-edit-only')}, with the quote confirmed before the edit. Subtitles start ${randInline('video-subtitles')}. A pack of four short vertical social videos is ${rand('social-video-pack')}.`,
    },
    {
      q: 'Can you edit footage from several cameras and drones?',
      a: 'Yes. Send everything, labelled by day and camera, and we grade it so the clips look consistent.',
    },
    {
      q: 'Our guests come from overseas. Which subtitle languages do you offer?',
      a: 'English and Afrikaans, either burned into the picture or as an SRT file that the viewer can switch on.',
    },
    {
      q: 'Can you cut a harvest film for a Winelands estate?',
      a: 'Yes, from footage you send. Pick the moments that tell the story, such as picking, the cellar and a tasting, and we cut them into a short film, with vertical versions if you need them.',
    },
    {
      q: 'Do you film in Cape Town as well?',
      a: 'We are based in Pretoria, so filming in the Western Cape is only by arrangement, once travel has been costed and agreed with you. Editing footage you shoot yourself needs no travel at all.',
    },
  ],
  faqHeading: 'Cape Town editing questions',
  closingHeading: 'Send us your footage list',
  closing:
    'Give us a rough idea of how much footage there is, where the film will be shown and when it should go live. We reply with a fixed quote and upload instructions.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/social-media-video-editing-guide-south-africa', label: 'A guide to social video edits' },
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'How editing is priced' },
  ],
};

export default page;
