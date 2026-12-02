import type { AreaPage } from '@/data/area-pages';

/**
 * Annual report design, Durban. Served REMOTELY from the Pretoria studio:
 * no office, staff or routine visits in KwaZulu-Natal. On-site visits only by
 * arrangement, quoted separately. Do not copy this entry for another city.
 */
const page: AreaPage = {
  kind: 'annual-report',
  coverage: 'remote',
  province: 'KwaZulu-Natal',
  slug: 'annual-report-design-durban',
  placeName: 'Durban',
  linkLabel: 'Annual report design in Durban',
  metaTitle: 'Annual Report Design Durban | WL CreationX',
  metaDescription:
    'Annual and integrated report design for Durban and Umhlanga companies, public bodies and family groups: AFS typesetting, infographics and print, run remotely.',
  eyebrow: 'Durban & KwaZulu-Natal · remote from Pretoria',
  h1: 'Annual Report Design in Durban',
  lead:
    'WL CreationX designs annual reports, integrated reports and financial statements for logistics, manufacturing, agri-processing and public-sector organisations in Durban, Umhlanga and the surrounding metro. The studio is in Pretoria, so Durban projects run remotely, with printed reports couriered down or press files sent to your printer.',
  ctaLabel: 'Get a Durban report quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria, no Durban office' },
    { label: 'Proofs', value: 'Numbered, marked-up PDFs' },
    { label: 'Founded', value: '2013' },
  ],
  introHeading: 'From the first formal report to the twentieth',
  intro: [
    'Durban’s reporting market is unusually mixed. There is the port and the logistics trade around it, manufacturers in Pinetown and the southern industrial areas, sugar and agri-processing groups along the coast, municipal and provincial bodies in the city, and a good number of family-owned companies that have grown large enough for lenders, partners or new shareholders to expect proper annual reporting.',
    'That last group is where a designer can be most useful. A company moving from a management-accounts pack to its first published annual report has to decide what the document is for, who will read it and how much to disclose, and the layout choices follow from those answers. We help shape the content plan as well as design it, while the accounting and legal judgements stay with your auditors and advisers.',
    'The studio is in Pretoria and every Durban report is run from there. Video calls and email carry the briefings and reviews, and the proofs are marked-up PDFs. Printing is bought in from trade printers, so finished copies can be produced in Gauteng and couriered to you, or supplied as press-ready files to a KwaZulu-Natal printer of your choosing.',
  ],
  servicesHeading: 'Reporting services for Durban organisations',
  servicesIntro:
    'Arranged from the core report to the material that travels alongside it.',
  services: [
    {
      title: 'Annual reports with full financials',
      priceId: 'annual-report-large',
      body:
        'A company or public body whose report carries complete financial statements alongside governance and operational sections. Pricing follows the page band, and the statements come from your finance team’s working files.',
      href: '/pricing/annual-report-design-and-print-pretoria',
      linkLabel: 'Annual report design and print',
    },
    {
      title: 'Integrated reports',
      priceId: 'integrated-report',
      body:
        'For listed groups, larger private companies and entities that have adopted integrated reporting, covering the business model, material matters and risk. We scope these on a call, since the volume of content drives the work.',
      href: '/pricing/annual-report-design-and-print-pretoria',
      linkLabel: 'Integrated report scope',
    },
    {
      title: 'Operational infographics',
      priceId: 'infographic',
      body:
        'Single-subject graphics that explain an operation at a glance: how cargo moves through a terminal, the stages from cane to refined sugar, a production line or a distribution network.',
      href: '/pricing/infographic-data-visualization-design-pretoria',
      linkLabel: 'Infographic design',
    },
    {
      title: 'Sustainability and ESG reports',
      priceId: 'esg-report',
      body:
        'For manufacturers and agri-processors whose emissions, water, energy, effluent and safety data is increasingly requested by customers, lenders and export buyers, not only shareholders.',
      href: '/pricing/sustainability-esg-report-design-services-pretoria',
      linkLabel: 'ESG report design',
    },
    {
      title: 'Company profiles as a first step',
      priceId: 'company-profile',
      body:
        'For a family group not yet ready for a full annual report, a well-structured profile covering operations, leadership and governance can bridge the gap with banks, empowerment partners and major customers.',
      href: '/company-profile-design-pretoria',
      linkLabel: 'Company profile design',
    },
    {
      title: 'Results and AGM presentations',
      priceId: 'powerpoint',
      body:
        'Board, council and funder briefings and AGM slides that reuse the report’s own charts, so the figures on screen match the figures on the page.',
      href: '/pricing/presentation-design-services-pretoria',
      linkLabel: 'Presentation design',
    },
    {
      title: 'Digital editions',
      priceId: 'digital-editions',
      body:
        'A high-resolution master PDF, a compressed version sized for your website and a further compressed version sized for email, supplied for each language edition.',
      href: '/pricing/interactive-digital-publication-interactive-pdf-design-pretoria',
      linkLabel: 'Digital publication versions',
    },
  ],
  districtsHeading: 'Durban business districts and the reports they produce',
  districtsIntro:
    'Distance makes no difference to the work. The notes cover the organisations clustered in each area and what their reports usually need.',
  districts: [
    {
      name: 'Umhlanga Ridge and Ridgeside',
      note: 'Corporate head offices, financial services firms and property groups in the newer office towers. Integrated reports and polished investor material.',
    },
    {
      name: 'Durban CBD',
      note: 'Municipal and provincial offices, older corporate headquarters, legal practices and professional bodies. Public-sector reports with prescribed structures.',
    },
    {
      name: 'The port precinct and Maydon Wharf',
      note: 'Shipping, freight forwarding, warehousing and port-services companies around the harbour. Throughput data, safety figures and network maps.',
    },
    {
      name: 'Westville',
      note: 'Office parks along the N3 with insurers, engineering firms and healthcare groups, and a university campus close by. Annual reports and stakeholder reviews.',
    },
    {
      name: 'La Lucia',
      note: 'Professional firms, investment companies and family offices in the La Lucia Ridge office estate. Smaller, carefully produced reports for shareholders and trustees.',
    },
    {
      name: 'Pinetown and the inland industrial areas',
      note: 'Manufacturing, packaging, food processing and engineering along the N3 corridor. First-time annual reports and ESG data for customers and lenders.',
    },
  ],
  industriesHeading: 'Advice for Durban’s reporting sectors',
  industries: [
    {
      name: 'Port, freight and logistics',
      body:
        'Readers want evidence of capacity and reliability. Show volumes over several years in one consistent chart, map your network instead of listing depots, and keep safety and incident figures prominent; burying them reads as evasion.',
    },
    {
      name: 'Sugar, agri-processing and food manufacturing',
      body:
        'Explain the season and crop cycle before the numbers, because a milling or harvest season may not match your financial year. Grower and community relationships, water and energy matter to your readers, so give them proper sections rather than a closing page.',
    },
    {
      name: 'Municipalities and provincial entities',
      body:
        'Councillors, oversight committees and residents read the same report for different reasons. The required structure stays, a short plain-language overview goes at the front, and the performance section uses the same symbols for achieved, partly achieved and not achieved throughout. An isiZulu version of the summary is worth considering.',
    },
    {
      name: 'Family-owned groups',
      body:
        'Decide early who the report is for: a bank, a minority shareholder, an empowerment partner, the next generation of the family. That decides how much to disclose. Start lean, adopt a design system you can grow into, and make the board and governance pages describe how decisions are actually made.',
    },
  ],
  localWork: [],
  processHeading: 'Producing a Durban report, from the first call',
  process: [
    {
      title: 'Content plan by video call',
      body: 'We start with who reads the report and what it must contain, then build a page-by-page plan with owners and dates. For a first-time report this may take two calls rather than one.',
    },
    {
      title: 'Design system on five pages',
      body: 'Five pages go out as a PDF and are discussed on a call: a cover, a section opener, a narrative spread, a data spread and a financial statement page. They set the rules for everything that follows.',
    },
    {
      title: 'Typesetting and correction rounds',
      body: 'Narrative and financials are laid out from the final files your finance team and auditors approve. Corrections come back as comments on numbered PDF proofs, and the final audited figures replace the drafts in a single tracked update.',
    },
    {
      title: 'Print through a trade printer, or press files for Durban',
      body: 'Trade printers do the printing, and it is quoted separately. Copies are couriered to your office, or press-ready files go to your local printer. Any accessible PDF and the online edition are prepared alongside the print files.',
    },
  ],
  faqs: [
    {
      q: 'Do you have someone based in Durban we can call on?',
      a: 'No. Nobody on our team is based in KwaZulu-Natal, and WL CreationX works from one place, the Pretoria studio on Bancor Avenue. Video calls, phone and email cover the day-to-day. If a site visit is needed, for example to photograph an operation, it can be arranged by agreement, with the travel costed and agreed with you first.',
    },
    {
      q: 'This is our first proper annual report. Where do we begin?',
      a: 'With last year’s financial statements, a list of the people who must approve the report, and a clear idea of who will read it. From that we can propose a page plan and a sensible length. What to disclose is a decision for your directors and auditors; our part is making the agreed content clear and readable.',
    },
    {
      q: 'Can you set our financial statements from the files the auditors send?',
      a: 'Yes. Send the files themselves rather than a PDF wherever possible, because they can be imported and styled without retyping. A PDF alone is workable too, though each figure then needs an extra check.',
    },
    {
      q: 'How should we plan the schedule?',
      a: 'Count backwards from the date the audit opinion is expected, and allow for content and approvals, which take more time than layout, so the schedule depends heavily on how quickly your reviewers respond. Tell us your publication or AGM date at the start and we will say honestly whether it is realistic.',
    },
    {
      q: 'Can the report be printed and delivered to Durban?',
      a: 'Yes. We buy printing in from trade printers, so the print run can be produced in Gauteng and couriered to your address, or we prepare press-ready files for a Durban printer if you prefer to keep printing local. Printing is quoted separately.',
    },
    {
      q: 'Will the online version work for people using assistive technology?',
      a: 'It can. An accessible PDF is tagged, with proper headings, a correct reading order and alternative text, which matters particularly for public bodies whose reports are downloaded by residents. It can be added and is scoped in your quote. Plan for it at the start of the project, not after print approval.',
    },
  ],
  closingHeading: 'Tell us about your report',
  closing:
    'Send your year-end, your publication or AGM date and a copy of any previous report or financial statements. We will set up a video call, propose a plan and send a fixed quote.',
};

export default page;
