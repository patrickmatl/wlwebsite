import Link from 'next/link';
import type { ReactNode } from 'react';
import { BUSINESS, FULL_ADDRESS } from '@/data/business';
import { HOURS_LINE } from '@/components/studio-hours';
import { WEB_DESIGN_AREAS } from '@/data/area-pages';
import { caseStudiesFor } from '@/data/case-studies';
import { BYLINE, PILLAR, pillarJsonLd } from '@/data/web-design-pillar';
import { WEB_PACKAGES, catalogueIncludes } from '@/data/web-packages';
import { INLINE_LINK_CLASS, Inline } from '@/lib/inline-links';
import { GoogleRatingBadge } from '@/components/GoogleReviews';
import CaseStudies from '@/components/CaseStudies';
import FindUs from '@/components/FindUs';

/**
 * The /web-design-pretoria page: the studio's own page for people who want a web
 * design company in Pretoria.
 *
 * A server component with no animation. Every word is in the HTML from the first
 * byte, nothing starts hidden, and every price is read from pricing.ts. All copy
 * lives in src/data/web-design-pillar.ts: read the rules at the top of that file
 * before editing anything here. This is deliberately not built on
 * AreaLandingPage, which is the template for the area pages.
 */

const h2Cls = 'font-syne text-3xl md:text-4xl font-bold mb-6';
const proseCls = 'space-y-5 text-neutral-300 text-lg leading-relaxed';
const buttonCls =
  'inline-flex items-center justify-center px-8 py-3.5 bg-[#FFD700] text-black rounded-full font-semibold hover:bg-[#FFE44D] transition-colors';
const outlineButtonCls =
  'inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-white/25 text-white hover:border-[#FFD700] hover:text-[#FFD700] transition-colors';

/**
 * One section: an id for anchors, a heading, and an optional tinted band.
 * `flush` drops the bottom padding, for a section that a sibling block follows
 * inside the same band.
 */
function Section({
  id,
  heading,
  band = false,
  flush = false,
  children,
}: {
  id: string;
  heading: string;
  band?: boolean;
  flush?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 ${band ? 'bg-zinc-950 border-y border-white/10' : ''}`}
    >
      <div
        className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 ${flush ? 'pt-16 md:pt-20 pb-10' : 'py-16 md:py-20'}`}
      >
        <h2 id={`${id}-heading`} className={h2Cls}>
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <div className={proseCls}>
      {items.map((p) => (
        <p key={p}>
          <Inline text={p} />
        </p>
      ))}
    </div>
  );
}

// Every table has two columns, so it fits a phone without sideways scrolling.
const tableWrapCls = 'overflow-x-auto rounded-xl border border-white/10';
const tableCls = 'w-full min-w-[18rem] text-left';
const theadCls = 'bg-white/[0.04] text-sm uppercase tracking-wide text-neutral-400';
const thCls = 'px-4 py-3 font-semibold';
const rowThCls = 'w-1/2 px-4 py-4 align-top font-semibold text-white';
const tdCls = 'px-4 py-4 align-top text-neutral-300 leading-relaxed';
const captionCls = 'px-4 py-3 text-left text-sm text-neutral-400';

