import { DEFAULT_COVER_IMAGE, getPostBySlug, getPostSlugs } from '@/lib/blog'
import { extractFaq } from '@/lib/article-faq'
import { generateFAQSchema } from '@/lib/schema'
import { BUSINESS } from '@/data/business'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const SITE_URL = BUSINESS.url

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }))
}

// Slugs that generateStaticParams does not return answer 404 through the same /_not-found render as any
// other missing URL, so the root layout prints no breadcrumb trail or BreadcrumbList for them (see
// showsBreadcrumb in src/lib/schema.ts). Not measured on this site: after the build, check that a made-up
// slug returns 404 with no BreadcrumbList.
export const dynamicParams = false

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  const url = `${SITE_URL}/creative-industry-blog-pretoria/${post.slug}`

  // Keep the <title> within about 60 characters, where Google truncates. Add
  // the brand only when it still fits.
  const base = post.seoTitle || post.title
  const branded = `${base} | WL CreationX`

  return {
    title: { absolute: branded.length <= 60 ? branded : base },
    description: post.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      siteName: 'WL CreationX',
      locale: 'en_ZA',
      type: 'article',
      publishedTime: post.isoDate,
      // Same value as dateModified in the Article JSON-LD below.
      modifiedTime: post.updatedIso ?? post.isoDate,
      images: [post.coverImage],
    },
  }
}

// JSON-LD sits inside a <script> element, so a "<" in a string must not be able to close it.
const jsonLd = (json: string) => json.replace(/</g, '\\u003c')

export default async function BlogPost({ params }: Props) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug)

  if (!post) {
    return notFound()
  }

  const url = `${SITE_URL}/creative-industry-blog-pretoria/${post.slug}`

  // The business and the site are nodes the root layout already publishes, so the Article points at
  // them by @id (publisher, isPartOf) and carries no second copy.
  //
  // The author is named as the byline printed in the header below names it (the frontmatter `author`,
  // "WL CreationX Team" on every guide), so the markup and the page say the same thing. That byline is not
  // the studio's own name, so the node must NOT borrow the studio's @id (/#business): one @id would then
  // carry two names, "WL CreationX" from the root layout and "WL CreationX Team" from here, and anything
  // that merges nodes by @id would take one for the other. With no @id the author is its own Organization,
  // and the studio stays the publisher. articles.test.ts pins every guide's `author` to "WL CreationX Team"
  // until a named person has agreed to be shown (owner decision D4), so a person's name can never reach
  // this node or the byline by a typo in front matter.
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: /^https?:\/\//.test(post.coverImage) ? post.coverImage : `${SITE_URL}${post.coverImage}`,
    datePublished: post.isoDate,
    // The frontmatter `updated` when there is one, otherwise the publish date.
    dateModified: post.updatedIso ?? post.isoDate,
    inLanguage: 'en-ZA',
    author: {
      '@type': 'Organization',
      name: post.author,
      url: SITE_URL,
    },
    publisher: { '@id': `${SITE_URL}/#business` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  }

  // One FAQPage, read from the guide's own "Frequently asked questions" section, so it holds the
  // questions and answers on the page and nothing else. A guide with no such section gets none.
  const faqs = extractFaq(post.content)

  return (
    <div className="min-h-screen bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(JSON.stringify(articleSchema)) }}
      />
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(generateFAQSchema(faqs)) }}
        />
      )}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm text-[#FFD700] bg-[#FFD700]/10 px-3 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-6xl font-syne font-bold text-white mb-6">
            {post.title}
          </h1>
          <div className="flex items-center justify-between text-neutral-400">
            <span>{post.author}</span>
            {/* Owner decision D3: a guide first published from 2026-12-01 shows no date while it would read
                2026 (see NO_VISIBLE_DATE_FROM in src/lib/blog.ts). The day is still in the markup below. */}
            {post.showDate ? <span>{post.date}</span> : null}
          </div>
        </div>

        {/* Cover image. Every guide currently carries the same placeholder card, which would put 400px of
            nothing between the title and the answer, most of a phone screen. It stays in the share preview
            (the Open Graph image above) and is printed only when a guide has a cover of its own. */}
        {post.coverImage !== DEFAULT_COVER_IMAGE && (
          <div className="relative h-[400px] w-full mb-12 rounded-lg overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 896px) 896px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-invert prose-gold max-w-3xl">
          <MDXRemote source={post.content} />
        </div>
      </article>
    </div>
  )
}
