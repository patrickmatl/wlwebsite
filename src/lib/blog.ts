import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { format } from 'date-fns'

const postsDirectory = path.join(process.cwd(), 'src/content/blog')

export type BlogPost = {
  slug: string
  title: string
  /** Optional shorter title for the <title> tag (frontmatter `seoTitle`).
   *  Google cuts titles off at roughly 60 characters, and the on-page H1 can
   *  stay long and descriptive. */
  seoTitle?: string
  /** The date the post shows its readers (frontmatter `date`), as 'MMMM dd, yyyy'. Print it only when
   *  `showDate` is true. */
  date: string
  /** False for a guide that must not print a date: one first published on or after NO_VISIBLE_DATE_FROM, while
   *  that date would read 2026 (owner decision D3). Every place that prints `date` (the guide page, the hub's
   *  cards) checks it. The day still feeds `isoDate`, dateModified, the sitemap and the hub's markup. */
  showDate: boolean
  /** ISO 8601 date string for machine-readable use (metadata, JSON-LD) */
  isoDate: string
  /** ISO 8601 string for the frontmatter `updated` date: the day a reader would see a
   *  difference in the post (words, a price, an FAQ answer). Machine-readable only, for
   *  dateModified, og:article:modified_time and the sitemap; the page does not show it
   *  (owner decision D3). Absent when the post has no `updated`, or it is not a real date
   *  or falls before `date`. dateModified is `updatedIso ?? isoDate`. */
  updatedIso?: string
  /** Unix timestamp used for reliable chronological sorting */
  timestamp: number
  author: string
  excerpt: string
  coverImage: string
  tags: string[]
  content: string
}

/** A frontmatter date that parsed. `calendar` is true for a plain day (2026-12-01), which is read as
 *  midnight UTC, so its label must come from the UTC parts to read the same in every time zone. */
export type ReadDate = { parsed: Date; calendar: boolean }