export default function WebDesignPillar() {
  const P = PILLAR;
  const showWork = caseStudiesFor('web').length > 0;
  const remoteAreas = WEB_DESIGN_AREAS.filter((a) => a.coverage === 'remote');
  const bylineLead = BYLINE.slice(0, BYLINE.lastIndexOf(BUSINESS.name));

  const toc = [
    P.whatYouGet,
    P.designOrDevelopment,
    P.included,
    P.process,
    P.ownership,
    P.foundOnGoogle,
    P.afterLaunch,
    P.whereWeWork,
    P.oneStudio,
    ...(showWork ? [P.ourWork] : []),
    P.faq,
  ].map((s) => ({ id: s.id, label: s.tocLabel }));

  return (
    <div className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pillarJsonLd()).replace(/</g, '\\u003c') }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#141000] via-black to-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-36 md:pb-20">
          <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700] font-semibold mb-5">{P.eyebrow}</p>
          <h1 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl leading-tight max-w-4xl">{P.h1}</h1>
          <p className="mt-6 text-lg md:text-xl text-neutral-300 max-w-3xl leading-relaxed">
            <Inline text={P.lead} />
          </p>
          <p className="mt-4 text-sm text-neutral-400">
            {bylineLead}
            <Link href="/about-graphic-design-company-pretoria" className={INLINE_LINK_CLASS}>
              {BUSINESS.name}
            </Link>
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <Link href={P.primaryCta.href} className={buttonCls}>
              {P.primaryCta.label}
            </Link>
            <Link href={P.secondaryCta.href} className={outlineButtonCls}>
              {P.secondaryCta.label}
            </Link>
            <a href={`tel:${BUSINESS.phoneE164}`} className={`${INLINE_LINK_CLASS} sm:ml-2`}>
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
          <div className="mt-8">
            <GoogleRatingBadge />
          </div>
          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            {P.quickFacts.map((f) => (
              <div key={f.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <dt className="text-xs uppercase tracking-wider text-neutral-400">{f.label}</dt>
                <dd className="mt-1 text-lg font-semibold text-white">
                  <Inline text={f.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* On this page */}
      <nav aria-label="On this page" className="border-b border-white/10 bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-xs uppercase tracking-wider text-neutral-400 mb-3">On this page</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className={INLINE_LINK_CLASS}>
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* S1: the direct answer */}
      <Section id={P.whatYouGet.id} heading={P.whatYouGet.heading}>
        <div className="rounded-2xl border border-[#FFD700]/30 bg-[#FFD700]/[0.04] p-6 md:p-8">
          <p className="text-lg md:text-xl font-semibold leading-relaxed text-white">
            <Inline text={P.whatYouGet.directAnswer} />
          </p>
        </div>
        <div className="mt-8">
          <Paragraphs items={P.whatYouGet.paragraphs} />
        </div>
        <h3 className="font-syne text-2xl font-bold mt-10 mb-4">{P.whatYouGet.takeawaysHeading}</h3>
        <ul className="list-disc space-y-3 pl-6 text-neutral-300 text-lg leading-relaxed">
          {P.whatYouGet.takeaways.map((t) => (
            <li key={t.lead}>
              <strong className="text-white">{t.lead}</strong> <Inline text={t.text} />
            </li>
          ))}
        </ul>
      </Section>

      {/* S2: design or development */}
      <Section id={P.designOrDevelopment.id} heading={P.designOrDevelopment.heading} band>
        <Paragraphs items={P.designOrDevelopment.intro} />
        <div className={`${tableWrapCls} mt-8`}>
          <table className={tableCls}>
            <caption className={captionCls}>{P.designOrDevelopment.tableCaption}</caption>
            <thead className={theadCls}>
              <tr>
                {P.designOrDevelopment.tableHeads.map((h) => (
                  <th key={h} scope="col" className={thCls}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {P.designOrDevelopment.rows.map((r) => (
                <tr key={r.want}>
                  <th scope="row" className={rowThCls}>
                    <span className="block">{r.want}</span>
                    <span className="mt-1 block font-normal text-neutral-300">
                      <Inline text={r.choose} />
                    </span>
                  </th>
                  <td className={tdCls}>
                    <Inline text={r.price} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-neutral-400">
          <Inline text={P.designOrDevelopment.landingNote} />
        </p>
        <div className="mt-8">
          <Paragraphs items={[P.designOrDevelopment.developerParagraph, ...P.designOrDevelopment.fit]} />
        </div>
        <p className="mt-6 text-lg text-neutral-200">
          <Inline text={P.designOrDevelopment.cta} />
        </p>
      </Section>

      {/* S3: what a price includes */}
      <Section id={P.included.id} heading={P.included.heading}>
        <p className="text-neutral-300 text-lg leading-relaxed mb-8">{P.included.intro}</p>
        <div className={tableWrapCls}>
          <table className={tableCls}>
            <caption className={captionCls}>{P.included.tableCaption}</caption>
            <thead className={theadCls}>
              <tr>
                {P.included.tableHeads.map((h) => (
                  <th key={h} scope="col" className={thCls}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {WEB_PACKAGES.map((p) => (
                <tr key={p.id}>
                  <th scope="row" className={rowThCls}>
                    {p.label}
                  </th>
                  <td className={tdCls}>
                    <ul className="list-disc space-y-1 pl-5">
                      {catalogueIncludes(p.id).map((inc) => (
                        <li key={inc}>{inc}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8">
          <Paragraphs items={P.included.afterTable} />
        </div>
        <h3 className="font-syne text-2xl font-bold mt-10 mb-4">{P.included.notIncludedHeading}</h3>
        <ul className="list-disc space-y-3 pl-6 text-neutral-300 text-lg leading-relaxed">
          {P.included.notIncluded.map((n) => (
            <li key={n}>
              <Inline text={n} />
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Paragraphs items={[P.included.payment, P.included.outro]} />
        </div>
      </Section>

      {/* S4: how a project runs */}
      <Section id={P.process.id} heading={P.process.heading} band>
        <p className="text-neutral-300 text-lg leading-relaxed mb-10">{P.process.intro}</p>
        <ol className="space-y-8">
          {P.process.steps.map((s, i) => (
            <li key={s.title} className="flex gap-5">
              <span className="flex-none w-10 h-10 rounded-full bg-[#FFD700] text-black font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <h3 className="font-syne text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-neutral-300 leading-relaxed">
                  <Inline text={s.we} />
                </p>
                {s.you && (
                  <p className="mt-2 border-l-2 border-[#FFD700]/40 pl-3 text-neutral-300 leading-relaxed">
                    <Inline text={s.you} />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <h3 className="font-syne text-2xl font-bold mt-12 mb-4">{P.process.readyHeading}</h3>
        <ul className="list-disc space-y-2 pl-6 text-neutral-300 text-lg leading-relaxed">
          {P.process.ready.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p className="mt-4 text-neutral-300 text-lg leading-relaxed">
          <Inline text={P.process.readyNote} />
        </p>
        <h3 className="font-syne text-2xl font-bold mt-10 mb-4">{P.process.timelineHeading}</h3>
        <p className="text-neutral-300 text-lg leading-relaxed">{P.process.timeline}</p>
        <p className="mt-6 text-lg text-neutral-200">
          <Inline text={P.process.cta} />
        </p>
      </Section>

      {/* S5: domain, hosting and logins */}
      <Section id={P.ownership.id} heading={P.ownership.heading}>
        <p className="text-neutral-300 text-lg leading-relaxed mb-6">{P.ownership.intro}</p>
        <ul className="list-disc space-y-3 pl-6 text-neutral-300 text-lg leading-relaxed">
          {P.ownership.items.map((i) => (
            <li key={i}>
              <Inline text={i} />
            </li>
          ))}
        </ul>
        <p className="mt-8 text-neutral-300 text-lg leading-relaxed">{P.ownership.standardTermsLead}</p>
        <blockquote className="mt-3 border-l-4 border-[#FFD700]/60 pl-4 text-neutral-200 text-lg leading-relaxed">
          {P.ownership.standardTermsQuoted}
        </blockquote>
        <p className="mt-6 text-neutral-300 text-lg leading-relaxed">
          <Inline text={P.ownership.outro} />
        </p>
      </Section>

      {/* S6: found on Google */}
      <Section id={P.foundOnGoogle.id} heading={P.foundOnGoogle.heading} band>
        <p className="text-neutral-300 text-lg leading-relaxed mb-6">{P.foundOnGoogle.intro}</p>
        <ul className="list-disc space-y-3 pl-6 text-neutral-300 text-lg leading-relaxed">
          {P.foundOnGoogle.items.map((i) => (
            <li key={i}>
              <Inline text={i} />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-neutral-300 text-lg leading-relaxed">
          <Inline text={P.foundOnGoogle.notPromised} />
        </p>
      </Section>

      {/* S7: after launch */}
      <Section id={P.afterLaunch.id} heading={P.afterLaunch.heading}>
        <Paragraphs items={P.afterLaunch.paragraphs} />
      </Section>

      {/*
        S8: where we work. FindUs brings its own section and heading, so it follows this
        section inside the same band instead of sitting inside it. The outline stays flat,
        and the call to action stays under this section's heading, not under the map's.
      */}
      <div className="bg-zinc-950 border-y border-white/10">
        <Section id={P.whereWeWork.id} heading={P.whereWeWork.heading} flush>
          <Paragraphs items={P.whereWeWork.paragraphs} />
          <div className="mt-8">
            <p className="text-neutral-300 text-lg leading-relaxed mb-3">
              <Inline text={P.whereWeWork.remoteLead} />
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
              {remoteAreas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/${a.slug}`} className={INLINE_LINK_CLASS}>
                    {a.linkLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10">
            <p className="text-lg font-semibold text-white mb-3">{P.whereWeWork.ctaLabel}</p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a href={`tel:${BUSINESS.phoneE164}`} className={buttonCls}>
                Call {BUSINESS.phoneDisplay}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className={INLINE_LINK_CLASS}>
                or email {BUSINESS.email}
              </a>
            </div>
          </div>
        </Section>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
          <FindUs />
        </div>
      </div>

      {/* S9: one studio */}
      <Section id={P.oneStudio.id} heading={P.oneStudio.heading}>
        <p className="text-neutral-300 text-lg leading-relaxed mb-8">{P.oneStudio.intro}</p>
        <div className={tableWrapCls}>
          <table className={tableCls}>
            <caption className={captionCls}>{P.oneStudio.tableCaption}</caption>
            <thead className={theadCls}>
              <tr>
                {P.oneStudio.tableHeads.map((h) => (
                  <th key={h} scope="col" className={thCls}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {P.oneStudio.rows.map((r) => (
                <tr key={r.missing}>
                  <th scope="row" className={rowThCls}>
                    {r.missing}
                  </th>
                  <td className={tdCls}>
                    <Inline text={r.offer} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8">
          <Paragraphs items={P.oneStudio.outro} />
        </div>
      </Section>

      {/* S10: only when real, permitted web case studies exist */}
      {showWork && (
        <div id={P.ourWork.id} className="scroll-mt-24">
          <CaseStudies service="web" heading={P.ourWork.heading} />
          <p className="max-w-5xl mx-auto px-4 pb-16 text-neutral-300 text-lg">
            <Inline text={P.ourWork.link} />
          </p>
        </div>
      )}

      {/* S11: the FAQ. Visible text, identical to the FAQPage JSON-LD. */}
      <Section id={P.faq.id} heading={P.faq.heading} band>
        <div className="space-y-6">
          {P.faqs.map((f) => (
            <div key={f.q} className="border-b border-white/10 pb-6">
              <h3 className="font-syne text-lg font-bold mb-2">{f.q}</h3>
              <p className="text-neutral-300 leading-relaxed">
                <Inline text={f.a} />
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Closing block */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="rounded-2xl border border-[#FFD700]/30 bg-[#FFD700]/[0.04] p-8">
          <h2 className="font-syne text-2xl md:text-3xl font-bold mb-4">{P.closing.heading}</h2>
          <p className="text-neutral-300 leading-relaxed mb-6">{P.closing.text}</p>
          <ul className="space-y-2 text-neutral-200">
            <li>
              Phone / WhatsApp:{' '}
              <a href={`tel:${BUSINESS.phoneE164}`} className={INLINE_LINK_CLASS}>
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              Email:{' '}
              <a href={`mailto:${BUSINESS.email}`} className={INLINE_LINK_CLASS}>
                {BUSINESS.email}
              </a>
            </li>
            <li>Studio: {FULL_ADDRESS}</li>
            <li>Open: {HOURS_LINE}</li>
          </ul>
          <Link href={P.primaryCta.href} className={`${buttonCls} mt-6`}>
            {P.primaryCta.label}
          </Link>
        </div>
      </section>
    </div>
  );
}
