"use client";

import HeroSection from "./HeroSection";
import Link from "next/link";
import FAQAccordion from "./FAQ/FAQAccordion";
import GoogleReviews from "./GoogleReviews";
import { homeFaqs } from "@/data/homeFaqs";
import { BUSINESS } from '@/data/business';

export default function HomeContent() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden perspective-1000">
      {/* Hero Section (Visible Content) */}
      <HeroSection
        headline="Graphic Design Company in Pretoria"
        title="Design"
        subtitle="Agency"
        description="Graphic design agency in Pretoria — branding, websites, video and photography for businesses across South Africa since 2013."
      />

      {/* Defer below-the-fold work from initial render */}
      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '1200px' }}>
      {/* Visual Content Sections */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-syne font-semibold mb-4 text-[#FFD700] opacity-90">
            Your Pretoria Design Studio Since 2013
          </h2>
          <p className="mb-4 text-neutral-300 text-base leading-relaxed">
            Welcome to <Link href="/" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">WL CreationX</Link>, a graphic design studio in Pretoria, South Africa. We have designed logos, brand identities, packaging and websites here since 2013. Explore our
            <Link href="/branding-solutions-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]"> branding solutions</Link> and
            <Link href="/visual-communication-services-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]"> visual communication services</Link> tailored for Pretoria.
          </p>
          <p className="text-neutral-300 text-base leading-relaxed mb-6">
            {/* "As one of the top graphic design companies in Pretoria" was an
                unverifiable ranking claim of exactly the kind this domain was
                penalised for. Replaced with what can be evidenced: how long the
                studio has traded, and what it has actually delivered. */}
            We are a working studio rather than a network of freelancers — thirteen years of{' '}
            <Link href="/pricing" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">graphic design in Pretoria</Link>,
            and the work goes out under one roof. From <Link href="/branding-solutions-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">branding</Link> and <Link href="/pricing/graphic-design-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">logo design</Link> to <Link href="/pricing/website-design-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">web design</Link>, packaging and marketing material, you can see the finished results in our{' '}
            <Link href="/project-showcase-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">project showcase</Link> before you commit to anything.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <Link href="/branding-solutions-pretoria" className="group">
              <div className="bg-black/50 p-6 rounded-lg hover:bg-black/70 transition-all">
                <h3 className="text-2xl font-syne font-bold mb-4 text-[#FFD700]">Branding Solutions</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  Build a memorable brand presence with Pretoria-focused strategy and design. We craft complete identities — logos, color systems, typography, and guidelines — that connect with local audiences and scale across print and digital.
                </p>
              </div>
            </Link>
            <Link href="/visual-communication-services-pretoria" className="group">
              <div className="bg-black/50 p-6 rounded-lg hover:bg-black/70 transition-all">
                <h3 className="text-2xl font-syne font-bold mb-4 text-[#FFD700]">Web & Visual Communication</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  Engage Pretoria customers with fast, responsive websites and targeted visual content. We design UX-focused sites, landing pages, and campaign assets that improve conversions and SEO visibility in Gauteng.
                </p>
              </div>
            </Link>
            <Link href="/branding-solutions-pretoria" className="group">
              <div className="bg-black/50 p-6 rounded-lg hover:bg-black/70 transition-all">
                <h3 className="text-2xl font-syne font-bold mb-4 text-[#FFD700]">Logo Design</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  Distinctive logos that feel at home in Pretoria’s market. We translate your story into a versatile mark with strong typography and scalable geometry.
                </p>
              </div>
            </Link>
            <Link href="/visual-communication-services-pretoria" className="group">
              <div className="bg-black/50 p-6 rounded-lg hover:bg-black/70 transition-all">
                <h3 className="text-2xl font-syne font-bold mb-4 text-[#FFD700]">Print Design</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  High-impact brochures, flyers, posters, and packaging designed for Pretoria audiences.
                </p>
              </div>
            </Link>
          </div>
          <div className="mt-12 text-center">
            <Link href="/get-in-touch-pretoria" className="inline-block bg-[#FFD700] text-black px-8 py-3 rounded-full font-bold hover:bg-[#FFD700]/90 transition-all">
              Get Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* How We Work: Process Strip */}
      <section className="py-16 px-4 bg-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-syne font-semibold mb-4 text-[#FFD700] opacity-90">
            How We Work
          </h2>
          <p className="mb-8 text-neutral-300 text-base leading-relaxed">
            Every project follows the same five steps, so you always know where things stand and what it will cost before we start.
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <li className="bg-zinc-900/50 p-5 rounded-lg border border-[#FFD700]/20">
              <span className="block text-[#FFD700] font-syne font-bold text-lg mb-2">1</span>
              <h3 className="text-white font-semibold text-sm mb-1">Consultation &amp; Fixed Quote</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">We discuss your brief and give you a fixed quote — no surprises later.</p>
            </li>
            <li className="bg-zinc-900/50 p-5 rounded-lg border border-[#FFD700]/20">
              <span className="block text-[#FFD700] font-syne font-bold text-lg mb-2">2</span>
              <h3 className="text-white font-semibold text-sm mb-1">Research &amp; Strategy</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">We look at your market, audience, and competitors before any design work begins.</p>
            </li>
            <li className="bg-zinc-900/50 p-5 rounded-lg border border-[#FFD700]/20">
              <span className="block text-[#FFD700] font-syne font-bold text-lg mb-2">3</span>
              <h3 className="text-white font-semibold text-sm mb-1">Concept Development</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">You receive initial concepts with the thinking behind each one explained.</p>
            </li>
            <li className="bg-zinc-900/50 p-5 rounded-lg border border-[#FFD700]/20">
              <span className="block text-[#FFD700] font-syne font-bold text-lg mb-2">4</span>
              <h3 className="text-white font-semibold text-sm mb-1">Refinement</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">Two revision rounds to fine-tune your chosen concept until it's right.</p>
            </li>
            <li className="bg-zinc-900/50 p-5 rounded-lg border border-[#FFD700]/20">
              <span className="block text-[#FFD700] font-syne font-bold text-lg mb-2">5</span>
              <h3 className="text-white font-semibold text-sm mb-1">Handover</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">Final files delivered in open formats you can use anywhere, with any supplier.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* One Studio for the Whole Job */}
      <section className="py-16 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-syne font-semibold mb-4 text-[#FFD700] opacity-90">
            One Studio for the Whole Job
          </h2>
          <p className="mb-4 text-neutral-300 text-base leading-relaxed">
            Design, web, video, and photography all sit under one roof at our Pretoria studio. That means your logo, website, product photos, and promotional video come from the same team, share the same brand thinking, and don't need three separate briefs.
          </p>
          <p className="mb-6 text-neutral-300 text-base leading-relaxed">
            Start with <Link href="/pricing/graphic-design-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">graphic design</Link> or a full <Link href="/branding-solutions-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">brand identity</Link>, then add <Link href="/pricing/website-design-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">website design</Link>, <Link href="/videography-services-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">video production</Link>, or <Link href="/photography-services-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">photography</Link> as your project grows — everything stays consistent because one studio holds the whole picture.
          </p>
        </div>
      </section>

      {/*
        Two questions every enquiry opens with — what it costs, and what is
        actually included — answered on the page instead of behind a form. The
        figures are the real published ones from src/data/pricing.ts, so this
        section and the quoting agent cannot drift apart.
      */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-syne font-semibold mb-4 text-[#FFD700] opacity-90">
            What Design Costs in Pretoria
          </h2>
          <p className="mb-4 text-neutral-300 text-base leading-relaxed">
            Most studios make you ask. We publish every price. A logo starts at
            R2,080 for two original concepts and runs to R4,160 for six, so the
            number moves with how many directions you want to choose between
            rather than with how big your company looks. A{' '}
            <Link href="/branding-solutions-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">
              full brand identity
            </Link>{' '}
            — logo, colour system, typography, stationery — starts at R6,683, and a{' '}
            <Link href="/pricing/website-design-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">
              business website
            </Link>{' '}
            at R8,980. Packaging for a single product is R4,850. Every one of
            those is on our{' '}
            <Link href="/pricing" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">
              pricing page
            </Link>{' '}
            with what it includes, and the quote you get back will use the same
            figures.
          </p>
          <p className="mb-6 text-neutral-300 text-base leading-relaxed">
            Where a job genuinely cannot be priced from a list — a multi-language
            annual report, an e-commerce build, a native app — we say so and scope
            it properly rather than guessing at a number we would later have to
            revise.
          </p>

          <h3 className="text-xl font-syne font-semibold mb-3 text-white">
            What every project includes
          </h3>
          <ul className="mb-4 space-y-2 list-disc pl-5 marker:text-[#FFD700] text-neutral-300 text-base leading-relaxed">
            <li>Two rounds of changes built into the quoted price, not billed after.</li>
            <li>
              The artwork is yours on final payment, delivered as final print-ready and
              web-ready files. Native working files can be quoted separately.
            </li>
            <li>Brand colours, codes and fonts documented with the handover.</li>
            <li>
              Designed from scratch. We do not work from template marketplaces, which
              is why a logo here takes days rather than an afternoon.
            </li>
            <li>One designer stays on your project from brief to handover.</li>
            <li>Print-ready setup checked before anything goes to press.</li>
          </ul>
          <p className="text-neutral-300 text-base leading-relaxed">
            A 50% deposit books the work into the schedule and the balance is
            invoiced on handover. Printing is bought in from trade printers rather
            than produced here, so it is quoted against real specifications —
            quantity, size, stock and finish — instead of a round number that has to
            move later.
          </p>
        </div>
      </section>

      {/* Internal Links: Strengthen Site Architecture */}
      <section className="py-10 px-4 bg-black/60">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-syne font-semibold mb-3 text-[#FFD700] opacity-90">Popular Pretoria Pages</h2>
          <ul className="flex flex-wrap gap-3 text-sm text-neutral-300">
            <li><Link href="/branding-solutions-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">Branding Solutions – Pretoria</Link></li>
            <li><Link href="/visual-communication-services-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">Visual Communication – Pretoria</Link></li>
            <li><Link href="/project-showcase-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">Project Showcase – Pretoria</Link></li>
            <li><Link href="/get-in-touch-pretoria" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">Get in Touch – Pretoria</Link></li>
          </ul>
        </div>
      </section>

      {/* NAP Block: Name, Address, Phone */}
      <section className="py-8 px-4 bg-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-syne font-semibold mb-3 text-[#FFD700] opacity-90">Contact & Location (Pretoria)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-neutral-300">
            <div>
              <p className="text-white font-semibold">WL CreationX</p>
              <p>Pretoria, Gauteng, South Africa</p>
            </div>
            <div>
              <p className="text-white font-semibold">Phone</p>
              <p>{BUSINESS.phoneDisplay}</p>
            </div>
            <div>
              <p className="text-white font-semibold">Hours</p>
              <p>Mon–Fri: 08:00–17:00</p>
                <p>Sat: 08:00–15:00</p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Google reviews — 4.9 from 40 verified reviews */}
      <GoogleReviews />

      {/* Frequently Asked Questions */}
      <section className="py-16 px-4 bg-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-syne font-bold mb-8 text-[#FFD700]">
            Frequently Asked Questions
          </h2>
          <FAQAccordion faqs={homeFaqs} />
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-syne font-bold mb-6 text-[#FFD700]">
            Ready to Elevate Your Brand?
          </h2>
          <p className="mb-8 text-neutral-300 text-lg">
            Work with a Pretoria design studio that has been doing this since 2013. Whether you need a new logo, a website redesign, or a complete branding strategy, we're here to help.
          </p>
          <Link
            href="/get-in-touch-pretoria"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#FFD700] text-black hover:bg-[#FFD700]/90 transition-all duration-300 font-medium text-lg"
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>

      {/* Contextual link to homepage with varied phrasing */}
      <section className="py-6 px-4 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-neutral-400 text-sm">
            Discover more on our <Link href="/" className="text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]">homepage</Link> — including pricing, services, and projects.
          </p>
        </div>
      </section>
      </div>
    </div>
  );
}