import Link from 'next/link'
import { getAllPosts, showsVisibleDate, type BlogPost } from '@/lib/blog'
import { BUSINESS } from '@/data/business'
import { CLUSTERS, guideHref } from '@/data/guide-clusters'
import { pageDates } from '@/data/page-meta'
import {
  GUIDE_HUB_FAQS,
  HUB_DESCRIPTION,
  HUB_H1,
  HUB_INTRO,
  HUB_PATH,
  HUB_STUDIO_HEADING,
  HUB_STUDIO_NOTE,
  HUB_URL,
  START_HERE,
  START_HERE_INTRO,
  STATIC_GUIDES,
  blurbFor,
  formatCardDate,
  type StaticGuide,
} from '@/data/guide-hub'
import FaqSection from '@/components/FaqSection'
import { Inline } from '@/lib/inline-links'

/**
 * The guides hub. A server component: every guide, excerpt and link is in the HTML
 * from the first byte, nothing starts hidden and nothing is filtered by script.
 *
 * It is built from CLUSTERS (src/data/guide-clusters.ts), so a guide added to a
 * cluster appears here without an edit. The copy that is not a guide (the
 * introduction, one blurb per cluster, the FAQ) lives in src/data/guide-hub.ts.
 * Titles and excerpts are read from each guide's front matter. A card shows the date
 * its guide already showed and nothing newer: a guide that must not print a date
 * (showsVisibleDate in src/lib/blog.ts, owner decision D3) shows none here either.
 * The page's own dates are in the CollectionPage markup only, read from the registry
 * in src/data/page-meta.ts.
 */

type GuideCard = {
  slug: string
  title: string
  excerpt: string
  /** The day this card prints, or null when the guide must not show one. `label` is "November 30, 2026", `iso` is YYYY-MM-DD for the <time> element. */
  shown: { label: string; iso: string } | null
}

const cardFromPost = (post: BlogPost): GuideCard => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  shown: post.showDate ? { label: post.date, iso: post.isoDate.slice(0, 10) } : null,
})

const cardFromStatic = (guide: StaticGuide): GuideCard => ({
  slug: guide.slug,
  title: guide.title,
  excerpt: guide.excerpt,
  shown: showsVisibleDate(guide.published) ? { label: formatCardDate(guide.published), iso: guide.published } : null,
})

const h2Cls = 'font-syne text-3xl md:text-4xl font-bold mb-4'
const cardCls =
  'relative rounded-xl border border-white/10 bg-neutral-900 p-5 transition-colors hover:border-[#FFD700]/60 focus-within:border-[#FFD700]/60'
// The link covers its whole card, so the card is one target and the title stays the only link text.
const cardLinkCls = 'text-white after:absolute after:inset-0 hover:text-[#FFD700]'
const linkCls = 'text-[#FFD700] underline underline-offset-2 hover:text-[#FFE55C]'

