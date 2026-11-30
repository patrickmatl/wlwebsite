import type { AreaPage } from '@/data/area-pages';

/**
 * Annual report design, Bloemfontein. Served REMOTELY from the Pretoria studio:
 * no office, staff or routine visits in the Free State. On-site visits only by
 * arrangement, quoted separately. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'annual-report',
  coverage: 'remote',
  province: 'Free State',
  slug: 'annual-report-design-bloemfontein',
  placeName: 'Bloemfontein',
  linkLabel: 'Annual report design in Bloemfontein',
  metaTitle: 'Annual Report Design Bloemfontein | WL CreationX',
  metaDescription:
    'Annual report design for Bloemfontein and Free State municipalities, agricultural businesses, education institutions and professional firms, run remotely from Pretoria.',
  eyebrow: 'Bloemfontein & Free State · remote from Pretoria',
  h1: 'Annual Report Design in Bloemfontein',
  lead:
    'WL CreationX designs annual reports, integrated reports and sustainability reports for organisations in Bloemfontein, Mangaung and the wider Free State: provincial and municipal bodies, agricultural businesses, higher-education institutions and professional firms. The studio is in Pretoria, so Free State projects run remotely.',
  ctaLabel: 'Get a Bloemfontein report quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria only' },
    { label: 'How we work', value: 'Remote, by call and PDF' },
    { label: 'Operating since', value: '2013' },
  ],
  introHeading: 'Reports for a province built on farming, government and learning',
  intro: [
    'Bloemfontein’s reporting market looks different from Gauteng’s. Much of it is public: provincial departments, the Mangaung metro and the bodies connected to the legal and administrative functions the city hosts. Alongside those sit agricultural cooperatives and grain and livestock businesses, universities and colleges, and healthcare and professional firms serving the province.',
    'Public-sector reports usually follow a prescribed structure, so design has to work inside it: clear section openers, consistent performance tables and a readable summary at the front for people who will never reach page 150. Agricultural and private organisations have more freedom, and often benefit from explaining their season, their members and their land before presenting the numbers.',
    'Work is run from our studio in Pretoria, about four hours away by road. Briefings and reviews happen by video call and email, proofs travel as marked-up PDFs, and finished copies are printed here and couriered or supplied as press files to a Free State printer.',
  ],
  servicesHeading: 'Reporting services for Bloemfontein organisations',
  servicesIntro:
    'The services below are the ones Free State clients ask for most often, from the core report to the material that sits beside it.',
  services: [
    {
      title: 'Annual reports with full financials',
      priceId: 'annual-report-large',
      body:
        'For municipalities, entities and companies that publish full financial statements with governance and performance sections. Priced by page band, with the statements set from your finance team’s working files.',
      href: '/pricing/annual-report-design-and-print-pretoria',
      linkLabel: 'Annual report design and print',
    },
    {
      title: 'Integrated reports',
      priceId: 'integrated-report',
      body:
        'For larger groups and entities reporting on strategy, material matters and risk together with their financials. Scoped on a call, because the volume of content decides the work.',
      href: '/pricing/annual-report-design-and-print-pretoria',
      linkLabel: 'Integrated report scope',
    },
    {
      title: 'Performance and service-delivery infographics',
      priceId: 'infographic',
      body:
        'Graphics that make a performance section readable: targets achieved against planned, services delivered by district or ward, and budget spent by programme.',
      href: '/pricing/infographic-data-visualization-design-pretoria',
      linkLabel: 'Infographic design',
    },
    {
      title: 'Sustainability and ESG reports',
      priceId: 'esg-report',
      body:
        'For agricultural and processing businesses whose water, energy, land and employment data is requested by buyers and funders.',
      href: '/pricing/sustainability-esg-report-design-services-pretoria',
      linkLabel: 'ESG report design',
    },
    {
      title: 'Company profiles',
      priceId: 'company-profile',
      body:
        'A structured profile for organisations that do not publish a full annual report but need to present themselves to funders, tender panels and partners.',
      href: '/pricing/marketing-materials-pretoria',
      linkLabel: 'Company profile design',
    },
    {
      title: 'AGM and oversight presentations',
      priceId: 'powerpoint',
      body:
        'Slides for council, committee and AGM briefings that reuse the report’s own charts, so what is on the screen matches what is in print.',
      href: '/pricing/presentation-design-services-pretoria',
      linkLabel: 'Presentation design',
    },
  ],
  districtsHeading: 'Where Bloemfontein’s reports come from',
  districtsIntro:
    'All served remotely. Each note describes the kinds of organisation found in that part of the city and what their reports usually need.',
  districts: [
    {
      name: 'The city centre and government precinct',
      note: 'Provincial departments, courts-related bodies, municipal offices and professional associations. Reports with prescribed structures and performance tables.',
    },
    {
      name: 'Westdene and Brandwag',
      note: 'Professional practices, healthcare providers and small corporate offices close to the central suburbs. Smaller reports and stakeholder reviews.',
    },
    {
      name: 'Universitas and the university area',
      note: 'Higher-education institutions, research units and student-services bodies. Reports for councils, funders and accreditation processes.',
    },
    {
      name: 'Willows and the western suburbs',
      note: 'Retail, medical and service businesses in the newer commercial nodes. Company profiles and shareholder reports.',
    },
    {
      name: 'The industrial areas',
      note: 'Manufacturing, distribution and agricultural-supply companies. First-time annual reports and supplier-facing ESG information.',
    },
  ],
  industriesHeading: 'Advice for Free State reporting sectors',
  industries: [
    {
      name: 'Municipalities and provincial entities',
      body:
        'Keep the prescribed structure, but give residents and councillors a short plain-language overview up front. Use the same colour and symbol for achieved, partly achieved and not achieved throughout, and consider a Sesotho or Afrikaans summary where your communities need it.',
    },
    {
      name: 'Grain, livestock and agri-businesses',
      body:
        'Explain the season before the figures, since a harvest year may not match the financial year. Members, producers and land are what readers care about, so give them real sections and use charts that show several seasons side by side instead of one.',
    },
    {
      name: 'Universities and colleges',
      body:
        'Funders and councils read different things. Put enrolment, throughput and research output on one consistent set of charts, and make the governance pages describe the committees that actually decide.',
    },
    {
      name: 'Professional and healthcare firms',
      body:
        'Readers want proof of competence and stability. Lead with who you serve and your track record, keep numbers in the same layout from year to year, and keep any patient or client information out of the document unless it is properly anonymised.',
    },
  ],
  localWork: [],
  processHeading: 'The production timeline for a Bloemfontein report',
  process: [
    {
      title: 'Briefing by video call',
      body: 'We agree who the report is for, what it must contain and who approves it, then build a page plan with owners and dates.',
    },
    {
      title: 'Design system and sample pages',
      body: 'A cover, a section opener, a narrative page, a data page and a financial statement page, sent as a PDF and reviewed together. They set the rules for the rest of the report.',
    },
    {
      title: 'Typesetting and correction rounds',
      body: 'Content is laid out from your approved Word and Excel files. Corrections come back as comments on numbered PDF proofs, and final audited figures replace drafts in one tracked update.',
    },
    {
      title: 'Print and delivery',
      body: 'We print in Pretoria and courier the copies to Bloemfontein, or send press-ready files to a Free State printer, with accessible digital versions delivered at the same time.',
    },
  ],
  faqs: [
    {
      q: 'Do you have an office in Bloemfontein?',
      a: 'No. WL CreationX works from one place, our Pretoria studio on Bancor Avenue. You deal directly with the designers here by video call, phone and email. If a site visit is needed, it can be arranged by agreement and is quoted separately.',
    },
    {
      q: 'Can you work to a prescribed municipal or provincial report structure?',
      a: 'Yes. Send the prescribed structure or template with the brief, and we design inside it. What goes into each section remains the responsibility of your officials and auditors; our part is making it consistent and readable.',
    },
    {
      q: 'Can you set our financial statements from the auditors’ files?',
      a: 'Yes. Send Word and Excel versions wherever possible, since they can be imported and styled without retyping. If only a PDF exists we can still work from it, but it takes longer and every figure needs extra checking.',
    },
    {
      q: 'How much time should we allow?',
      a: 'Count backwards from the date your report must be tabled or published, and allow time for approvals, which usually take longer than layout. A mid-length report is a matter of weeks, not days.',
    },
    {
      q: 'Can the report be made accessible for assistive technology?',
      a: 'Yes. We produce tagged PDFs with proper headings, reading order and alternative text. Plan for it at the start, not after print approval.',
    },
  ],
  closingHeading: 'Tell us about your report',
  closing:
    'Send your year-end, your tabling or publication date, and a copy of any previous report. We will set up a video call, propose a plan and send a fixed quote.',
};

export default page;
