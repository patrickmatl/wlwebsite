// Supporting content and FAQ for the Project Showcase page (rendered below the portfolio grid)
//
// This file is bundled with the client page that imports it, so it must not import pricing.ts.
// That is why no rand amount appears in the answers below: they point to the pages that carry the prices.
import Link from 'next/link';
import { BUSINESS } from '@/data/business';

export const portfolioFaqs: { question: string; answer: string }[] = [
  {
    question: 'What types of projects are featured in your portfolio?',
    answer:
      'Logo design and packaging design. We also design brand identities, marketing materials and websites, and each of those services has its own page with published prices, listed on our pricing page.',
  },
  {
    question: 'How does WL CreationX approach logo design?',
    answer:
      'We start with a brief: what the business does, who it sells to and where the logo will be used most. You then choose from two, four or six original concepts, depending on the option you pick, and two rounds of changes are built into the quoted price. The logo design page lists every option and what comes with it.',
  },
  {
    question: 'Do you design product packaging?',
    answer:
      'Yes: labels, sleeves, folding cartons and product ranges. We design on the dieline your printer or packaging supplier gives us, and for a folding carton we build the structural dieline to the printer\'s specification, so the artwork fits the pack you are buying. Prices are on the packaging design page.',
  },
  {
    question: 'Do you also offer web design and other services?',
    answer:
      'Yes. Besides logo and packaging design we offer website design, brand identity, digital marketing, photography and videography. Each has its own page on this site.',
  },
  {
    question: 'Are revisions included in your design process?',
    answer:
      'Yes. Two rounds of changes are built into the quoted price. Brand identity packages list their own number of revision rounds, and a further round can be added if you need one.',
  },
  {
    question: 'How do project timelines work?',
    answer:
      'We do not publish a standard timeline. The schedule is confirmed when the 50% deposit books the job, and how long a job takes depends on its scope and on how quickly your content and feedback reach us.',
  },
  {
    question: 'Can you work with startups and small businesses?',
    answer:
      'Yes. Prices are published, so a business of any size can see what a service costs before it gets in touch. A new business can start with a single logo or with the Startup brand package, which is listed with its price on the service bundles page.',
  },
  {
    question: 'Do you only work with businesses in Pretoria?',
    answer:
      'No. The studio is in Waterkloof Glen, Pretoria, and we meet clients in person there. For businesses elsewhere in South Africa the work is remote: briefs, feedback and delivery all happen online. On-site work outside Pretoria is by arrangement, with travel costed and agreed with you first.',
  },
  {
    question: 'How do I get started with WL CreationX?',
    answer:
      `Send a short description of the project through the contact page, email ${BUSINESS.email} or call ${BUSINESS.phoneDisplay}. We come back with a quote for the work.`,
  },
];

export default function PortfolioSeoContent() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-4 pt-12 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-a:text-[#FFD700] prose-strong:text-white">
        <h2>Prices for work like this</h2>
        <p>
          Logo design has four fixed prices on the <Link href="/logo-design-pretoria">logo design</Link> page.
          Complete identities, with letterhead and email signatures, are on the{' '}
          <Link href="/branding-solutions-pretoria">brand identity</Link> page, and labels and cartons are on
          the <Link href="/pricing/packaging-design-pretoria">packaging design</Link> page. If you are not sure
          which one fits, <Link href="/get-in-touch-pretoria">get in touch</Link> and we will tell you.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 prose prose-invert prose-headings:font-syne prose-headings:text-[#FFD700] prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white">
        <h2>Frequently Asked Questions</h2>
        {portfolioFaqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </section>
    </>
  );
}