function GuideItem({ guide, topic }: { guide: GuideCard; topic?: string }) {
  return (
    <li className={cardCls}>
      {topic ? <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#FFD700]">{topic}</p> : null}
      <h3 className="font-syne text-lg font-bold leading-snug">
        <Link href={guideHref(guide.slug)} className={cardLinkCls}>
          {guide.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-300">{guide.excerpt}</p>
      {guide.shown ? (
        <p className="mt-3 text-xs text-neutral-400">
          <time dateTime={guide.shown.iso}>{guide.shown.label}</time>
        </p>
      ) : null}
    </li>
  )
}

export default async function BlogPage() {
  const posts = await getAllPosts()

  // Every guide the hub can show, by slug: the MDX guides and the hand-built ones.
  const cards = new Map<string, GuideCard>()
  for (const post of posts) cards.set(post.slug, cardFromPost(post))
  for (const guide of Object.values(STATIC_GUIDES)) cards.set(guide.slug, cardFromStatic(guide))

  // A start-here guide that has no page yet is left out rather than linked.
  const startHere = START_HERE.flatMap((entry) => {
    const guide = cards.get(entry.slug)
    return guide ? [{ topic: entry.topic, guide }] : []
  })

  // blurbFor throws when a cluster has no blurb, so a new cluster fails the build.
  const sections = CLUSTERS.map((cluster) => ({
    cluster,
    blurb: blurbFor(cluster.id),
    guides: cluster.guides.flatMap((entry) => cards.get(entry.slug) ?? []),
  }))

  // The hub writes its own page node (the registry marks it `own`), so the dates are written here, from the
  // registry. datePublished is left out while the registry has no first day for the page, because git cannot
  // give one (see the header of src/data/page-meta.ts). Neither date is shown to the reader (owner decision D3).
  const dates = pageDates(HUB_PATH)

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${HUB_URL}#webpage`,
    url: HUB_URL,
    name: HUB_H1,
    description: HUB_DESCRIPTION,
    inLanguage: 'en-ZA',
    ...(dates?.published ? { datePublished: dates.published } : {}),
    ...(dates ? { dateModified: dates.updated } : {}),
    isPartOf: { '@id': `${BUSINESS.url}/#website` },
    publisher: { '@id': `${BUSINESS.url}/#business` },
    author: { '@id': `${BUSINESS.url}/#business` },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Start here',
      itemListElement: startHere.map(({ guide }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: guide.title,
        url: `${BUSINESS.url}${guideHref(guide.slug)}`,
      })),
    },
  }

  return (
    <div className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Introduction */}
      <header className="border-b border-white/10 bg-gradient-to-b from-[#141000] via-black to-black">
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-28 sm:px-6 md:pt-36 lg:px-8">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#FFD700]">Guides from WL CreationX</p>
          <h1 className="font-syne text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">{HUB_H1}</h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-300">
            {HUB_INTRO.map((text) => (
              <p key={text}>
                <Inline text={text} />
              </p>
            ))}
          </div>
        </div>
      </header>

      {/* Start here */}
      {startHere.length > 0 ? (
        <section id="start-here" aria-labelledby="start-here-heading" className="scroll-mt-24 border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 id="start-here-heading" className={h2Cls}>
              Start here
            </h2>
            <p className="mb-8 max-w-3xl text-lg leading-relaxed text-neutral-300">{START_HERE_INTRO}</p>
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {startHere.map(({ topic, guide }) => (
                <GuideItem key={guide.slug} guide={guide} topic={topic} />
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Topic index: plain in-page links, so the page works the same without script */}
      <nav aria-label="Guide topics" className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="mb-4 font-syne text-2xl font-bold">Browse by topic</h2>
          <ul className="flex flex-wrap gap-3">
            {sections.map(({ cluster }) => (
              <li key={cluster.id}>
                <a
                  href={`#topic-${cluster.id}`}
                  className="inline-block rounded-full border border-white/20 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-[#FFD700] hover:text-[#FFD700]"
                >
                  {cluster.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* One section per cluster */}
      {sections.map(({ cluster, blurb, guides }) => (
        <section
          key={cluster.id}
          id={`topic-${cluster.id}`}
          aria-labelledby={`topic-${cluster.id}-heading`}
          className="scroll-mt-24 border-b border-white/10"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 id={`topic-${cluster.id}-heading`} className={h2Cls}>
              {cluster.label}
            </h2>
            <p className="mb-8 max-w-3xl text-lg leading-relaxed text-neutral-300">{blurb}</p>
            <ul className="grid gap-4 md:grid-cols-2">
              {guides.map((guide) => (
                <GuideItem key={guide.slug} guide={guide} />
              ))}
            </ul>
            {cluster.hubs.length > 0 ? (
              <div className="mt-8">
                <p className="mb-3 text-sm font-semibold text-neutral-400">Related services</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {cluster.hubs.map((hub) => (
                    <li key={hub.href}>
                      <Link href={hub.href} className={linkCls}>
                        {hub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ))}

      {/* One FAQ and one FAQPage node, both built from GUIDE_HUB_FAQS */}
      <FaqSection
        heading="Questions about these guides"
        faqs={GUIDE_HUB_FAQS}
        variant="list"
        className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8"
      />

      <section aria-labelledby="studio-heading" className="border-t border-white/10 bg-zinc-950">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 id="studio-heading" className={h2Cls}>
            {HUB_STUDIO_HEADING}
          </h2>
          <p className="text-lg leading-relaxed text-neutral-300">
            <Inline text={HUB_STUDIO_NOTE} />
          </p>
        </div>
      </section>
    </div>
  )
}
