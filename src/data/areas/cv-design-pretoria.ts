import type { AreaPage } from '@/data/area-pages';

/**
 * CV / resume design, Pretoria. Price from the catalogue (cv-design R1,950:
 * two unique options, up to two pages, matching cover letter page, editable
 * Word version, print and PDF versions). The editable Word version is part of
 * the product. In person at the studio, remote elsewhere. We design the
 * layout; we do not write careers advice or guarantee interviews. Do not copy
 * this entry for another city.
 */
const page: AreaPage = {
  kind: 'design-service',
  serviceType: 'CV design',
  coverage: 'in-person',
  province: 'Gauteng',
  slug: 'cv-design-pretoria',
  placeName: 'Pretoria',
  linkLabel: 'CV and résumé design in Pretoria',
  metaTitle: 'CV & Résumé Design Pretoria | WL CreationX',
  metaDescription:
    'Professionally designed CVs from R1,950 in Pretoria: two options, up to two pages, a matching cover letter page and an editable Word version you can update yourself.',
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'CV and Résumé Design in Pretoria',
  lead:
    'WL CreationX designs CVs and résumés from the studio in Waterkloof Glen, Pretoria: a clean, readable layout of up to two pages, a matching cover letter page, and an editable Word version you can update yourself. We design how your CV looks and reads. The content, and what you choose to say, stays yours.',
  ctaLabel: 'Get a CV design quote',
  quickFacts: [
    { label: 'CV design', value: 'R1,950' },
    { label: 'Includes', value: '2 options, up to 2 pages, cover letter page' },
    { label: 'Editable', value: 'Word version supplied' },
  ],
  introHeading: 'A CV is read in seconds, so the layout has to do some of the work',
  intro: [
    'A recruiter may spend very little time on a first pass through a CV. In that time they are looking for a name, a current role, a few relevant jobs and some evidence that you can do the work. A cluttered page, a dense wall of text or an unusual layout makes that harder. A clear hierarchy, consistent spacing and sensible use of white space make it easier.',
    'We lay out your CV so the important information is easy to find: your name and contact details at the top, a short summary, your experience in reverse order with clear dates and roles, and your qualifications and skills. We design two options so you can choose the look that suits your field, and we add a cover letter page in the same style so the two documents match.',
    'The CV is supplied as a print-ready PDF and as an editable Word version, so you can update it as your career moves on. We do not write careers advice, guarantee interviews or claim results. The design is about presentation, and the substance is yours. The studio is in Pretoria, and clients elsewhere in South Africa work with us by email and video call.',
  ],
  servicesHeading: 'What we design',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'CV and résumé design',
      priceId: 'cv-design',
      body:
        'Two unique options, up to two pages laid out, a matching cover letter page, an editable Word version you can update yourself, and print and PDF versions.',
      href: '/pricing/graphic-design-pretoria',
      linkLabel: 'Graphic design prices',
    },
    {
      title: 'Copy editing and proofreading',
      priceId: 'copy-editing',
      body:
        'Have the text of your CV and cover letter checked for grammar, consistency and tone before it is laid out, priced per page of roughly 400 to 500 words.',
      href: '/manuscript-editing-and-proofreading-pretoria',
      linkLabel: 'Editing and proofreading',
    },
    {
      title: 'Business cards and email signatures',
      priceId: 'business-card',
      body:
        'Matching stationery for professionals who network: a business card designed to go with your CV and your email signature.',
      href: '/creative-industry-blog-pretoria/business-card-design-guide-south-africa',
      linkLabel: 'Business card design guide',
    },
    {
      title: 'Logo for a personal brand',
      priceId: 'logo-2',
      body:
        'For freelancers and consultants who want a mark for their CV, website and invoices, our two-concept logo gives a starting point.',
      href: '/logo-design-pretoria',
      linkLabel: 'Logo design',
    },
  ],
  districtsHeading: 'Who we design CVs for in Pretoria',
  districtsIntro:
    'The kinds of CV we are asked for, by part of the city.',
  districts: [
    {
      name: 'Hatfield and the university area',
      note: 'Graduates and postgraduate students preparing their first professional CV, who need to present qualifications and projects clearly.',
    },
    {
      name: 'Menlyn and Pretoria East',
      note: 'Professionals and managers updating a CV for a senior role, where a restrained, confident layout suits.',
    },
    {
      name: 'Centurion',
      note: 'Technical and engineering professionals with detailed project histories that need careful structure.',
    },
    {
      name: 'Arcadia and the government precinct',
      note: 'Public-sector candidates responding to formal applications, who need a clean, consistent document.',
    },
  ],
  industriesHeading: 'Advice for different careers',
  industries: [
    {
      name: 'Graduates and first-time applicants',
      body:
        'Lead with your qualification, then projects, internships and relevant skills. One page is usually enough. Keep the design simple so your content stands out.',
    },
    {
      name: 'Experienced professionals',
      body:
        'Put a short summary first, then your most recent roles with measurable outcomes you can stand behind. Two pages is common. Keep older roles brief.',
    },
    {
      name: 'Technical and engineering roles',
      body:
        'List projects with your role, tools and scope clearly separated. Keep the layout structured so a reader can scan to the part that matches the job.',
    },
    {
      name: 'Creative roles',
      body:
        'Your CV can carry more personality, but readability still comes first. Link to a portfolio instead of cramming samples onto the page.',
    },
  ],
  localWork: [],
  processHeading: 'How a CV design project runs',
  process: [
    {
      title: 'Send your content',
      body: 'Send your current CV or notes, the role you are aiming for and any examples you like.',
    },
    {
      title: 'Two design options',
      body: 'We design two options in different styles, and you choose one.',
    },
    {
      title: 'Refinement',
      body: 'We refine the chosen design and the matching cover letter page within the rounds of changes in your quote.',
    },
    {
      title: 'Final files',
      body: 'You receive print and PDF versions and an editable Word version you can update yourself.',
    },
  ],
  faqs: [
    {
      q: 'How much does CV design cost?',
      a: 'CV and résumé design is R1,950. It includes two unique options, up to two pages laid out, a matching cover letter page, an editable Word version you can update yourself, and print and PDF versions.',
    },
    {
      q: 'Will a designed CV get me an interview?',
      a: 'Nobody can promise that. A clear layout makes your CV easier to read, but the content and your experience decide the outcome.',
    },
    {
      q: 'Do you write the content?',
      a: 'We lay out the content you supply. We can edit it for grammar, consistency and tone as a separate service. Writing a CV from scratch is copywriting.',
    },
    {
      q: 'Can I update the CV later?',
      a: 'Yes. You receive an editable Word version, so you can change dates, roles and contact details yourself.',
    },
    {
      q: 'Can you work remotely?',
      a: 'Yes. Most CV projects are done by email, and we can talk it through on a video call.',
    },
  ],
  closingHeading: 'Tell us about your CV',
  closing:
    'Send your current CV and the kind of role you are applying for. We will confirm a fixed price and send two options.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/how-to-design-a-cv-south-africa', label: 'How to design a CV' },
    { href: '/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained', label: 'Copy editing vs proofreading' },
  ],
};

export default page;