/** Reads a frontmatter date. A quoted 2026-12-01 stays a string; an unquoted one reaches us as a Date. */
function readDate(value: unknown): ReadDate | null {
  if (value === undefined || value === null || value === '') return null
  if (value instanceof Date) {
    if (isNaN(value.getTime())) return null
    const midnight =
      value.getUTCHours() === 0 && value.getUTCMinutes() === 0 && value.getUTCSeconds() === 0 && value.getUTCMilliseconds() === 0
    return { parsed: value, calendar: midnight }
  }
  const text = String(value).replace(/['"]/g, '').trim()
  const parsed = new Date(text)
  if (isNaN(parsed.getTime())) return null
  return { parsed, calendar: /^\d{4}-\d{2}-\d{2}$/.test(text) }
}

export type PostDates = {
  published: ReadDate
  /** Present only when `updated` is a real date on or after `date`. */
  updated?: ReadDate
  /** What was wrong with `updated`, when it was dropped. */
  updatedProblem?: string
}

/** `date` is required: a post without a real one is not published. `updated` is optional and never
 *  breaks a post: a bad one is dropped (and reported) so dateModified falls back to the publish date.
 *  Exported for articles.test.ts. */
export function readPostDates(data: Record<string, unknown>): PostDates | null {
  const published = readDate(data.date)
  if (!published) return null
  if (data.updated === undefined || data.updated === null || data.updated === '') return { published }
  const updated = readDate(data.updated)
  if (!updated) return { published, updatedProblem: `updated is not a valid date: ${String(data.updated)}` }
  if (updated.parsed.getTime() < published.parsed.getTime()) {
    return { published, updatedProblem: `updated (${String(data.updated)}) is earlier than date (${String(data.date)})` }
  }
  return { published, updated }
}

/** 'MMMM dd, yyyy', as the page has always shown it. */
function visibleDate({ parsed, calendar }: ReadDate): string {
  const shown = calendar ? new Date(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()) : parsed
  return format(shown, 'MMMM dd, yyyy')
}

/**
 * Owner decision D3: no visible date that contains 2026 anywhere new. The guides that already showed a date
 * keep it. A guide first published on or after this day shows none while its date would read 2026: the three
 * guides of 2026-12-01 are the first. Its `date` stays in front matter and feeds dateModified, the sitemap and
 * the Open Graph tags, so nothing is lost for a machine. A guide dated in 2027 or later shows its date again,
 * because the rule is about the year in the label. The owner can change this by moving the constant.
 */
/** The shared placeholder card every guide falls back to. It says nothing about the guide, so the page does not print it. */
export const DEFAULT_COVER_IMAGE = '/images/blog/default.jpg'
export const NO_VISIBLE_DATE_FROM = '2026-12-01'

/** Whether a guide first published on `day` (YYYY-MM-DD) prints a date on its page and in the hub. */
export function showsVisibleDate(day: string): boolean {
  return day < NO_VISIBLE_DATE_FROM || !day.startsWith('2026-')
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith('.mdx'))
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const realSlug = slug.replace(/\.mdx$/, '')
    const fullPath = path.join(postsDirectory, `${realSlug}.mdx`)
    const fileContents = await fs.promises.readFile(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    // Ensure date exists and is properly formatted
    if (!data.date) {
      console.error(`Date is missing in ${fullPath}`)
      return null
    }

    const dates = readPostDates(data)
    if (!dates) {
      console.error(`Invalid date format in ${fullPath}: ${String(data.date)}`)
      return null
    }
    if (dates.updatedProblem) {
      console.error(`${dates.updatedProblem} in ${fullPath}. dateModified will use the publish date.`)
    }
    const parsedDate = dates.published.parsed

    return {
      slug: realSlug,
      title: data.title || '',
      seoTitle: data.seoTitle || undefined,
      date: visibleDate(dates.published),
      showDate: showsVisibleDate(parsedDate.toISOString().slice(0, 10)),
      isoDate: parsedDate.toISOString(),
      ...(dates.updated ? { updatedIso: dates.updated.parsed.toISOString() } : {}),
      timestamp: parsedDate.getTime(),
      author: data.author || 'WL CreationX Team',
      excerpt: data.excerpt || '',
      coverImage: data.coverImage || DEFAULT_COVER_IMAGE,
      tags: data.tags || [],
      content: content || '',
    }
  } catch (error) {
    console.error(`Error processing ${slug}:`, error)
    return null
  }
}

/**
 * The two dates of a post as plain days (YYYY-MM-DD), read synchronously from the file, for code
 * that cannot await (the sitemap). `updated` is the frontmatter `updated` when it is a real date on
 * or after `date`, and otherwise the publish date, so `lastmod` is `getPostDates(slug)?.updated`.
 * Undefined when the file or its date cannot be read: leave `lastmod` out, never guess one.
 */
export function getPostDates(slug: string): { published: string; updated: string } | undefined {
  try {
    const realSlug = slug.replace(/\.mdx$/, '')
    const { data } = matter(fs.readFileSync(path.join(postsDirectory, `${realSlug}.mdx`), 'utf8'))
    const dates = readPostDates(data)
    if (!dates) return undefined
    const day = (d: ReadDate) => d.parsed.toISOString().slice(0, 10)
    return { published: day(dates.published), updated: day(dates.updated ?? dates.published) }
  } catch {
    return undefined
  }
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const slugs = getPostSlugs()
  const posts = await Promise.all(
    slugs.map(async (slug) => await getPostBySlug(slug.replace(/\.mdx$/, '')))
  )
  return posts.filter((post): post is BlogPost => post !== null)
    .sort((post1, post2) => post2.timestamp - post1.timestamp)
}

export async function getRandomPosts(count: number = 3): Promise<BlogPost[]> {
  const posts = await getAllPosts()
  return [...posts].sort(() => 0.5 - Math.random()).slice(0, count)
}
