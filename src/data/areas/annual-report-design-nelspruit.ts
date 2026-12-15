import type { AreaPage } from '@/data/area-pages';

/**
 * Annual report design, Mbombela (Nelspruit). Served REMOTELY from the
 * Pretoria studio: no office, staff or routine visits in Mpumalanga.
 * On-site visits only by arrangement, quoted separately. Do not copy this
 * entry for another city.
 */
const page: AreaPage = {
  kind: 'annual-report',
  coverage: 'remote',
  province: 'Mpumalanga',
  slug: 'annual-report-design-nelspruit',
  placeName: 'Mbombela (Nelspruit)',
  linkLabel: 'Annual report design in Mbombela',
  metaTitle: 'Annual Report Design Mbombela (Nelspruit) | WL CreationX',
  metaDescription:
    'Annual report design for Mbombela and Mpumalanga growers, tourism businesses, municipalities and forestry companies, run remotely from our Pretoria studio.',
  eyebrow: 'The Lowveld · about three and a half hours from our studio',
  h1: 'Annual Report Design in Mbombela (Nelspruit)',
  lead:
    'Fruit and nut growers, packhouses, timber companies, lodges near the Kruger and the municipalities of the Lowveld all publish something at year-end. WL CreationX designs those reports, and the sustainability pages and charts their buyers ask for, working remotely from a studio in Pretoria.',
  ctaLabel: 'Get a Mbombela report quote',
  quickFacts: [
    { label: 'Nearest studio', value: 'Pretoria, about 3.5 hours away' },
    { label: 'Planning', value: 'Around your harvest or peak season' },
    { label: 'Print', value: 'Couriered, or files for a Mpumalanga printer' },
  ],
  introHeading: 'Reporting for farms, forests and the commercial centre of the Lowveld',
  intro: [
    'Mbombela is Mpumalanga’s capital and the commercial centre of the Lowveld. Its economy rests on subtropical fruit, forestry and timber, agri-processing, and tourism fed by the Kruger National Park and the surrounding reserves. Municipalities and provincial bodies make up the public side of the reporting market.',
    'Many of these organisations report to people far from the Lowveld: export buyers, retail customers, funders and head offices. Growers are asked about water, labour, chemicals and traceability. Tourism groups are asked about conservation and community benefit. In each case the report is a way of showing that the operation is well run, and the design has to make that evidence easy to find.',
    'Most Lowveld clients would rather not lose a day to the drive, and they do not have to. We hold the briefing on video, send each draft as a numbered PDF your team can comment on from the farm office or the lodge, and either courier the printed copies from Gauteng or pass press files to a printer in Mpumalanga.',
  ],
  servicesHeading: 'Reporting services for Mbombela organisations',
  servicesIntro:
    'Lowveld reports are often read by buyers overseas, so the list leans towards evidence: the report, its sustainability data, and charts that compare one season with the next.',
  services: [
    {
      title: 'Grower, timber and municipal annual reports',
      priceId: 'annual-report-large',
      body:
        'Built for an exporter, a forestry group or a local municipality that needs operations, governance and the full statements in one book. We work from your accountants’ own files, and the price follows the number of pages.',
      href: '/pricing/annual-report-design-and-print-pretoria',
      linkLabel: 'Annual report price bands',
    },
    {
      title: 'Sustainability reports for export buyers',
      priceId: 'esg-report',
      body:
        'Retailers and importers want to see water use, labour practices, land and community projects. Packhouses, plantations and lodges can collect that evidence into a separate document that a buyer can read in one sitting.',
      href: '/pricing/sustainability-esg-report-design-services-pretoria',
      linkLabel: 'ESG report design',
    },
    {
      title: 'Season-on-season chart set',
      priceId: 'data-visualisation',
      body:
        'Yields, export volumes, rainfall and occupancy drawn in one style, so this season sits next to the last few without anyone redrawing old charts. The same set works in the report, the slides and the website.',
      href: '/pricing/infographic-data-visualization-design-pretoria',
      linkLabel: 'Chart set pricing',
    },
    {
      title: 'Orchard, mill and reserve explainers',
      priceId: 'infographic',
      body:
        'One page that walks a reader from blossom to export container, from plantation to sawn board, or around the conservation area a lodge supports.',
      href: '/pricing/infographic-data-visualization-design-pretoria',
      linkLabel: 'Single infographic',
    },
    {
      title: 'Profiles for buyers and tour operators',
      priceId: 'company-profile',
      body:
        'A packhouse introducing itself to a new importer, or a lodge group presenting to tour operators, needs capacity, standards and history in a few well-made pages.',
      href: '/company-profile-design-pretoria',
      linkLabel: 'Company profile design',
    },
  ],
  districtsHeading: 'Where Mbombela’s reports come from',
  districtsIntro:
    'Whether the client sits in town or out among the orchards, we work with them the same way. These notes say what each part of the area tends to publish.',
  districts: [
    {
      name: 'Central Mbombela and the provincial offices',
      note: 'The provincial government and the municipality. Long reports on a fixed outline, heavy on performance tables.',
    },
    {
      name: 'Riverside and the commercial parks',
      note: 'Regional offices of national companies, consultancies and corporate services. Profiles and short reviews for shareholders.',
    },
    {
      name: 'West Acres and the retail nodes',
      note: 'Property owners, retailers and service businesses. Reports for investors and tenants.',
    },
    {
      name: 'The Lowveld farms and packhouses',
      note: 'Fruit growers and packers in the Crocodile and Sabie river valleys. Reports built around the season, and ESG figures for buyers abroad.',
    },
    {
      name: 'The timber and processing areas',
      note: 'Plantations, sawmills and manufacturers. Safety, production and environmental figures.',
    },
  ],
  industriesHeading: 'Advice for Mpumalanga’s reporting sectors',
  industries: [
    {
      name: 'Fruit growers, packers and exporters',
      body:
        'Tell the reader which harvest the numbers describe before showing them. Water, labour and traceability each deserve a page, and certifications should appear only if you actually hold them.',
    },
    {
      name: 'Tourism, lodges and hospitality',
      body:
        'Guests and investors both want to know the place is looked after. Put conservation and community work in numbers and named projects, and track occupancy and revenue on one chart that stays the same each year.',
    },
    {
      name: 'Forestry and timber processors',
      body:
        'Draw the chain from seedling to finished product once, then hang the figures on it. Safety and environmental data belong near the front, in units that do not change between editions.',
    },
    {
      name: 'Municipalities and provincial bodies',
      body:
        'Keep the outline you are given and add a short overview that a resident in Kanyamazane or White River could follow. siSwati or isiZulu summaries are worth considering where they would actually be read.',
    },
  ],
  localWork: [],
  processHeading: 'Producing a Mbombela report around the season',
  process: [
    {
      title: 'Map the busy weeks first',
      body: 'Harvest, packing and peak tourist season leave reviewers with no time. The opening call marks those weeks on the calendar, and the deadlines for draft content and sign-off are set around them.',
    },
    {
      title: 'Settle the design early',
      body: 'Before the season peaks, a cover and a few inside pages are agreed on a call, so the layout can continue while your people are in the orchards.',
    },
    {
      title: 'Proofs that fit a short attention window',
      body: 'Each round is a numbered PDF with every change listed, so a manager can check it in one sitting between packing shifts.',
    },
    {
      title: 'Copies to the Lowveld',
      body: 'Printing is bought from trade printers and quoted on its own. Boxes are couriered to Mbombela, or a local printer receives press files, and a screen PDF goes out for buyers abroad.',
    },
  ],
  faqs: [
    {
      q: 'Can someone photograph our packhouse or lodge for the report?',
      a: 'Our studio is in Pretoria on Bancor Avenue, and we have no office or staff in Mpumalanga, so normal meetings run on video and phone. A photography visit can be arranged by agreement, with the travel costed and agreed with you first.',
    },
    {
      q: 'Our financial year does not match our season. How do we handle that?',
      a: 'Name the season at the top of the operations section and give it its own timeline next to the financial year in the charts. That is a layout decision we can help with; the accounting treatment stays with your auditors.',
    },
    {
      q: 'When should we start if our busy season ends just before the deadline?',
      a: 'Earlier than feels necessary. Agree the plan and the design before the season starts, so only the final figures and approvals are left for afterwards. Tell us the publication date on the first call and we will say honestly whether it can be met.',
    },
    {
      q: 'Can you lay out the traceability and labour data our buyers ask for?',
      a: 'We chart and lay out whatever you supply. Where the figures come from, and any claims made about them, remain your responsibility, and we do not provide assurance.',
    },
  ],
  closingHeading: 'Tell us about your season and your report',
  closing:
    'Let us know when your season runs, when the report is due and what you published last year. We will set up a call and send back a schedule and a fixed quote.',
};

export default page;
