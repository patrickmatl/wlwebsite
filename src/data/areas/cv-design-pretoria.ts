import type { AreaPage } from '@/data/area-pages';
import { rand } from '@/data/faqs/catalogue';

/**
 * CV / resume design, Pretoria. Price and includes from the catalogue
 * (cv-design). The catalogue also lists a file line that D2 and hard rule 7
 * keep off public pages until the owner answers row 10 of OWNER-DECISIONS.md,
 * so this page does not mention it anywhere: not in the description, the
 * cards, the FAQ or the process. In person at the studio, remote elsewhere.
 * We design the layout; we do not write careers advice or promise interviews.
 * Do not copy this entry for another city.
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
    `CV and résumé design in Pretoria at ${rand('cv-design')}: two options, up to two pages, a matching cover letter page, and print and PDF versions.`,
  eyebrow: 'Pretoria · studio in Waterkloof Glen',
  h1: 'CV and Résumé Design in Pretoria',
  lead:
    'WL CreationX designs CVs and résumés from the studio in Waterkloof Glen, Pretoria: a clean, readable layout of up to two pages and a matching cover letter page. We design how your CV looks and reads. What it says is up to you.',
  ctaLabel: 'Get a CV design quote',
  quickFacts: [
    { label: 'CV design', value: rand('cv-design') },
    { label: 'Includes', value: '2 options, up to 2 pages, cover letter page' },
    { label: 'Studio', value: 'Waterkloof Glen, Pretoria' },
  ],
  introHeading: 'A CV is read in seconds, so the layout has to do some of the work',
  intro: [
    'A recruiter may spend very little time on a first pass through a CV. In that time they are looking for a name, a current role, a few relevant jobs and some evidence that you can do the work. A cluttered page, a dense wall of text or an unusual layout makes that harder. A clear hierarchy, consistent spacing and sensible use of white space make it easier.',
    'We lay out your CV so the important information is easy to find: your name and contact details at the top, a short summary, your experience in reverse order with clear dates and roles, and your qualifications and skills. We design two options so you can choose the look that suits your field, and we add a cover letter page in the same style so the two documents match.',
    'You receive print and PDF versions of the finished CV. We do not write careers advice, and a layout cannot win you an interview. The design is about presentation, and the substance comes from you. The studio is in Pretoria, and clients elsewhere in South Africa can work with us by email and video call.',
  ],
  servicesHeading: 'What we design',
  servicesIntro:
    'From the price list.',
  services: [
    {
      title: 'CV and résumé design',
      priceId: 'cv-design',
      body:
        'Two unique options, up to two pages laid out, a matching cover letter page, and print and PDF versions.',
      href: '/get-in-touch-pretoria',
      linkLabel: 'Ask for a CV design quote',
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
      title: 'Business cards',
      priceId: 'business-card',
      body:
        'Matching stationery for professionals who network: a business card designed to go with your CV.',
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
  districtsHeading: 'CV needs across Pretoria',
  districtsIntro:
    'The right layout depends on who is reading, and the reader changes by sector.',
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
      note: 'Candidates answering formal applications, who need a clean, consistent document.',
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
      body: 'You receive print and PDF versions.',
    },
  ],
  faqs: [
    {
      q: 'How much does CV design cost?',
      a: `CV and résumé design is ${rand('cv-design')}. It includes two unique options, up to two pages laid out, a matching cover letter page, and print and PDF versions.`,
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
      q: 'Can you work remotely?',
      a: 'Yes. A CV project can be done by email, and we can talk it through on a video call.',
    },
  ],
  faqHeading: 'Questions about CV design',
  closingHeading: 'Tell us about your CV',
  closing:
    'Send your current CV and the kind of role you are applying for. We will confirm a fixed price and send two options.',
  relatedLinks: [
    { href: '/creative-industry-blog-pretoria/how-to-design-a-cv-south-africa', label: 'How to design a CV' },
    { href: '/creative-industry-blog-pretoria/copy-editing-vs-proofreading-explained', label: 'Copy editing vs proofreading' },
  ],
};

export default page;
