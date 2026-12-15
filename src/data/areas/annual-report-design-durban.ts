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
  eyebrow: 'Durban, Umhlanga and the KZN coast · studio in Pretoria',
  h1: 'Annual Report Design in Durban',
  lead:
    'Durban’s annual reports come from the harbour, the factories along the N3, the sugar and agri-processing groups on the coast, the city’s public bodies and a long list of family-owned companies. We design them, typeset the financial statements and prepare the print and online editions, working with Durban clients by video call from our Pretoria studio.',
  ctaLabel: 'Get a Durban report quote',
  quickFacts: [
    { label: 'Studio', value: 'Pretoria; Durban work is remote' },
    { label: 'First reports', value: 'Help with the content plan' },
    { label: 'Printing', value: 'Couriered, or press files for a KZN printer' },
  ],
  introHeading: 'From the first formal report to the twentieth',
  intro: [
    'Durban’s reporting market is unusually mixed. There is the port and the logistics trade around it, manufacturers in Pinetown and the southern industrial areas, sugar and agri-processing groups along the coast, municipal and provincial bodies in the city, and a good number of family-owned companies that have grown large enough for lenders, partners or new shareholders to expect proper annual reporting.',
    'That last group is where a designer can be most useful. A company moving from a management-accounts pack to its first published annual report has to decide what the document is for, who will read it and how much to disclose, and the layout choices follow from those answers. We help shape the content plan as well as design it, while the accounting and legal judgements stay with your auditors and advisers.',
    'None of this needs a meeting in Umhlanga. We talk through the plan on video, your team marks up each PDF round, and when the report is final the copies are either printed by a trade printer in Gauteng and sent down by courier, or handed to a KwaZulu-Natal printer as press-ready files.',
  ],
  servicesHeading: 'Reporting services for Durban organisations',
  servicesIntro:
    'The report itself first, then the pieces a Durban group usually needs around it: explainers for an operation, customer-facing ESG data, a profile for the year before a first report, and lighter files for the web.',
  services: [
    {
      title: 'Full annual reports for groups and public bodies',
      priceId: 'annual-report-large',
      body:
        'For a freight group, a manufacturer or a municipal entity whose report carries operational chapters and the complete audited statements. We import the statements from your accountants’ files, and the page band sets the price.',
      href: '/pricing/annual-report-design-and-print-pretoria',
      linkLabel: 'Page-band rates',
    },
    {
      title: 'Integrated reports for Umhlanga head offices',
      priceId: 'integrated-report',
      body:
        'Listed and large private groups that report on their business model, capitals and material matters. The content volume varies so much between groups that this is always priced after a scoping call.',
      href: '/pricing/annual-report-design-and-print-pretoria',
      linkLabel: 'How integrated reports are scoped',
    },
    {
      title: 'Explainers for a terminal, mill or plant',
      priceId: 'infographic',
      body:
        'A single drawing that shows a container’s route from quay to depot, the steps between cane delivery and refined sugar, or the line inside a Pinetown factory.',
      href: '/pricing/infographic-data-visualization-design-pretoria',
      linkLabel: 'Infographic design',
    },
    {
      title: 'ESG reports for export customers',
      priceId: 'esg-report',
      body:
        'Coastal manufacturers and processors are asked by overseas buyers and lenders for effluent, water, energy and safety figures. This report gives that data its own document.',
      href: '/pricing/sustainability-esg-report-design-services-pretoria',
      linkLabel: 'Sustainability report rates',
    },
    {
      title: 'A profile before the first report',
      priceId: 'company-profile',
      body:
        'A family company that is not ready to publish a full report can still show a bank or an empowerment partner how it is run: operations, leadership and the board, in a profile priced per page.',
      href: '/company-profile-design-pretoria',
      linkLabel: 'Company profile design',
    },
    {
      title: 'Web and email editions',
      priceId: 'digital-editions',
      body:
        'A heavy print PDF does not suit an inbox. You receive a master file plus lighter versions sized for your website and for email, in every language the report appears in.',
      href: '/pricing/interactive-digital-publication-interactive-pdf-design-pretoria',
      linkLabel: 'Digital publication versions',
    },
  ],
  districtsHeading: 'Durban business districts and the reports they produce',
  districtsIntro:
    'From Umhlanga to Pinetown, the arrangement is the same remote one. What changes is the kind of report each area tends to produce.',
  districts: [
    {
      name: 'Umhlanga Ridge and Ridgeside',
      note: 'Head offices of financial, property and corporate groups in the newer towers. Integrated reports and investor material.',
    },
    {
      name: 'Durban CBD',
      note: 'City and provincial offices, long-established corporate headquarters, law practices and professional bodies. Public reports built to a set outline.',
    },
    {
      name: 'The port precinct and Maydon Wharf',
      note: 'Shipping lines, freight forwarders, warehouses and harbour services. Volumes, safety records and route maps.',
    },
    {
      name: 'Westville',
      note: 'Insurers, engineers and healthcare groups in the N3 office parks, with a university campus nearby. Annual reports and reviews for stakeholders.',
    },
    {
      name: 'La Lucia',
      note: 'Investment companies, family offices and professional firms on La Lucia Ridge. Short, carefully finished reports for shareholders and trustees.',
    },
    {
      name: 'Pinetown and the inland industrial areas',
      note: 'Packaging, food, engineering and other manufacturing along the N3. Often a company’s first annual report, or the ESG pages a customer asked for.',
    },
  ],
  industriesHeading: 'Advice for Durban’s reporting sectors',
  industries: [
    {
      name: 'Port, freight and logistics',
      body:
        'A shipper reading your report wants to know you can carry their volume safely. Chart tonnage or containers on the same axis year after year, draw the depot network as a map, and give incidents a clear page of their own.',
    },
    {
      name: 'Sugar, agri-processing and food manufacturing',
      body:
        'A milling season rarely lines up with the financial year, so say which season the figures belong to on the first operational page. Growers, water and energy deserve full sections, not a paragraph near the back.',
    },
    {
      name: 'Municipalities and provincial entities',
      body:
        'Councillors, oversight committees and residents all open the same document. Leave the required outline intact, add an overview in everyday language at the front, and give the summary an isiZulu edition if your residents would read one.',
    },
    {
      name: 'Family-owned groups',
      body:
        'Settle early whether the report is mainly for a bank, a minority shareholder, a partner or the next generation, because that shapes how much goes in. A modest first edition with a design that can grow is easier than a thick one you cannot sustain.',
    },
  ],
  localWork: [],
  processHeading: 'Producing a Durban report, from the first call',
  process: [
    {
      title: 'Plan the content before the pages',
      body: 'For a company publishing its first report, the first call or two are about purpose and contents rather than design. We turn the answers into a list of sections, each with someone on your side responsible for it.',
    },
    {
      title: 'Agree the look on a few spreads',
      body: 'An opening spread, an operations spread and a statements page are shared as a PDF and discussed on a call. Changes are easy at this point; later they ripple through every page.',
    },
    {
      title: 'Lay out, correct, swap in audited numbers',
      body: 'Each round of proofs carries a version number and your comments. Draft financials hold the place until the auditors sign, then the final figures go in as one controlled change.',
    },
    {
      title: 'Release in Durban',
      body: 'Printed copies come by courier from a Gauteng trade printer, or a printer in KwaZulu-Natal gets press files. The web and email editions are released alongside them.',
    },
  ],
  faqs: [
    {
      q: 'This is our first proper annual report. Where do we begin?',
      a: 'With last year’s statements, the names of the people who approve the report and a clear idea of who reads it. From those we suggest a section list and a sensible length. Your directors and auditors decide what is disclosed; we make the agreed content readable.',
    },
    {
      q: 'Can you come and photograph our plant or terminal?',
      a: 'Our only studio is in Pretoria, on Bancor Avenue, and nobody on the team is based in KwaZulu-Natal, so meetings happen on video. A photography visit to a Durban site can be arranged by agreement, with the travel costed and agreed with you first.',
    },
    {
      q: 'We would rather print in Durban. Is that possible?',
      a: 'Yes. We prepare press-ready files to your printer’s specification. If you prefer us to arrange it, a trade printer in Gauteng produces the run and it is couriered to you. Printing is quoted separately either way.',
    },
    {
      q: 'Can the summary be published in isiZulu as well?',
      a: 'Yes. Supply the translation or have it quoted as a separate item, and the isiZulu pages are set in the same design, with their own web and email files.',
    },
    {
      q: 'Will residents using screen readers be able to read the online report?',
      a: 'They can if you add an accessible PDF: tagged headings, a set reading order and alt text for each chart. It is scoped into your quote, and it is far easier to plan from the start than to add after printing.',
    },
  ],
  closingHeading: 'Tell us about your report',
  closing:
    'Whether this is your first report or your fifteenth, send what you have from last year and the date the new one is due. We will arrange a call and come back with a plan and a fixed quote.',
};

export default page;
