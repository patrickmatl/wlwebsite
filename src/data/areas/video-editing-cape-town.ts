import type { AreaPage } from '@/data/area-pages';

/**
 * Video editing, Cape Town. Served REMOTELY from the Pretoria studio: the
 * footage travels online. No office, staff or routine visits in the Western
 * Cape. Do not copy this entry for another city.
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
    'Video editing for Cape Town tourism, wine, film and content businesses from R1,950: upload the footage, we cut, grade, caption and subtitle it. Run remotely from the Pretoria studio.',
  eyebrow: 'Cape Town & Western Cape · remote from Pretoria',
  h1: 'Video Editing Services in Cape Town',
  lead:
    'WL CreationX edits video for tourism operators, wine estates, restaurants, creators and production companies in Cape Town and the Western Cape. You upload the footage, we cut, grade, caption and subtitle it, and you review online. The studio is in Pretoria, so Cape Town projects are fully remote.',
  ctaLabel: 'Get a Cape Town editing quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Upload, review online' },
    { label: 'Edit-only from', value: 'R1,950' },
  ],
  introHeading: 'Beautiful footage deserves a disciplined edit',
  intro: [
    'Cape Town is easy to film. The light, the mountain, the coast, the vineyards and the food all photograph well, and many businesses here collect more beautiful footage than they ever use. The problem is rarely the pictures. It is that a wine estate, a guesthouse or a tour operator has hours of clips and no time to shape them into something that says one clear thing.',
    'An edit gives the footage a point. A thirty-second film that makes a viewer want to book, a vertical reel for the season, a longer story about the estate with subtitles for overseas guests who watch with the sound off. We edit all of these from footage you supply, and we grade it so the clips from different cameras and different days look like one piece.',
    'It is entirely remote. You send the files, we send back a private link to each version, and your comments are tied to exact moments. Cape Town to our Pretoria studio is a long way, and nothing about editing needs the trip.',
  ],
  servicesHeading: 'Video services for Cape Town clients',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'Edit-only and post production',
      priceId: 'video-edit-only',
      body:
        'You supply the footage and we cut and grade it. The quote depends on the length and amount of footage and is confirmed before we start.',
      href: '/video-editing-services-pretoria',
      linkLabel: 'Video editing services',
    },
    {
      title: 'Short-form social video edits',
      priceId: 'social-video-pack',
      body:
        'Four vertical videos of up to 60 seconds each, with captions, on-screen text, licensed music and exports sized for each platform.',
      href: '/pricing/social-media-pretoria',
      linkLabel: 'Social media pricing',
    },
    {
      title: 'Subtitles for overseas viewers',
      priceId: 'video-subtitles',
      body:
        'Burned-in or SRT subtitles in English and Afrikaans, so a film works with the sound off.',
      href: '/videography-services-pretoria',
      linkLabel: 'Videography services',
    },
    {
      title: 'Drone footage',
      priceId: 'drone-starter',
      body:
        'Aerial footage edited into a highlight clip. Drone work outside Pretoria is by arrangement, with travel costed and agreed with you first.',
      href: '/pricing/drone-video-pretoria',
      linkLabel: 'Drone video pricing',
    },
  ],
  districtsHeading: 'Where Cape Town\'s video comes from',
  districtsIntro:
    'All served remotely. The kinds of footage we expect from each part of the Western Cape.',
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
      note: 'Wine estates and farms with harvest, cellar and tasting footage, often needing subtitles for international viewers.',
    },
  ],
  industriesHeading: 'Advice for Cape Town\'s video types',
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
  processHeading: 'How a Cape Town video project runs',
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
      body: 'A private link to the first cut. Your comments are tied to timecodes, and we make changes from one consolidated list.',
    },
    {
      title: 'Final files',
      body: 'The finished video in the formats you need. Native project files are not included in the price and can be quoted separately.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Cape Town?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue, and nobody on our team is based in the Western Cape. Editing is done entirely remotely, by email, phone and video call.',
    },
    {
      q: 'How much does video editing cost?',
      a: 'Edit-only and post production starts from R1,950, confirmed before we start. Four short vertical social videos are R4,850, extra cutdowns start at R1,150 and subtitles from R850.',
    },
    {
      q: 'Can you edit footage from several cameras and drones?',
      a: 'Yes. Send everything, labelled by day and camera, and we grade it so the clips look consistent.',
    },
    {
      q: 'Can you add subtitles for international viewers?',
      a: 'We offer subtitles in English and Afrikaans, burned in or as an SRT file.',
    },
    {
      q: 'Do you film in Cape Town as well?',
      a: 'Filming outside Pretoria is by arrangement, and travel is costed and agreed with you before anything is booked.',
    },
  ],
  closingHeading: 'Tell us about your video',
  closing:
    'Send the length and amount of footage, where it will be shown and your deadline. We will confirm a fixed quote and set up the upload.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/social-media-video-editing-guide-south-africa', label: 'Social media video editing guide' },
    { href: '/creative-industry-blog-pretoria/video-editing-cost-south-africa', label: 'Video editing cost in South Africa' },
  ],
};

export default page;
